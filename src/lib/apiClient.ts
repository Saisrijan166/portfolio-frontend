import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import { logoutAndRedirect } from "@/lib/session";
import { handleColdStartIfTimeout } from "@/lib/coldStartHandler";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

function isPublicOrAuthRoute(url: string | undefined): boolean {
  if (!url) return false;
  if (url.includes("/api/public/")) return true;
  if (url.includes("/api/auth/logout-all")) return false;
  return url.includes("/api/auth/");
}

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().accessToken;

    if (!isPublicOrAuthRoute(config.url) && token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    } else if (config.headers?.Authorization) {
      delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error || !token) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
      _retryColdStart?: boolean;
    };

    const coldStartResult = handleColdStartIfTimeout(originalRequest, error, apiClient);
    if (coldStartResult.handled) {
      return coldStartResult.promise;
    }

    if (!error.response) {
      return Promise.reject(error);
    }

    if (isPublicOrAuthRoute(originalRequest?.url)) {
      return Promise.reject(error);
    }

    const MAX_REFRESH_RETRIES = 1;

    if (
      (error.response.status === 401 || error.response.status === 403) &&
      ((originalRequest as any)?._retryCount || 0) < MAX_REFRESH_RETRIES
    ) {
      if (originalRequest) {
        (originalRequest as any)._retryCount = ((originalRequest as any)._retryCount || 0) + 1;
      }
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return apiClient(originalRequest);
            }
            return Promise.reject(error);
          })
          .catch((refreshError) => Promise.reject(refreshError));
      }

      isRefreshing = true;

      try {
        const refreshResponse = await axios.post(
          `${API_BASE_URL}/api/auth/refresh`,
          {},
          {
            withCredentials: true,
            headers: {
              "Content-Type": "application/json",
              "X-Requested-With": "XMLHttpRequest",
            },
          }
        );
        const refreshed = refreshResponse.data?.data ?? refreshResponse.data;
        const existingUser = useAuthStore.getState().user;
        useAuthStore.getState().setTokens(
          refreshed.accessToken,
          refreshed.username && refreshed.userId
            ? {
              id: refreshed.userId,
              username: refreshed.username,
              email: refreshed.email ?? existingUser?.email ?? null,
              emailVerified: refreshed.emailVerified ?? existingUser?.emailVerified,
              tenantKey: refreshed.tenantKey ?? existingUser?.tenantKey ?? null,
            }
            : existingUser
        );

        processQueue(null, refreshed.accessToken);
        originalRequest.headers.Authorization = `Bearer ${refreshed.accessToken}`;

        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        logoutAndRedirect();

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

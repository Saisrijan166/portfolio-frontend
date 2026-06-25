import type { AxiosError } from "axios";
import axios from "axios";
import { apiClient } from "@/lib/apiClient";
import type {
  AppearanceSettingsDto,
  AboutDto,
  ContactDto,
  CertificationAchievementDto,
  ContactMessagePayload,
  AccountDto,
  DesktopWidgetsDto,
  ExperienceDto,
  PortfolioResponse,
  ProfileDto,
  ProjectDto,
  ResumeDto,
  SkillDto,
  TemplateDto,
  TemplateUpdatePayload,
  UsernameAvailabilityDto,
  FeedbackSubmitPayload,
  FeedbackSubmissionResponse,
  AdminFeedbackDashboardDto,
  ResumeAiBulkDeletePayload,
  ResumeAiBulkInsertPayload,
  ResumeAiBulkMutationResponse,
  ResumeParseResponse,
  ResumeJobResponse,
  ResumeScore,
} from "@/lib/portfolio.types";

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiErrorResponse {
  success: false;
  error?: {
    code?: string;
    message?: string;
  };
}

export interface AuthPayload {
  accessToken: string;
  username: string;
  userId: number;
  email?: string | null;
  emailVerified?: boolean;
  tenantKey?: string | null;
}

export interface LoginPayload {
  username?: string;
  identifier?: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  email: string;
}

export interface RefreshPayload {
  accessToken: string;
  username: string;
  userId: number;
  email?: string | null;
  emailVerified?: boolean;
  tenantKey?: string | null;
}

export interface OtpRequestPayload {
  email: string;
}

export interface OtpVerifyPayload {
  email: string;
  otp: string;
}

export interface PasswordResetRequestPayload {
  email: string;
}

export interface PasswordResetConfirmPayload {
  email: string;
  otp: string;
  newPassword: string;
}

export type OAuthProvider = "google" | "github";

export interface ChangePasswordPayload {
  newPassword: string;
}

export interface ChangeUsernamePayload {
  username: string;
}

export type ApiEnvelope<T> = ApiSuccessResponse<T> | ApiErrorResponse;

const inflightGetRequests = new Map<string, Promise<unknown>>();

function unwrap<T>(payload: ApiEnvelope<T> | T): T {
  if (payload && typeof payload === "object" && "success" in (payload as object)) {
    const envelope = payload as ApiEnvelope<T>;
    if (!envelope.success) {
      throw new Error(envelope.error?.message ?? "Request failed");
    }
    return envelope.data;
  }

  return payload as T;
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  const axiosError = error as AxiosError<ApiErrorResponse>;
  const errorMessage =
    axiosError.response?.data?.error?.message ?? axiosError.message;
  const rawMessage = errorMessage ?? fallback;

  const isTimeout =
    axiosError.code === "ECONNABORTED" ||
    (errorMessage && errorMessage.toLowerCase().includes("timeout"));

  return isTimeout ? `${rawMessage} - please try again` : rawMessage;
}

function shouldFallback(error: unknown): boolean {
  const axiosError = error as AxiosError<ApiErrorResponse>;
  const status = axiosError.response?.status;
  return status === 403 || status === 404 || status === 405;
}

export async function apiGet<T>(url: string): Promise<T> {
  const inflight = inflightGetRequests.get(url) as Promise<T> | undefined;
  if (inflight) {
    return inflight;
  }

  const request = apiClient
    .get<ApiEnvelope<T>>(url)
    .then((response) => unwrap(response.data))
    .finally(() => {
      inflightGetRequests.delete(url);
    });

  inflightGetRequests.set(url, request);
  return request;
}

export async function apiGetWithHeaders<T>(
  url: string,
  headers: Record<string, string>
): Promise<T> {
  const response = await apiClient.get<ApiEnvelope<T>>(url, { headers });
  return unwrap(response.data);
}

export async function apiPost<T, B>(url: string, body: B): Promise<T> {
  const response = await apiClient.post<ApiEnvelope<T>>(url, body);
  return unwrap(response.data);
}

async function authPost<T, B>(url: string, body: B): Promise<T> {
  const response = await axios.post<ApiEnvelope<T>>(url, body, {
    withCredentials: true,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
    },
  });
  return unwrap(response.data);
}

export async function apiPostWithHeaders<T, B>(
  url: string,
  body: B,
  headers: Record<string, string>
): Promise<T> {
  const response = await apiClient.post<ApiEnvelope<T>>(url, body, { headers });
  return unwrap(response.data);
}

export async function apiPut<T, B>(url: string, body: B): Promise<T> {
  const response = await apiClient.put<ApiEnvelope<T>>(url, body);
  return unwrap(response.data);
}

async function apiGetWithFallback<T>(primaryUrl: string, fallbackUrl: string): Promise<T> {
  try {
    return await apiGet<T>(primaryUrl);
  } catch (error) {
    if (!shouldFallback(error)) {
      throw error;
    }
    return apiGet<T>(fallbackUrl);
  }
}

async function apiPutWithFallback<T, B>(primaryUrl: string, fallbackUrl: string, body: B): Promise<T> {
  try {
    return await apiPut<T, B>(primaryUrl, body);
  } catch (error) {
    if (!shouldFallback(error)) {
      throw error;
    }
    return apiPut<T, B>(fallbackUrl, body);
  }
}

export async function apiDelete(url: string): Promise<void> {
  const response = await apiClient.delete<ApiEnvelope<null>>(url);
  unwrap(response.data);
}

export const authApi = {
  login: (payload: LoginPayload) => authPost<AuthPayload, LoginPayload>("/api/auth/login", payload),
  register: (payload: RegisterPayload) =>
    authPost<AuthPayload, RegisterPayload>("/api/auth/register", payload),
  refresh: () =>
    authPost<RefreshPayload, Record<string, never>>("/api/auth/refresh", {}),
  logout: () =>
    authPost<null, Record<string, never>>("/api/auth/logout", {}),
  logoutAll: () => apiPost<null, Record<string, never>>("/api/auth/logout-all", {}),
  requestOtp: (payload: OtpRequestPayload) => apiPost<null, OtpRequestPayload>("/api/auth/otp/request", payload),
  verifyOtp: (payload: OtpVerifyPayload) => authPost<AuthPayload, OtpVerifyPayload>("/api/auth/otp/verify", payload),
  requestPasswordReset: (payload: PasswordResetRequestPayload) =>
    apiPost<null, PasswordResetRequestPayload>("/api/auth/password/forgot", payload),
  resetPassword: (payload: PasswordResetConfirmPayload) =>
    apiPost<null, PasswordResetConfirmPayload>("/api/auth/password/reset", payload),
  oauthUrl: (provider: OAuthProvider) =>
    `/api/auth/oauth/${provider}`,
};

export const publicPortfolioApi = {
  getBootstrap: (username: string) => apiGet<PortfolioResponse | null>(`/api/public/portfolio/${username}`),
  getProjects: (username: string) => apiGet<ProjectDto[] | null>(`/api/public/portfolio/${username}/projects`),
  getExperience: (username: string) => apiGet<ExperienceDto[] | null>(`/api/public/portfolio/${username}/experience`),
  getCertificationAchievements: (username: string) =>
    apiGet<CertificationAchievementDto[] | null>(`/api/public/portfolio/${username}/certifications-achievements`),
  getSkills: (username: string) => apiGet<SkillDto[] | null>(`/api/public/portfolio/${username}/skills`),
  getResume: (username: string) => apiGet<ResumeDto | null>(`/api/public/portfolio/${username}/resume`),
  getContact: (username: string) => apiGet<ContactDto | null>(`/api/public/portfolio/${username}/contact`),
  sendContactMessage: (username: string, payload: ContactMessagePayload) =>
    apiPost<null, ContactMessagePayload>(`/api/public/portfolio/${username}/contact/message`, payload),
};

export const publicFeedbackApi = {
  submitPortfolioFeedback: (
    username: string,
    payload: FeedbackSubmitPayload,
    visitorToken: string
  ) =>
    apiPostWithHeaders<FeedbackSubmissionResponse, FeedbackSubmitPayload>(
      `/api/public/portfolio/${username}/feedback`,
      payload,
      { "X-Visitor-Token": visitorToken }
    ),
  submitPlatformFeedback: (
    username: string,
    payload: FeedbackSubmitPayload,
    visitorToken: string
  ) =>
    apiPostWithHeaders<FeedbackSubmissionResponse, FeedbackSubmitPayload>(
      `/api/public/portfolio/${username}/feedback/platform`,
      payload,
      { "X-Visitor-Token": visitorToken }
    ),
};

export const publicAboutApi = {
  getAbout: (username: string) =>
    apiGetWithFallback<AboutDto | null>(
      `/api/public/about/${username}`,
      `/api/public/portfolio/${username}/about`
    ),
};

export const publicProfileApi = {
  getProfile: (username: string) =>
    apiGetWithFallback<ProfileDto | null>(
      `/api/public/profile/${username}`,
      `/api/public/portfolio/${username}/profile`
    ),
};

export const adminAboutApi = {
  getAbout: () => apiGetWithFallback<AboutDto | null>("/api/admin/about", "/api/me/about"),
  updateAbout: (payload: AboutDto) =>
    apiPutWithFallback<AboutDto, AboutDto>("/api/admin/about", "/api/me/about", payload),
};

export const adminProfileApi = {
  getProfile: () => apiGetWithFallback<ProfileDto | null>("/api/admin/profile", "/api/me/profile"),
  updateProfile: (payload: ProfileDto) =>
    apiPutWithFallback<ProfileDto, ProfileDto>("/api/admin/profile", "/api/me/profile", payload),
};

export const adminWidgetApi = {
  getWidgets: () => apiGet<DesktopWidgetsDto | null>("/api/me/widgets"),
  updateWidgets: (payload: DesktopWidgetsDto) =>
    apiPut<DesktopWidgetsDto, DesktopWidgetsDto>("/api/me/widgets", payload),
};

export const adminAppearanceApi = {
  getAppearance: () => apiGet<AppearanceSettingsDto | null>("/api/me/appearance"),
  updateAppearance: (payload: AppearanceSettingsDto) =>
    apiPut<AppearanceSettingsDto, AppearanceSettingsDto>("/api/me/appearance", payload),
};

export const adminPortfolioApi = {
  getProjects: () => apiGet<ProjectDto[]>("/api/me/projects"),
  createProject: (payload: ProjectDto) => apiPost<ProjectDto, ProjectDto>("/api/me/projects", payload),
  updateProject: (id: string | number, payload: ProjectDto) =>
    apiPut<ProjectDto, ProjectDto>(`/api/me/projects/${id}`, payload),
  deleteProject: (id: string | number) => apiDelete(`/api/me/projects/${id}`),
  getExperience: () => apiGet<ExperienceDto[]>("/api/me/experience"),
  createExperience: (payload: ExperienceDto) =>
    apiPost<ExperienceDto, ExperienceDto>("/api/me/experience", payload),
  updateExperience: (id: string | number, payload: ExperienceDto) =>
    apiPut<ExperienceDto, ExperienceDto>(`/api/me/experience/${id}`, payload),
  deleteExperience: (id: string | number) => apiDelete(`/api/me/experience/${id}`),
  getCertificationAchievements: () => apiGet<CertificationAchievementDto[]>("/api/me/certifications-achievements"),
  createCertificationAchievement: (payload: CertificationAchievementDto) =>
    apiPost<CertificationAchievementDto, CertificationAchievementDto>("/api/me/certifications-achievements", payload),
  updateCertificationAchievement: (id: string | number, payload: CertificationAchievementDto) =>
    apiPut<CertificationAchievementDto, CertificationAchievementDto>(`/api/me/certifications-achievements/${id}`, payload),
  deleteCertificationAchievement: (id: string | number) => apiDelete(`/api/me/certifications-achievements/${id}`),
  getSkills: () => apiGet<SkillDto[]>("/api/me/skills"),
  createSkill: (payload: SkillDto) => apiPost<SkillDto, SkillDto>("/api/me/skills", payload),
  updateSkill: (id: string | number, payload: SkillDto) =>
    apiPut<SkillDto, SkillDto>(`/api/me/skills/${id}`, payload),
  deleteSkill: (id: string | number) => apiDelete(`/api/me/skills/${id}`),
  getResume: () => apiGet<ResumeDto | null>("/api/me/resume"),
  updateResume: (payload: ResumeDto) => apiPut<ResumeDto, ResumeDto>("/api/me/resume", payload),
  getContact: () => apiGet<ContactDto | null>("/api/me/contact"),
  updateContact: (payload: ContactDto) => apiPut<ContactDto, ContactDto>("/api/me/contact", payload),
};

export const accountApi = {
  getAccount: () => apiGet<AccountDto>("/api/me/account"),
  checkUsernameAvailability: (username: string) =>
    apiGet<UsernameAvailabilityDto>(`/api/me/account/username-availability?username=${encodeURIComponent(username)}`),
  updateUsername: (payload: ChangeUsernamePayload) =>
    apiPut<AccountDto, ChangeUsernamePayload>("/api/me/account/username", payload),
  changePassword: (payload: ChangePasswordPayload) =>
    apiPut<AccountDto, ChangePasswordPayload>("/api/me/account/password", payload),
  verifyEmail: () => apiPost<AccountDto, Record<string, never>>("/api/me/account/email/verify", {}),
};

export const templateApi = {
  getTemplate: () => apiGet<TemplateDto>("/api/me/template"),
  setTemplate: (payload: TemplateUpdatePayload) => apiPut<TemplateDto, TemplateUpdatePayload>("/api/me/template", payload)
};

export const adminFeedbackApi = {
  getDashboard: (page = 1, size = 10) =>
    apiGet<AdminFeedbackDashboardDto>(`/api/me/feedback?page=${page}&size=${size}`),
  submitPlatformFeedback: (payload: FeedbackSubmitPayload) =>
    apiPost<FeedbackSubmissionResponse, FeedbackSubmitPayload>("/api/me/feedback/platform", payload),
};

export const adminResumeAiApi = {
  parseResume: (
    payload: { fileBase64: string; fileType: string; fileName: string },
    signal?: AbortSignal
  ) =>
    apiClient
      .post<ApiEnvelope<ResumeParseResponse>>("/api/me/resume/parse", payload, { signal })
      .then((response) => unwrap(response.data)),
  bulkDeleteSections: (payload: ResumeAiBulkDeletePayload) =>
    apiPost<ResumeAiBulkMutationResponse, ResumeAiBulkDeletePayload>(
      "/api/me/resume/bulk-delete",
      payload
    ),
  bulkInsertSections: (payload: ResumeAiBulkInsertPayload) =>
    apiPost<ResumeAiBulkMutationResponse, ResumeAiBulkInsertPayload>(
      "/api/me/resume/bulk-insert",
      payload
    ),
  bulkReplaceSections: (payload: ResumeAiBulkInsertPayload) =>
    apiPost<ResumeAiBulkMutationResponse, ResumeAiBulkInsertPayload>(
      "/api/me/resume/bulk-replace",
      payload
    ),
  createParseJob: (payload: { fileBase64: string; fileType: string; fileName: string }) =>
    apiPost<ResumeJobResponse, { fileBase64: string; fileType: string; fileName: string }>(
      "/api/me/resume/parse/jobs",
      payload
    ),
  getParseJob: (jobId: number) =>
    apiGet<ResumeJobResponse>(`/api/me/resume/job/${jobId}`),
  regenerateSections: (payload: { existingResume: ResumeParseResponse; sections: string[] }) =>
    apiPost<ResumeParseResponse, { existingResume: ResumeParseResponse; sections: string[] }>(
      "/api/me/resume/regenerate",
      payload
    ),
  scoreResume: (payload: ResumeParseResponse) =>
    apiPost<ResumeScore, ResumeParseResponse>("/api/me/resume/score", payload),
};

// ---- SuperAdmin Types ----

export interface SuperAdminUser {
  id: number;
  username: string;
  email: string | null;
  role: string;
  status: string;
  emailVerified: boolean;
  hasPassword: boolean;
  activeTemplate: string;
  authProviders: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SuperAdminStats {
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  verifiedEmailUsers: number;
  unverifiedEmailUsers: number;
  usersCreatedLast7Days: number;
  usersCreatedLast30Days: number;
}

export interface SuperAdminUserPage {
  users: SuperAdminUser[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  stats: SuperAdminStats;
}

export interface SuperAdminUpdateUserPayload {
  status?: string;
  role?: string;
  emailVerified?: boolean;
}

export interface SuperAdminBulkActionPayload {
  userIds: number[];
  action: "SUSPEND" | "ACTIVATE" | "VERIFY_EMAIL";
}

export interface SuperAdminBulkEmailPayload {
  userIds: number[];
  subject: string;
  body: string;
}

export const superAdminApi = {
  verify: (pin: string) =>
    apiPost<{ superadmin: boolean }, { pin: string }>("/api/superadmin/verify", { pin }),
  listUsers: (params: {
    page?: number;
    size?: number;
    sortBy?: string;
    sortDir?: string;
    search?: string;
    status?: string;
    role?: string;
    emailVerified?: boolean;
    provider?: string;
  }) => {
    const query = new URLSearchParams();
    if (params.page != null) query.set("page", String(params.page));
    if (params.size != null) query.set("size", String(params.size));
    if (params.sortBy) query.set("sortBy", params.sortBy);
    if (params.sortDir) query.set("sortDir", params.sortDir);
    if (params.search) query.set("search", params.search);
    if (params.status) query.set("status", params.status);
    if (params.role) query.set("role", params.role);
    if (params.emailVerified != null) query.set("emailVerified", String(params.emailVerified));
    if (params.provider) query.set("provider", params.provider);
    return apiGet<SuperAdminUserPage>(`/api/superadmin/users?${query.toString()}`);
  },
  getUser: (userId: number) =>
    apiGet<SuperAdminUser>(`/api/superadmin/users/${userId}`),
  updateUser: (userId: number, payload: SuperAdminUpdateUserPayload) =>
    apiPut<SuperAdminUser, SuperAdminUpdateUserPayload>(`/api/superadmin/users/${userId}`, payload),
  bulkAction: (payload: SuperAdminBulkActionPayload) =>
    apiPost<{ action: string; requested: number; affected: number }, SuperAdminBulkActionPayload>(
      "/api/superadmin/users/bulk-action", payload
    ),
  bulkEmail: (payload: SuperAdminBulkEmailPayload) =>
    apiPost<{ totalRequested: number; sent: number; skipped: number; noEmail: number }, SuperAdminBulkEmailPayload>(
      "/api/superadmin/users/bulk-email", payload
    ),
  getStats: () =>
    apiGet<SuperAdminStats>("/api/superadmin/stats"),
  exportCsv: () =>
    apiClient.get("/api/superadmin/users/export", { responseType: "blob" }),
};

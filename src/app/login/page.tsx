"use client";

import type { AxiosError } from "axios";
import Link from "next/link";
import { useEffect, useMemo, useState, Suspense } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { type ApiErrorResponse, authApi, getApiErrorMessage } from "@/lib/api";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import AuthLayout from "@/components/system/AuthLayout";
import GlobalLoader from "@/components/system/GlobalLoader";
import OAuthProviderButtons, { type OAuthProvider } from "@/components/system/OAuthProviderButtons";
import PortfolioOSBranding from "@/components/system/PortfolioOSBranding";
import WhyChooseToggle from "@/components/system/WhyChooseToggle";
import WhyChoosePanel from "@/components/system/WhyChoosePanel";
import { whyChooseContent } from "@/data/whyChooseContent";
import { Eye, EyeOff, User, Lock, Mail, KeyRound, LoaderCircle } from "lucide-react";
import { notify } from "@/store/useGlobalNotifyStore";
import {
  normalizeEmail,
  normalizeIdentifier,
  normalizeOtp,
  validateEmail,
  validateIdentifier,
  validatePassword,
  validateOtp,
} from "@/lib/authValidation";

type LoginMode = "password" | "otp";

function getOtpDeliveryMessage(error: unknown): string {
  const axiosError = error as AxiosError<ApiErrorResponse>;
  const errorCode = axiosError.response?.data?.error?.code;

  if (errorCode === "OTP_DELIVERY_FAILED" || axiosError.response?.status === 503) {
    return "Mail service is currently unavailable. Please try again shortly.";
  }

  return getApiErrorMessage(error, "Failed to send OTP");
}

function LoginContent() {
  const authUser = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const [mode, setMode] = useState<LoginMode>("password");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [otpEmail, setOtpEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [resetPassword, setResetPassword] = useState("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState("");
  const [resetRequested, setResetRequested] = useState(false);
  const [resetCountdown, setResetCountdown] = useState(0);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetVerifyLoading, setResetVerifyLoading] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [showResetConfirmPassword, setShowResetConfirmPassword] = useState(false);
  const [resetError, setResetError] = useState("");
  const [resetInfo, setResetInfo] = useState("");
  const [oauthLoadingProvider, setOauthLoadingProvider] = useState<OAuthProvider | null>(null);
  const [showWhyChoose, setShowWhyChoose] = useState(false);

  const setAuth = useAuthStore((state) => state.setAuth);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Redirect already-authenticated users to their dashboard.
  // The middleware handles this server-side via cookie presence, but this
  // client-side fallback covers edge cases (stale cache, async cookie clear).
  useEffect(() => {
    if (hasHydrated && isAuthenticated && authUser?.username) {
      router.replace(`/dashboard/${authUser.username}`);
    }
  }, [authUser?.username, hasHydrated, isAuthenticated, router]);

  useEffect(() => {
    const authError = searchParams.get("authError");
    if (authError) {
      const message = decodeURIComponent(authError);
      setError(message);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!otpCountdown) return;
    const timer = window.setTimeout(() => setOtpCountdown((current) => Math.max(0, current - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [otpCountdown]);

  useEffect(() => {
    if (!resetCountdown) return;
    const timer = window.setTimeout(() => setResetCountdown((current) => Math.max(0, current - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [resetCountdown]);

  // Clear OAuth loader on mount or when coming back to this page (e.g. browser Back button)
  useEffect(() => {
    setOauthLoadingProvider(null);

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setOauthLoadingProvider(null);
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  const identifierPlaceholder = useMemo(
    () => "Email or username",
    []
  );

  async function handlePasswordLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");

    const validationError = validateIdentifier(identifier);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const normalized = normalizeIdentifier(identifier);
      const auth = await authApi.login({
        identifier: normalized,
        username: normalized,
        password,
      });

      setAuth(
        {
          id: auth.userId,
          username: auth.username,
          email: auth.email,
          emailVerified: auth.emailVerified,
          tenantKey: auth.tenantKey,
        },
        auth.accessToken
      );

      notify.info("Sign in successful!");
      router.push(`/dashboard/${auth.username}`);
    } catch (err: unknown) {
      const msg = getApiErrorMessage(err, "Login failed");
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  async function handleRequestOtp() {
    setError("");
    setInfo("");
    const validationError = validateEmail(otpEmail);
    if (validationError) {
      setError(validationError);
      return;
    }

    setOtpLoading(true);
    try {
      await authApi.requestOtp({ email: normalizeEmail(otpEmail) });
      setOtpRequested(true);
      setOtpCountdown(45);
      setInfo("A 6-digit OTP has been sent to your email.");
      notify.info("OTP sent to your email");
    } catch (err: unknown) {
      const msg = getOtpDeliveryMessage(err);
      setError(msg);
    } finally {
      setOtpLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");

    const emailError = validateEmail(otpEmail);
    const otpError = validateOtp(otp);
    if (emailError || otpError) {
      setError(emailError ?? otpError ?? "Invalid OTP");
      return;
    }

    setLoading(true);
    try {
      const auth = await authApi.verifyOtp({
        email: normalizeEmail(otpEmail),
        otp: normalizeOtp(otp),
      });
      setAuth(
        {
          id: auth.userId,
          username: auth.username,
          email: auth.email,
          emailVerified: auth.emailVerified,
          tenantKey: auth.tenantKey,
        },
        auth.accessToken
      );
      notify.info("OTP verified. Sign in successful!");
      router.push(`/dashboard/${auth.username}`);
    } catch (err: unknown) {
      const msg = getApiErrorMessage(err, "OTP verification failed");
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  async function handleRequestPasswordReset() {
    setResetError("");
    setResetInfo("");
    const validationError = validateEmail(resetEmail);
    if (validationError) {
      setResetError(validationError);
      return;
    }

    setResetLoading(true);
    try {
      await authApi.requestPasswordReset({ email: normalizeEmail(resetEmail) });
      setResetRequested(true);
      setResetCountdown(45);
      const message = "If that email exists, a reset code has been sent.";
      setResetInfo(message);
      notify.info("Password reset code sent");
    } catch (err: unknown) {
      const message = getApiErrorMessage(err, "Failed to request password reset");
      setResetError(message);
    } finally {
      setResetLoading(false);
    }
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    setResetError("");
    setResetInfo("");

    const emailError = validateEmail(resetEmail);
    const otpError = validateOtp(resetOtp);
    if (emailError || otpError) {
      setResetError(emailError ?? otpError ?? "Invalid reset details");
      return;
    }

    const passwordError = validatePassword(resetPassword.trim());
    if (passwordError) {
      setResetError(passwordError);
      return;
    }

    if (resetPassword !== resetConfirmPassword) {
      setResetError("New password and confirmation do not match.");
      return;
    }

    setResetVerifyLoading(true);
    try {
      await authApi.resetPassword({
        email: normalizeEmail(resetEmail),
        otp: normalizeOtp(resetOtp),
        newPassword: resetPassword.trim(),
      });
      setResetInfo("Password reset successful. Closing...");
      notify.info("Password reset successful");
      window.setTimeout(() => {
        setShowForgotPassword(false);
        setResetOtp("");
        setResetPassword("");
        setResetConfirmPassword("");
        setResetRequested(false);
        setResetCountdown(0);
        setResetError("");
        setResetInfo("");
        setPassword("");
        setIdentifier(normalizeEmail(resetEmail));
        setInfo("Password reset successful. You can now sign in with your new password.");
      }, 700);
    } catch (err: unknown) {
      const message = getApiErrorMessage(err, "Failed to reset password");
      setResetError(message);
    } finally {
      setResetVerifyLoading(false);
    }
  }

  function handleOAuth(provider: OAuthProvider) {
    const providerLabel = provider === "google" ? "Google" : "GitHub";
    setOauthLoadingProvider(provider);
    notify.info(`Continuing with ${providerLabel}...`);
    window.requestAnimationFrame(() => {
      window.location.assign(authApi.oauthUrl(provider));
    });
  }

  if (!hasHydrated) {
    return (
      <AuthLayout>
        <div className="relative flex min-h-[400px] w-full max-w-[92vw] flex-col items-center justify-center gap-2 rounded-[26px] border border-white/10 bg-white/5 px-4 py-5 shadow-2xl backdrop-blur-2xl sm:max-w-[460px] sm:gap-3 sm:px-6 sm:py-6 md:max-w-[480px] lg:max-w-[440px] lg:px-6 lg:py-6">
          <GlobalLoader label="Securing authentication..." />
        </div>
      </AuthLayout>
    );
  }

  // Show a loader while redirecting authenticated users (fallback for middleware)
  if (isAuthenticated && authUser?.username) {
    return (
      <AuthLayout>
        <div className="relative flex min-h-[400px] w-full max-w-[92vw] flex-col items-center justify-center gap-2 rounded-[26px] border border-white/10 bg-white/5 px-4 py-5 shadow-2xl backdrop-blur-2xl sm:max-w-[460px] sm:gap-3 sm:px-6 sm:py-6 md:max-w-[480px] lg:max-w-[440px] lg:px-6 lg:py-6">
          <GlobalLoader label="Redirecting to dashboard..." />
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="relative flex w-full max-w-[92vw] flex-col items-center gap-1.5 rounded-[26px] border border-white/10 bg-white/5 px-4 py-4 shadow-2xl backdrop-blur-2xl sm:max-w-[460px] sm:gap-2 sm:px-6 sm:py-6 md:max-w-[480px] lg:max-w-[440px] lg:px-6 lg:py-6">
        <WhyChooseToggle active={showWhyChoose} onClick={() => setShowWhyChoose((current) => !current)} />
        <PortfolioOSBranding />
        {oauthLoadingProvider && (
          <div className="absolute inset-0 z-20 flex items-center justify-center rounded-[26px] bg-[#0c1017]/88 backdrop-blur-md">
            <GlobalLoader
              label={`Continuing with ${oauthLoadingProvider === "google" ? "Google" : "GitHub"}...`}
            />
          </div>
        )}
        <div className="flex flex-col items-center gap-0.5 sm:gap-1">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-20 sm:w-20">
            {showWhyChoose ? (
              <LoaderCircle size={36} className="text-white/60" />
            ) : mode === "password" ? (
              <User size={36} className="text-white/60" />
            ) : (
              <Mail size={36} className="text-white/60" />
            )}
          </div>
          <h1 className="mt-0 text-lg font-semibold sm:text-xl">{showWhyChoose ? whyChooseContent.login.title : "Sign In"}</h1>
          <p className="max-w-sm text-center text-[11px] opacity-50 sm:text-xs">
            {showWhyChoose
              ? whyChooseContent.login.description
              : "Use your username, email, OAuth provider, or one-time email code."}
          </p>
        </div>

        {!showWhyChoose && (
          <div className="grid w-full grid-cols-2 rounded-2xl border border-white/10 bg-black/20 p-1 text-[11px] sm:text-sm">
            <button
              type="button"
              onClick={() => {
                setMode("password");
                setError("");
                setInfo("");
              }}
              className={`cursor-pointer rounded-xl px-4 py-2 transition ${mode === "password" ? "bg-white text-black" : "text-white/70"}`}
            >
              Password
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("otp");
                setError("");
                setInfo("");
              }}
              className={`cursor-pointer rounded-xl px-4 py-2 transition ${mode === "otp" ? "bg-white text-black" : "text-white/70"}`}
            >
              Email OTP
            </button>
          </div>
        )}

        {error && (
          <div className="w-full rounded-full border border-red-500/20 bg-red-500/20 px-3 py-1 text-center text-xs text-red-400">
            {error}
          </div>
        )}

        {info && (
          <div className="w-full rounded-full border border-emerald-500/20 bg-emerald-500/20 px-3 py-1 text-center text-xs text-emerald-400">
            {info}
          </div>
        )}

        {showWhyChoose ? (
          <WhyChoosePanel content={whyChooseContent.login} />
        ) : mode === "password" ? (
          <form onSubmit={handlePasswordLogin} className="flex w-full flex-col gap-3">
            <div className="group relative w-full">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
                <User size={18} />
              </div>
              <input
                type="text"
                placeholder={identifierPlaceholder}
                data-tooltip="AUTH_LOGIN_IDENTIFIER"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                maxLength={255}
                required
                className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-3 text-base outline-none transition-all placeholder:text-white/20 focus:border-white/40"
              />
            </div>

            <div className="group relative w-full">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                data-tooltip="AUTH_LOGIN_PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                maxLength={72}
                required
                className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-12 text-base outline-none transition-all placeholder:text-white/20 focus:border-white/40"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                data-tooltip={showPassword ? "HIDE_PASSWORD" : "SHOW_PASSWORD"}
                className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity hover:opacity-100"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className="cursor-pointer mt-1 w-full rounded-xl bg-white py-2 text-base font-semibold text-black transition-colors hover:bg-gray-200 disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </motion.button>

            <button
              type="button"
              onClick={() => {
                setShowForgotPassword(true);
                setError("");
                setInfo("");
                setResetError("");
                setResetInfo("");
                setResetEmail(normalizeEmail(identifier));
              }}
              data-tooltip="FORGOT_PASSWORD"
              className="cursor-pointer text-sm text-white/60 transition hover:text-white"
            >
              Forgot password?
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="flex w-full flex-col gap-3">
            <div className="group relative w-full">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
                <Mail size={18} />
              </div>
              <input
                type="email"
                placeholder="Email address"
                data-tooltip="AUTH_OTP_EMAIL"
                value={otpEmail}
                onChange={(e) => setOtpEmail(e.target.value)}
                maxLength={255}
                required
                className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-3 text-base outline-none transition-all placeholder:text-white/20 focus:border-white/40"
              />
            </div>

            <div className="group relative w-full">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
                <KeyRound size={18} />
              </div>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="6-digit OTP"
                data-tooltip="AUTH_OTP_CODE"
                value={otp}
                onChange={(e) => setOtp(normalizeOtp(e.target.value))}
                maxLength={6}
                required
                className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-3 text-base tracking-[0.25em] outline-none transition-all placeholder:text-white/20 focus:border-white/40"
              />
            </div>

            <div className="grid grid-cols-2 mt-1 gap-3">
              <button
                type="button"
                disabled={otpLoading || otpCountdown > 0}
                onClick={handleRequestOtp}
                data-tooltip="SEND_LOGIN_OTP"
                className="cursor-pointer rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-base transition hover:bg-white/12 disabled:opacity-50"
              >
                {otpLoading ? "Sending..." : otpCountdown > 0 ? `Resend in ${otpCountdown}s` : otpRequested ? "Resend OTP" : "Send OTP"}
              </button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="cursor-pointer rounded-xl bg-white py-2 text-base font-semibold text-black transition-colors hover:bg-gray-200 disabled:opacity-50"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </motion.button>
            </div>
          </form>
        )}

        {!showWhyChoose && (
          <>
            <div className="flex w-full items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/35">
              <div className="h-px flex-1 bg-white/10" />
              or continue with
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <OAuthProviderButtons onSelect={handleOAuth} disabled={oauthLoadingProvider !== null} />

            <div className="flex w-full flex-col items-center gap-1.5 border-t border-white/10 pt-2">
              <p className="text-center text-xs opacity-50">Don&apos;t have an account?</p>
              <button
                onClick={() => router.push("/register")}
                data-tooltip="CREATE_ACCOUNT"
                className="cursor-pointer w-full rounded-xl border border-white/10 bg-white/5 py-2 text-base transition-colors hover:bg-white/10"
              >
                Create Account
              </button>
              <div className="flex -mb-4 items-center gap-2 text-[11px] text-white/50">
                <Link
                  href="/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Privacy Policy
                </Link>
                <span aria-hidden="true">|</span>
                <Link
                  href="/terms-of-service"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
      <ForgotPasswordModal
        open={showForgotPassword}
        resetEmail={resetEmail}
        setResetEmail={setResetEmail}
        resetOtp={resetOtp}
        setResetOtp={setResetOtp}
        resetPassword={resetPassword}
        setResetPassword={setResetPassword}
        resetConfirmPassword={resetConfirmPassword}
        setResetConfirmPassword={setResetConfirmPassword}
        resetRequested={resetRequested}
        resetCountdown={resetCountdown}
        resetLoading={resetLoading}
        resetVerifyLoading={resetVerifyLoading}
        resetError={resetError}
        resetInfo={resetInfo}
        showResetPassword={showResetPassword}
        setShowResetPassword={setShowResetPassword}
        showResetConfirmPassword={showResetConfirmPassword}
        setShowResetConfirmPassword={setShowResetConfirmPassword}
        onClose={() => setShowForgotPassword(false)}
        onRequestPasswordReset={handleRequestPasswordReset}
        onResetPassword={handleResetPassword}
      />
    </AuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <AuthLayout>
        <div className="relative flex min-h-[400px] w-full max-w-[92vw] flex-col items-center justify-center gap-2 rounded-[26px] border border-white/10 bg-white/5 px-4 py-5 shadow-2xl backdrop-blur-2xl sm:max-w-[460px] sm:gap-3 sm:px-6 sm:py-6 md:max-w-[480px] lg:max-w-[440px] lg:px-6 lg:py-6">
          <GlobalLoader label="Securing authentication..." />
        </div>
      </AuthLayout>
    }>
      <LoginContent />
    </Suspense>
  );
}

function ForgotPasswordModal({
  open,
  resetEmail,
  setResetEmail,
  resetOtp,
  setResetOtp,
  resetPassword,
  setResetPassword,
  resetConfirmPassword,
  setResetConfirmPassword,
  resetRequested,
  resetCountdown,
  resetLoading,
  resetVerifyLoading,
  resetError,
  resetInfo,
  showResetPassword,
  setShowResetPassword,
  showResetConfirmPassword,
  setShowResetConfirmPassword,
  onClose,
  onRequestPasswordReset,
  onResetPassword,
}: {
  open: boolean;
  resetEmail: string;
  setResetEmail: (value: string) => void;
  resetOtp: string;
  setResetOtp: (value: string) => void;
  resetPassword: string;
  setResetPassword: (value: string) => void;
  resetConfirmPassword: string;
  setResetConfirmPassword: (value: string) => void;
  resetRequested: boolean;
  resetCountdown: number;
  resetLoading: boolean;
  resetVerifyLoading: boolean;
  resetError: string;
  resetInfo: string;
  showResetPassword: boolean;
  setShowResetPassword: React.Dispatch<React.SetStateAction<boolean>>;
  showResetConfirmPassword: boolean;
  setShowResetConfirmPassword: React.Dispatch<React.SetStateAction<boolean>>;
  onClose: () => void;
  onRequestPasswordReset: () => void;
  onResetPassword: (e: React.FormEvent) => Promise<void>;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
      <form
        onSubmit={onResetPassword}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[460px] rounded-[28px] border border-white/10 bg-[#111318]/95 p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-white">Reset password</h2>
            <p className="mt-1 text-xs text-white/55">Request a code, then verify it here to set a new password.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-white/50 px-3 py-1 text-xs text-white/75 transition hover:text-white"
          >
            Close
          </button>
        </div>

        {resetError && (
          <div className="mb-3 w-full rounded-full border border-red-500/20 bg-red-500/20 px-3 py-1 text-center text-xs text-red-400">
            {resetError}
          </div>
        )}

        {resetInfo && (
          <div className="mb-3 w-full rounded-full border border-emerald-500/20 bg-emerald-500/20 px-3 py-1 text-center text-xs text-emerald-400">
            {resetInfo}
          </div>
        )}

        <div className="flex flex-col gap-3">
          <div className="group relative w-full">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
              <Mail size={18} />
            </div>
            <input
              type="email"
              placeholder="Account email"
              data-tooltip="AUTH_RESET_EMAIL"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              maxLength={255}
              required
              className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-3 text-base outline-none transition-all placeholder:text-white/20 focus:border-white/40"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={resetLoading || resetCountdown > 0}
              onClick={onRequestPasswordReset}
              data-tooltip="SEND_RESET_CODE"
              className="cursor-pointer rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-sm transition hover:bg-white/12 disabled:opacity-50"
            >
              {resetLoading ? "Sending..." : resetCountdown > 0 ? `Resend in ${resetCountdown}s` : resetRequested ? "Resend Code" : "Send Reset Code"}
            </button>
            <div className="flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-white/45">
              Check spam if needed
            </div>
          </div>

          <div className="group relative w-full">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
              <KeyRound size={18} />
            </div>
            <input
              type="text"
              inputMode="numeric"
              placeholder="6-digit reset code"
              data-tooltip="AUTH_RESET_OTP"
              value={resetOtp}
              onChange={(e) => setResetOtp(normalizeOtp(e.target.value))}
              maxLength={6}
              required
              className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-3 text-base tracking-[0.25em] outline-none transition-all placeholder:text-white/20 focus:border-white/40"
            />
          </div>

          <div className="group relative w-full">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
              <Lock size={18} />
            </div>
            <input
              type={showResetPassword ? "text" : "password"}
              placeholder="New password"
              data-tooltip="AUTH_RESET_NEW_PASSWORD"
              value={resetPassword}
              onChange={(e) => setResetPassword(e.target.value)}
              maxLength={72}
              required
              className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-12 text-base outline-none transition-all placeholder:text-white/20 focus:border-white/40"
            />
            <button
              type="button"
              onClick={() => setShowResetPassword((current) => !current)}
              data-tooltip={showResetPassword ? "HIDE_RESET_PASSWORD" : "SHOW_RESET_PASSWORD"}
              className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity hover:opacity-100"
            >
              {showResetPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="group relative w-full">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
              <Lock size={18} />
            </div>
            <input
              type={showResetConfirmPassword ? "text" : "password"}
              placeholder="Confirm new password"
              data-tooltip="AUTH_RESET_CONFIRM_PASSWORD"
              value={resetConfirmPassword}
              onChange={(e) => setResetConfirmPassword(e.target.value)}
              maxLength={72}
              required
              className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-12 text-base outline-none transition-all placeholder:text-white/20 focus:border-white/40"
            />
            <button
              type="button"
              onClick={() => setShowResetConfirmPassword((current) => !current)}
              data-tooltip={showResetConfirmPassword ? "HIDE_RESET_CONFIRM" : "SHOW_RESET_CONFIRM"}
              className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity hover:opacity-100"
            >
              {showResetConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            disabled={resetVerifyLoading}
            data-tooltip="RESET_PASSWORD"
            className="cursor-pointer rounded-xl bg-white py-2 text-base font-semibold text-black transition-colors hover:bg-gray-200 disabled:opacity-50"
          >
            <span className="inline-flex items-center justify-center gap-2">
              {resetVerifyLoading ? <LoaderCircle size={18} className="animate-spin" /> : null}
              {resetVerifyLoading ? "Resetting..." : "Reset Password"}
            </span>
          </motion.button>
        </div>
      </form>
    </div>
  );
}

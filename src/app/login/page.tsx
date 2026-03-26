"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { authApi, getApiErrorMessage } from "@/lib/api";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import AuthLayout from "@/components/system/AuthLayout";
import OAuthProviderButtons from "@/components/system/OAuthProviderButtons";
import { Eye, EyeOff, User, Lock, Mail, KeyRound } from "lucide-react";
import {
  normalizeEmail,
  normalizeIdentifier,
  normalizeOtp,
  validateEmail,
  validateIdentifier,
  validateOtp,
} from "@/lib/authValidation";

type LoginMode = "password" | "otp";

export default function LoginPage() {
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

  const setAuth = useAuthStore((state) => state.setAuth);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const authError = searchParams.get("authError");
    if (authError) {
      setError(decodeURIComponent(authError));
    }
  }, [searchParams]);

  useEffect(() => {
    if (!otpCountdown) return;
    const timer = window.setTimeout(() => setOtpCountdown((current) => Math.max(0, current - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [otpCountdown]);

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
        },
        auth.accessToken
      );

      router.push(`/dashboard/${auth.username}`);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, "Login failed"));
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
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, "Failed to send OTP"));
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
        },
        auth.accessToken
      );
      router.push(`/dashboard/${auth.username}`);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, "OTP verification failed"));
    } finally {
      setLoading(false);
    }
  }

  function handleOAuth(provider: "google" | "github" | "linkedin") {
    window.location.assign(authApi.oauthUrl(provider));
  }

  return (
    <AuthLayout>
      <div className="flex w-full max-w-[92vw] flex-col items-center gap-2 rounded-[26px] border border-white/10 bg-white/5 px-4 py-5 shadow-2xl backdrop-blur-2xl sm:max-w-[460px] sm:gap-3 sm:px-6 sm:py-6 md:max-w-[480px] lg:max-w-[440px] lg:px-6 lg:py-6">
        <div className="flex flex-col items-center gap-1">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-20 sm:w-20">
            {mode === "password" ? <User size={36} className="text-white/60" /> : <Mail size={36} className="text-white/60" />}
          </div>
          <h1 className="mt-0 text-lg font-semibold sm:text-xl">Sign In</h1>
          <p className="max-w-sm text-[11px] opacity-50 sm:text-xs">Use your username, email, OAuth provider, or one-time email code.</p>
        </div>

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

        {error && (
          <div className="w-full rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-center text-xs text-red-400">
            {error}
          </div>
        )}

        {info && (
          <div className="w-full rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-center text-xs text-emerald-300">
            {info}
          </div>
        )}

        {mode === "password" ? (
          <form onSubmit={handlePasswordLogin} className="flex w-full flex-col gap-3">
            <div className="group relative w-full">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
                <User size={18} />
              </div>
              <input
                type="text"
                placeholder={identifierPlaceholder}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-12 text-base outline-none transition-all placeholder:text-white/20 focus:border-white/40"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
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
                value={otpEmail}
                onChange={(e) => setOtpEmail(e.target.value)}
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
                className="cursor-pointer rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-base transition hover:bg-white/12 disabled:opacity-50"
              >
                {otpLoading ? "Sending..." : otpCountdown > 0 ? `Resend in ${otpCountdown}s` : otpRequested ? "Resend OTP" : "Send OTP"}
              </button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="rounded-xl bg-white py-2 text-base font-semibold text-black transition-colors hover:bg-gray-200 disabled:opacity-50"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </motion.button>
            </div>
          </form>
        )}

        <div className="flex w-full items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/35">
          <div className="h-px flex-1 bg-white/10" />
          or continue with
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <OAuthProviderButtons onSelect={handleOAuth} />

        <div className="flex w-full flex-col items-center gap-2 border-t border-white/10 pt-2">
          <p className="text-center text-sm opacity-50">Don&apos;t have an account?</p>
          <button
            onClick={() => router.push("/register")}
            className="cursor-pointer w-full rounded-xl border border-white/10 bg-white/5 py-2 text-base transition-colors hover:bg-white/10"
          >
            Register Subdomain
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}

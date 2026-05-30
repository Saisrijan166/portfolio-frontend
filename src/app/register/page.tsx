"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { authApi, getApiErrorMessage } from "@/lib/api";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AuthLayout from "@/components/system/AuthLayout";
import GlobalLoader from "@/components/system/GlobalLoader";
import OAuthProviderButtons, { type OAuthProvider } from "@/components/system/OAuthProviderButtons";
import PortfolioOSBranding from "@/components/system/PortfolioOSBranding";
import WhyChooseToggle from "@/components/system/WhyChooseToggle";
import WhyChoosePanel from "@/components/system/WhyChoosePanel";
import { whyChooseContent } from "@/data/whyChooseContent";
import { Eye, EyeOff, UserPlus, Mail, Lock, User } from "lucide-react";
import { normalizeEmail, validateEmail, validatePassword } from "@/lib/authValidation";
import { getUsernameValidationMessage, normalizeUsernameInput } from "@/lib/username";
import { notify } from "@/store/useGlobalNotifyStore";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showWhyChoose, setShowWhyChoose] = useState(false);

  const setAuth = useAuthStore((state) => state.setAuth);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const authUser = useAuthStore((state) => state.user);
  const router = useRouter();

  // Redirect already-authenticated users to their dashboard.
  // The middleware handles this server-side via cookie presence, but this
  // client-side fallback covers edge cases (stale cache, async cookie clear).
  useEffect(() => {
    if (hasHydrated && isAuthenticated && authUser?.username) {
      router.replace(`/dashboard/${authUser.username}`);
    }
  }, [hasHydrated, isAuthenticated, authUser?.username, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const normalizedUsername = normalizeUsernameInput(username);
    const usernameError = getUsernameValidationMessage(normalizedUsername);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (usernameError || emailError || passwordError) {
      setError(usernameError ?? emailError ?? passwordError ?? "Invalid registration details");
      return;
    }

    setLoading(true);

    try {
      const auth = await authApi.register({
        username: normalizedUsername,
        email: normalizeEmail(email),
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

      notify.info("Account created successfully!");
      router.push(`/dashboard/${auth.username}`);
    } catch (err: unknown) {
      const msg = getApiErrorMessage(err, "Registration failed");
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  function handleOAuth(provider: OAuthProvider) {
    window.location.assign(authApi.oauthUrl(provider));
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
      <div className="relative flex w-full max-w-[92vw] flex-col items-center gap-2 rounded-[26px] border border-white/10 bg-white/5 px-4 py-5 shadow-2xl backdrop-blur-2xl sm:max-w-[460px] sm:gap-3 sm:px-6 sm:py-6 md:max-w-[480px] lg:max-w-[440px] lg:px-6 lg:py-6">
        <WhyChooseToggle active={showWhyChoose} onClick={() => setShowWhyChoose((current) => !current)} />
        <PortfolioOSBranding />
        <div className="flex flex-col items-center gap-1">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-20 sm:w-20">
            {showWhyChoose ? <User size={36} className="text-white/60" /> : <UserPlus size={36} className="text-white/60" />}
          </div>
          <h1 className="mt-0 text-lg font-semibold sm:text-xl">{showWhyChoose ? whyChooseContent.register.title : "Create Account"}</h1>
          <p className="max-w-sm text-center text-[11px] opacity-50 sm:text-xs">
            {showWhyChoose
              ? whyChooseContent.register.description
              : "Reserve your portfolio username and create your portfolio workspace."}
          </p>
        </div>

        {error && (
          <div className="w-full rounded-full border border-red-500/20 bg-red-500/20 px-3 py-1 text-center text-xs text-red-400">
            {error}
          </div>
        )}

        {showWhyChoose ? (
          <WhyChoosePanel content={whyChooseContent.register} />
        ) : (
          <>
            <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3">
              <div className="group relative w-full">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Username"
                  data-tooltip="AUTH_REG_USERNAME"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  maxLength={31}
                  required
                  className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-3 text-base outline-none transition-all placeholder:text-white/20 focus:border-white/40"
                />
              </div>

              <div className="group relative w-full">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  data-tooltip="AUTH_REG_EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  data-tooltip="AUTH_REG_PASSWORD"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  maxLength={72}
                  required
                  className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pl-10 pr-12 text-base outline-none transition-all placeholder:text-white/20 focus:border-white/40"
                />
                <button
                  type="button"
                  data-tooltip={showPassword ? "HIDE_PASSWORD" : "SHOW_PASSWORD"}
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
                {loading ? "Creating Account..." : "Sign Up"}
              </motion.button>
            </form>

            <div className="flex w-full items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/35">
              <div className="h-px flex-1 bg-white/10" />
              or continue with
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <OAuthProviderButtons onSelect={handleOAuth} />

            <div className="flex w-full flex-col items-center gap-2 border-t border-white/10 pt-3">
              <p className="text-center text-sm opacity-50">Already have an account?</p>
              <button
                onClick={() => router.push("/login")}
                data-tooltip="AUTH_BACK_LOGIN"
                className="cursor-pointer w-full rounded-xl border border-white/10 bg-white/5 py-2 text-base transition-colors hover:bg-white/10"
              >
                Back to Login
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
    </AuthLayout>
  );
}

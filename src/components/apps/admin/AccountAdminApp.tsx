"use client";

import type React from "react";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AtSign,
  CheckCircle2,
  Check,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  LogOut,
  Save,
  ShieldCheck,
  ChevronDown,
  UserRound,
  XCircle,
} from "lucide-react";
import { accountApi, authApi, getApiErrorMessage } from "@/lib/api";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify, useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import { getUsernameValidationMessage, normalizeUsernameInput } from "@/lib/username";
import { logoutAndRedirect } from "@/lib/session";
import type { AccountDto, UsernameAvailabilityDto } from "@/lib/portfolio.types";
import { buildLandingPageUrl, buildLoginUrl, buildPortfolioPageUrl } from "@/lib/publicUrls";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import SharePortfolioButton from "@/components/system/SharePortfolioButton";
import { Skeleton } from "@/components/ui/Skeleton";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import UsernameConsentModal from "@/components/apps/admin/UsernameConsentModal";
import { getUsernameConsentContent } from "@/lib/usernameConsentContent";

const inputCls =
  "w-full rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/30 px-4 py-2.5 text-sm outline-none transition focus:border-orange-500";

type AvailabilityState =
  | { state: "idle"; message: string }
  | { state: "checking"; message: string }
  | { state: "available"; message: string }
  | { state: "taken"; message: string }
  | { state: "invalid"; message: string };

const initialAvailability: AvailabilityState = {
  state: "idle",
  message: "Your username becomes part of your public portfolio URL and the sign-in user name you use for your dashboard.",
};

const ACCOUNT_BOOTSTRAP_CACHE_TTL_MS = 5000;
let accountBootstrapCache: { data: AccountDto; fetchedAt: number } | null = null;
let accountBootstrapPromise: Promise<AccountDto> | null = null;

async function getInitialAccountData(): Promise<AccountDto> {
  const now = Date.now();

  if (accountBootstrapCache && now - accountBootstrapCache.fetchedAt < ACCOUNT_BOOTSTRAP_CACHE_TTL_MS) {
    return accountBootstrapCache.data;
  }

  if (accountBootstrapPromise) {
    return accountBootstrapPromise;
  }

  accountBootstrapPromise = accountApi
    .getAccount()
    .then((data) => {
      accountBootstrapCache = { data, fetchedAt: Date.now() };
      return data;
    })
    .finally(() => {
      accountBootstrapPromise = null;
    });

  return accountBootstrapPromise;
}

export default function AccountAdminApp() {
  const authUser = useAuthStore((state) => state.user);
  const confirm = useConfirmationDialogStore((state) => state.confirm);

  const [account, setAccount] = useState<AccountDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingUsername, setSavingUsername] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [verifyingEmail, setVerifyingEmail] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [loggingOutAll, setLoggingOutAll] = useState(false);
  const [editingUsername, setEditingUsername] = useState(false);

  const [usernameInput, setUsernameInput] = useState("");
  const [availability, setAvailability] = useState<AvailabilityState>(initialAvailability);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [copiedLanding, setCopiedLanding] = useState(false);
  const [copiedPortfolio, setCopiedPortfolio] = useState(false);

  const [showConsent, setShowConsent] = useState(false);
  const [showVerifyEmail, setShowVerifyEmail] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [inlineConsentExpanded, setInlineConsentExpanded] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadAccount() {
      try {
        setLoading(true);
        const data = await getInitialAccountData();
        if (!active) {
          return;
        }

        setAccount(data);
        setUsernameInput(data.username);
      } catch (error: unknown) {
        if (!active) {
          return;
        }
        notify.error(getApiErrorMessage(error, "Failed to load account"));
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadAccount();

    return () => {
      active = false;
    };
  }, []);

  const normalizedUsername = useMemo(
    () => normalizeUsernameInput(usernameInput),
    [usernameInput]
  );
  const loginUrl = useMemo(() => buildLoginUrl(), []);
  const consentContent = useMemo(
    () => getUsernameConsentContent(process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "your-domain.com"),
    []
  );

  const usernameChanged = !!account && normalizedUsername !== account.username;

  useEffect(() => {
    if (!account || !editingUsername) {
      return;
    }

    if (!usernameChanged) {
      setAvailability(initialAvailability);
      return;
    }

    const validationMessage = getUsernameValidationMessage(usernameInput);
    if (validationMessage) {
      setAvailability({ state: "invalid", message: validationMessage });
      return;
    }

    let active = true;
    setAvailability({ state: "checking", message: "Checking username availability..." });

    const timer = window.setTimeout(async () => {
      try {
        const result = await accountApi.checkUsernameAvailability(normalizedUsername);
        if (!active) {
          return;
        }
        setAvailability(toAvailabilityState(result));
      } catch (error: unknown) {
        if (!active) {
          return;
        }
        setAvailability({
          state: "invalid",
          message: getApiErrorMessage(error, "Failed to validate username"),
        });
      }
    }, 1000);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [account, editingUsername, normalizedUsername, usernameChanged, usernameInput]);

  async function handleLogout() {
    const confirmed = await confirm({
      title: "Sign out",
      message: "You will be logged out from this device.",
      confirmText: "Logout",
      cancelText: "Stay Signed In",
      variant: "danger",
    });

    if (!confirmed) {
      return;
    }

    try {
      setLoggingOut(true);
      await authApi.logout();
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to revoke the current session cleanly"));
    } finally {
      logoutAndRedirect();
    }
  }

  async function handleLogoutAll() {
    const confirmed = await confirm({
      title: "Sign out all devices",
      message: "This will revoke all active sessions and require sign-in again everywhere.",
      confirmText: "Logout All",
      cancelText: "Cancel",
      variant: "danger",
    });

    if (!confirmed) {
      return;
    }

    try {
      setLoggingOutAll(true);
      await authApi.logoutAll();
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to revoke all sessions"));
    } finally {
      logoutAndRedirect();
    }
  }

  function startUsernameEdit() {
    setEditingUsername(true);
    setUsernameInput(account?.username ?? "");
    setAvailability(initialAvailability);
  }

  function cancelUsernameEdit() {
    setEditingUsername(false);
    setUsernameInput(account?.username ?? "");
    setAvailability(initialAvailability);
    setShowConsent(false);
    setConsentChecked(false);
  }

  async function validateUsernameChangeAttempt() {
    if (!account || !editingUsername || !usernameChanged) {
      return false;
    }

    const validationMessage = getUsernameValidationMessage(usernameInput);
    if (validationMessage) {
      setAvailability({ state: "invalid", message: validationMessage });
      notify.error(validationMessage);
      return false;
    }

    try {
      await accountApi.checkUsernameAvailability(normalizedUsername);
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to validate username"));
      return false;
    }

    return true;
  }

  async function handleUsernameSave() {
    const isValid = await validateUsernameChangeAttempt();
    if (!isValid) {
      return;
    }

    setShowConsent(true);
  }

  async function handleConsentConfirm() {
    const isValid = await validateUsernameChangeAttempt();
    if (!isValid) {
      return;
    }

    if (!consentChecked) {
      notify.warning("You must acknowledge the username change consequences first.");
      return;
    }

    setShowConsent(false);

    const confirmed = await confirm({
      title: "Confirm username change",
      message:
        "You’ll be signed out and need to log in again with the new username. Do you want to continue?",
      confirmText: "Change Username",
      cancelText: "Keep Current",
      variant: "danger",
    });

    if (!confirmed) {
      return;
    }

    try {
      setSavingUsername(true);
      const updated = await accountApi.updateUsername({ username: normalizedUsername });
      accountBootstrapCache = { data: updated, fetchedAt: Date.now() };
      setAccount(updated);
      setEditingUsername(false);
      notify.success("Username updated. Sign in again with the new username.");
      logoutAndRedirect();
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to update username"));
    } finally {
      setSavingUsername(false);
    }
  }

  function getPasswordRules(pw: string) {
    return [
      { label: "Minimum 8 characters", met: pw.length >= 8 },
      { label: "Has uppercase letter", met: /[A-Z]/.test(pw) },
      { label: "Has lowercase letter", met: /[a-z]/.test(pw) },
      { label: "Has number", met: /[0-9]/.test(pw) },
      { label: "Has special character", met: /[^A-Za-z0-9]/.test(pw) },
    ];
  }

  async function handlePasswordSave() {
    const trimmedPassword = newPassword.trim();

    if (!trimmedPassword || !confirmPassword) {
      notify.error("Complete the new password fields before saving.");
      return;
    }

    const rules = getPasswordRules(trimmedPassword);
    const failedRules = rules.filter((r) => !r.met);
    if (failedRules.length > 0) {
      notify.error(`Password must satisfy: ${failedRules.map((r) => r.label.toLowerCase()).join(", ")}`);
      return;
    }

    if (trimmedPassword !== confirmPassword) {
      notify.error("New password and confirmation do not match.");
      return;
    }

    try {
      setSavingPassword(true);
      const updated = await accountApi.changePassword({
        newPassword: trimmedPassword,
      });
      accountBootstrapCache = { data: updated, fetchedAt: Date.now() };
      setAccount(updated);
      setNewPassword("");
      setConfirmPassword("");
      notify.success(updated.hasPassword ? "Password updated successfully." : "Password status could not be updated.");
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to update password"));
    } finally {
      setSavingPassword(false);
    }
  }

  async function handleVerifyEmailSuccess() {
    try {
      setVerifyingEmail(true);
      const updated = await accountApi.verifyEmail();
      accountBootstrapCache = { data: updated, fetchedAt: Date.now() };
      setAccount(updated);
      notify.success("Email marked as verified.");
      setShowVerifyEmail(false);
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to update email verification"));
    } finally {
      setVerifyingEmail(false);
    }
  }

  const landingPageUrl = account ? buildLandingPageUrl(account.username) : "";
  const portfolioUrl = account ? buildPortfolioPageUrl(account.username) : "";

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<AccountAdminSkeleton />}>
      {account && (
        <div className="h-full overflow-y-auto no-scrollbar px-6 py-8 text-[var(--os-text)] sm:px-6 lg:px-10">
          <div className="mx-auto max-w-3xl space-y-10">
            <header>
              <h1 className="text-xl font-semibold text-[var(--os-text)]/80">
                {ADMIN_HEADERS.ACCOUNT.title}
              </h1>
              <p className="text-sm text-[var(--os-text)]/65">
                {ADMIN_HEADERS.ACCOUNT.subtitle}
              </p>
            </header>

            <Section title="Linked Sign-In Methods" icon={<ShieldCheck size={15} />}>
              <div className="flex flex-wrap gap-3">
                {account.providers.map((provider) => (
                  <span
                    key={provider}
                    className="rounded-lg border border-[var(--os-border)] bg-[var(--os-hover)]/20 px-4 py-2 text-sm font-medium"
                  >
                    {formatProviderLabel(provider, account.hasPassword)}
                  </span>
                ))}
                <span className={`rounded-lg border border-[var(--os-border)] bg-[var(--os-hover)]/20 px-4 py-2 text-sm text-[var(--os-text)]/60 ${account.hasPassword ? "" : "border-red-500/20 bg-red-500/20"}`}>
                  Password {account.hasPassword ? "enabled" : "not set"}
                </span>
              </div>
            </Section>

            <Section title="Identity" icon={<UserRound size={15} />}>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Email">
                  <ReadOnlyRow icon={<AtSign size={16} />} value={account?.email || ""} />
                </Field>

                <Field label="Role">
                  <ReadOnlyRow icon={<ShieldCheck size={16} />} value={account?.role ? account.role.replace(/^ROLE_/, "") : ""} />
                </Field>

                <Field label="Email Status">
                  <div className="space-y-3">
                    <ReadOnlyRow
                      icon={account?.emailVerified ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      value={account?.emailVerified ? "Verified" : "Not verified"}
                    />
                    {!account.emailVerified && (
                      <button
                        type="button"
                        onClick={() => setShowVerifyEmail(true)}
                        data-tooltip="ADMIN_ACCOUNT_VERIFY_EMAIL"
                        disabled={verifyingEmail}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-orange-500 bg-orange-500 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <ShieldCheck size={15} />
                        {verifyingEmail ? "Verifying..." : "Verify Email"}
                      </button>
                    )}
                  </div>
                </Field>

                <Field label="Account Status">
                  <ReadOnlyRow icon={<ShieldCheck size={16} />} value={account?.status ?? ""} />
                </Field>

                <Field label="Username" className="md:col-span-2">
                  {!editingUsername ? (
                    <div className="space-y-3">
                      <ReadOnlyRow icon={<AtSign size={16} />} value={account?.username || ""} />
                      <button
                        type="button"
                        data-tooltip="ADMIN_ACCOUNT_CHANGE_USERNAME_BTN"
                        onClick={startUsernameEdit}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--os-border)] px-4 py-2.5 text-sm font-medium bg-[var(--os-text)] text-[var(--os-bg)] transition hover:opacity-85"
                      >
                        <UserRound size={15} />
                        Change Username
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <input
                        value={usernameInput}
                        onChange={(event) => setUsernameInput(event.target.value)}
                        maxLength={31}
                        className={`${inputCls} ${availability.state === "taken" || availability.state === "invalid"
                          ? "border-red-500/70 ring-1 ring-red-500/40"
                          : ""
                          }`}
                        placeholder="your-username"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                      />
                      <AdminCharacterCount value={usernameInput} max={31} className="-mt-2" />

                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--os-border)]/70 bg-[var(--os-hover)]/12 px-4 py-3 text-sm">
                        <div className="flex items-center gap-2">
                          {availability.state === "checking" && (
                            <LoaderCircle size={16} className="animate-spin text-orange-400" />
                          )}
                          {availability.state === "available" && (
                            <CheckCircle2 size={16} className="text-emerald-400" />
                          )}
                          {(availability.state === "taken" || availability.state === "invalid") && (
                            <XCircle size={16} className="text-red-400" />
                          )}
                          {availability.state === "idle" && (
                            <AtSign size={16} className="text-[var(--os-text)]/45" />
                          )}
                          <span
                            className={`${availability.state === "taken" || availability.state === "invalid"
                              ? "text-red-400"
                              : availability.state === "available"
                                ? "text-emerald-400"
                                : "text-[var(--os-text)]/65"
                              }`}
                          >
                            {availability.message}
                          </span>
                        </div>

                        <span className="rounded-full bg-[var(--os-bg)]/70 px-3 py-1 font-mono text-xs text-[var(--os-text)]/55">
                          {buildLandingPageUrl(normalizedUsername || account.username)}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <motion.button
                          whileTap={{ scale: 0.98 }}
                          data-tooltip="ADMIN_ACCOUNT_SAVE_USERNAME"
                          onClick={handleUsernameSave}
                          disabled={!usernameChanged || savingUsername || availability.state === "checking"}
                          className="flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--os-text)] px-5 py-2.5 font-medium text-[var(--os-bg)] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Save size={16} />
                          {savingUsername ? "Saving..." : "Save Username"}
                        </motion.button>

                        <button
                          type="button"
                          data-tooltip="ADMIN_ACCOUNT_CANCEL_USERNAME"
                          onClick={cancelUsernameEdit}
                          className="cursor-pointer rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 px-5 py-2.5 text-sm font-medium transition hover:bg-[var(--os-hover)]/40"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </Field>
              </div>
            </Section>

            <Section title="Username Change Notes" icon={<ShieldCheck size={15} />}>
              <div className={`rounded-3xl border p-5 text-sm transition-all duration-300 ${showConsent ? "border-orange-500 bg-orange-500/10 ring-2 ring-orange-500/20" : "border-amber-500/25 bg-amber-500/8"}`}>
                <div className={`font-semibold uppercase tracking-[0.22em] ${showConsent ? "text-orange-400" : "text-amber-300"}`}>
                  {consentContent.inlineLabel}
                </div>
                <div className="mt-3 space-y-3 text-[var(--os-text)]/72">
                  {consentContent.items
                    .slice(0, inlineConsentExpanded ? consentContent.items.length : consentContent.previewCount)
                    .map((item) => (
                      <div key={item.title} className="rounded-2xl border border-white/8 bg-black/5 px-4 py-2">
                        <p className="text-sm font-semibold text-[var(--os-text)]/86">{item.title}</p>
                        <p className="mt-1 text-sm leading-6">{item.detail}</p>
                      </div>
                    ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setInlineConsentExpanded((value) => !value)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/15 px-4 py-2 text-sm font-medium transition hover:bg-[var(--os-hover)]/35"
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${inlineConsentExpanded ? "rotate-180" : ""}`}
                    />
                    {inlineConsentExpanded ? "Show Less" : "Read More"}
                  </button>

                  <p className="text-xs text-[var(--os-text)]/55">
                    The full consent form appears in a popup when you save a new username.
                  </p>
                </div>
              </div>
            </Section>

            <Section title="Live Portfolio" icon={<ExternalLink size={15} />}>
              <div className="rounded-3xl border border-amber-500/25 bg-amber-500/8 p-5">
                <div className="flex flex-col gap-5">
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-400/90">
                      Portfolio URL
                    </div>
                    <div className="mt-2 flex items-center gap-2 break-all font-mono text-sm text-[var(--os-text)]/80">
                      <span>{landingPageUrl}</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(landingPageUrl).then(() => {
                            setCopiedLanding(true);
                            useGlobalNotifyStore.getState().show({
                              message: "Portfolio link copied",
                              type: "system"
                            });
                            setTimeout(() => setCopiedLanding(false), 1000);
                          });
                        }}
                        className="shrink-0 inline-flex cursor-pointer items-center justify-center rounded-lg border border-[var(--os-border)] bg-[var(--os-hover)]/20 p-1.5 transition hover:bg-[var(--os-hover)]/50"
                        data-tooltip="COPY_PORTFOLIO_LINK"
                      >
                        {copiedLanding ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--os-text)]/60">
                      Direct Portfolio URL
                    </div>
                    <div className="mt-2 flex items-center gap-2 break-all font-mono text-sm text-[var(--os-text)]/80">
                      <span>{portfolioUrl}</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(portfolioUrl).then(() => {
                            setCopiedPortfolio(true);
                            useGlobalNotifyStore.getState().show({
                              message: "Direct portfolio link copied",
                              type: "system"
                            });
                            setTimeout(() => setCopiedPortfolio(false), 1000);
                          });
                        }}
                        className="shrink-0 inline-flex cursor-pointer items-center justify-center rounded-lg border border-[var(--os-border)] bg-[var(--os-hover)]/20 p-1.5 transition hover:bg-[var(--os-hover)]/50"
                        data-tooltip="COPY_PORTFOLIO_LINK"
                      >
                        {copiedPortfolio ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => window.open(landingPageUrl, "_blank", "noopener,noreferrer")}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-orange-400"
                    >
                      <ExternalLink size={15} />
                      Open Landing Page
                    </button>
                    
                    <SharePortfolioButton
                      variant="admin"
                      portfolioUrl={portfolioUrl}
                      adminLoginUrl={loginUrl}
                    />
                    
                  </div>
                </div>
              </div>
            </Section>

            <Section title="Password Reset" icon={<KeyRound size={15} />}>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="New Password">
                  <div className="relative">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(event) => setNewPassword(event.target.value)}
                      maxLength={72}
                      className={inputCls}
                      placeholder="New password"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-80 transition cursor-pointer"
                      tabIndex={-1}
                    >
                      {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <AdminCharacterCount value={newPassword} max={72} />

                  {/* Password Strength Rules */}
                  {newPassword.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {getPasswordRules(newPassword).map((rule) => (
                        <div
                          key={rule.label}
                          className={`flex items-center gap-2 text-sm transition ${rule.met ? "text-emerald-500" : "text-red-500"
                            }`}
                        >
                          {rule.met ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                          {rule.label}
                        </div>
                      ))}
                    </div>
                  )}
                </Field>

                <Field label="Confirm New Password">
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      maxLength={72}
                      className={inputCls}
                      placeholder="Confirm new password"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-80 transition cursor-pointer"
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <AdminCharacterCount value={confirmPassword} max={72} />

                  {/* Password match indicator */}
                  {confirmPassword.length > 0 && (
                    <div className={`mt-2 flex items-center gap-2 text-sm transition ${newPassword === confirmPassword ? "text-emerald-500" : "text-red-500"
                      }`}>
                      {newPassword === confirmPassword ? (
                        <><CheckCircle2 size={14} /> Passwords match</>
                      ) : (
                        <><XCircle size={14} /> Passwords do not match</>
                      )}
                    </div>
                  )}
                </Field>
              </div>

              <div className="rounded-2xl border border-[var(--os-border)]/70 bg-[var(--os-hover)]/12 px-4 py-3 text-sm text-[var(--os-text)]/65">
                {account.hasPassword
                  ? "Choose a strong password you can remember. After saving, your new password is used the next time you sign in."
                  : "You do not have a password yet. Set one here to enable email/username plus password sign-in alongside your existing login methods."}
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                data-tooltip={account.hasPassword ? "ADMIN_ACCOUNT_UPDATE_PASSWORD" : "ADMIN_ACCOUNT_SET_PASSWORD"}
                onClick={handlePasswordSave}
                disabled={savingPassword}
                className={`flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 font-medium transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50 ${!account.hasPassword
                  ? "bg-orange-500 text-[var(--os-bg)]"
                  : "bg-[var(--os-text)] text-[var(--os-bg)]"
                  }`}
              >
                <KeyRound size={16} />
                {savingPassword ? "Updating..." : account.hasPassword ? "Update Password" : "Set Password"}
              </motion.button>
            </Section>

            <div className="rounded-2xl border border-red-500/60 bg-red-500/20 px-4 py-4 text-base text-[var(--os-text)]/60">
              <div>
                <div>
                  Signed in as <span className="font-medium text-[var(--os-text)]">{authUser?.username ?? account?.username}</span>
                </div>
                <button
                  type="button"
                  data-tooltip="ADMIN_ACCOUNT_LOGOUT"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full bg-red-500 px-8 py-2 text-lg font-semibold text-[var(--os-bg)] transition hover:bg-red-500/80 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <LogOut size={20} />
                  {loggingOut ? "Logging Out..." : "Logout"}
                </button>
              </div>
              <button
                type="button"
                data-tooltip="ADMIN_ACCOUNT_LOGOUT_ALL"
                onClick={handleLogoutAll}
                disabled={loggingOutAll}
                className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--os-hover)] px-8 py-2 text-lg font-semibold transition hover:bg-[var(--os-hover)]/50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShieldCheck size={18} />
                {loggingOutAll ? "Revoking..." : "Logout All Devices"}
              </button>
            </div>
          </div>
        </div>
      )}
      <UsernameConsentModal
        open={showConsent}
        checked={consentChecked}
        saving={savingUsername}
        content={consentContent}
        onCheckedChange={setConsentChecked}
        onClose={() => {
          setShowConsent(false);
          setConsentChecked(false);
        }}
        onConfirm={handleConsentConfirm}
      />
      <VerifyEmailModal
        open={showVerifyEmail}
        email={account?.email || ""}
        onClose={() => setShowVerifyEmail(false)}
        onSuccess={handleVerifyEmailSuccess}
      />
    </SkeletonWrapper>
  );
}

function VerifyEmailModal({
  open,
  email,
  onClose,
  onSuccess,
}: {
  open: boolean;
  email: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [otp, setOtp] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    if (!otpCountdown) return;
    const timer = window.setTimeout(() => setOtpCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [otpCountdown]);

  if (!open) return null;

  async function handleRequestOtp() {
    setError("");
    setInfo("");
    setLoading(true);
    try {
      await authApi.requestOtp({ email });
      setOtpRequested(true);
      setOtpCountdown(45);
      setInfo("OTP sent to your email.");
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to request OTP"));
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await authApi.verifyOtp({ email, otp });
      onSuccess();
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to verify OTP"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
      <div className="w-full max-w-[460px] rounded-3xl border border-white/10 bg-[#111318]/95 p-6 shadow-2xl">
        <h2 className="text-base font-semibold text-white mb-2">Verify Email</h2>
        <p className="text-xs text-white/60 mb-4">Click send OTP, then enter the code below to mark your email as verified in our system.</p>
        {error && <div className="mb-3 rounded-full text-red-400 text-xs px-3 py-1 bg-red-500/10">{error}</div>}
        {info && <div className="mb-3 rounded-full text-emerald-300 text-xs px-3 py-1 bg-emerald-500/10">{info}</div>}

        <div className="mb-4">
          <label className="block text-xs text-white/50 mb-1">Email address</label>
          <input disabled value={email} className="w-full rounded-xl border border-white/20 bg-white/5 py-2 px-3 text-sm text-white/50" />
        </div>

        <div className="mb-4">
          <button
            type="button"
            disabled={loading || otpCountdown > 0}
            onClick={handleRequestOtp}
            className="cursor-pointer rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-sm transition hover:bg-white/12 disabled:opacity-50 text-white"
          >
            {loading && !otpRequested ? "Sending..." : otpCountdown > 0 ? `Resend in ${otpCountdown}s` : "Send OTP"}
          </button>
        </div>

        {otpRequested && (
          <form onSubmit={handleVerify} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full rounded-full border border-white/20 bg-white/10 py-2 px-3 tracking-widest text-center text-white"
              maxLength={6}
              required
            />
            <button
              type="submit"
              disabled={loading || otp.length < 6}
              className="cursor-pointer rounded-xl bg-white text-black py-2 text-sm font-semibold transition hover:bg-gray-200 disabled:opacity-50 mt-2"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        )}

        <button onClick={onClose} className="cursor-pointer mt-4 w-full text-lg text-white/50 hover:text-white transition">Cancel</button>
      </div>
    </div>
  );
}

// ─── Account Skeleton ──────────────────────────────────────────────────────────
function AccountAdminSkeleton() {
  return (
    <div className="h-full overflow-y-auto no-scrollbar px-4 py-8 text-[var(--os-text)] sm:px-6 lg:px-10 pointer-events-none select-none">
      <div className="mx-auto max-w-3xl space-y-10">
        <header className="space-y-2">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-5 w-72" />
        </header>

        <section className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <div className="grid gap-5 md:grid-cols-2">
            {[1, 2].map((i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-[58px] w-full rounded-xl" />
              </div>
            ))}
            <div className="md:col-span-2 space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-[58px] w-full rounded-xl" />
              <Skeleton className="h-[44px] w-40 rounded-xl" />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-[180px] w-full rounded-3xl" />
        </section>

        <section className="space-y-4">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-[140px] w-full rounded-3xl" />
        </section>
      </div>
    </div>
  );
}

function toAvailabilityState(result: UsernameAvailabilityDto): AvailabilityState {
  if (result.available) {
    return {
      state: "available",
      message: "Username available.",
    };
  }

  return {
    state: "taken",
    message: "Username already taken. Please choose another.",
  };
}

function formatProviderLabel(provider: string, hasPassword: boolean) {
  switch (provider) {
    case "LOCAL":
      return hasPassword ? "Email OTP / Password" : "Email OTP";
    case "GOOGLE":
      return "Google";
    case "GITHUB":
      return "GitHub";
    default:
      return provider;
  }
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider opacity-60">
        {icon}
        {title}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className="text-sm font-medium uppercase tracking-wider opacity-70">{label}</label>
      {children}
    </div>
  );
}

function ReadOnlyRow({
  icon,
  value,
}: {
  icon: React.ReactNode;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/15 px-4 py-3 text-sm">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--os-border)] bg-[var(--os-bg)]/50">
        {icon}
      </div>
      <span>{value}</span>
    </div>
  );
}

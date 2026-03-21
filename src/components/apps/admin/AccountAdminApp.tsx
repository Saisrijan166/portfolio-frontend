"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AtSign,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  LoaderCircle,
  Save,
  ShieldCheck,
  UserRound,
  XCircle,
} from "lucide-react";
import { accountApi, getApiErrorMessage } from "@/lib/api";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import { getUsernameValidationMessage, normalizeUsernameInput } from "@/lib/username";
import { logoutAndRedirect } from "@/lib/session";
import type { AccountDto, UsernameAvailabilityDto } from "@/lib/portfolio.types";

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
  message: "Your public portfolio path updates with your username.",
};

export default function AccountAdminApp() {
  const authUser = useAuthStore((state) => state.user);
  const confirm = useConfirmationDialogStore((state) => state.confirm);

  const [account, setAccount] = useState<AccountDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingUsername, setSavingUsername] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [usernameInput, setUsernameInput] = useState("");
  const [availability, setAvailability] = useState<AvailabilityState>(initialAvailability);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    let active = true;

    async function loadAccount() {
      try {
        setLoading(true);
        const data = await accountApi.getAccount();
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

  const usernameChanged = !!account && normalizedUsername !== account.username;

  useEffect(() => {
    if (!account) {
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
    }, 400);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [account, normalizedUsername, usernameChanged, usernameInput]);

  async function handleUsernameSave() {
    if (!account || !usernameChanged) {
      return;
    }

    const validationMessage = getUsernameValidationMessage(usernameInput);
    if (validationMessage) {
      setAvailability({ state: "invalid", message: validationMessage });
      notify.error(validationMessage);
      return;
    }

    let latestAvailability: UsernameAvailabilityDto;
    try {
      latestAvailability = await accountApi.checkUsernameAvailability(normalizedUsername);
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to validate username"));
      return;
    }

    if (!latestAvailability.available) {
      setAvailability(toAvailabilityState(latestAvailability));
      notify.error("Username already taken. Please choose another.");
      return;
    }

    const confirmed = await confirm({
      title: "Confirm username change",
      message:
        "Changing your username will log you out. You must log in again using the new username. Continue?",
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
      setAccount(updated);
      notify.success("Username updated. Sign in again with the new username.");
      logoutAndRedirect();
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to update username"));
    } finally {
      setSavingUsername(false);
    }
  }

  async function handlePasswordSave() {
    if (!currentPassword || !newPassword || !confirmPassword) {
      notify.error("Complete all password fields before saving.");
      return;
    }

    if (newPassword.length < 8) {
      notify.error("New password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      notify.error("New password and confirmation do not match.");
      return;
    }

    try {
      setSavingPassword(true);
      await accountApi.changePassword({
        currentPassword,
        newPassword,
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      notify.success("Password updated successfully.");
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to update password"));
    } finally {
      setSavingPassword(false);
    }
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-sm italic text-[var(--os-text)]/50">
        Loading account center . . .
      </div>
    );
  }

  if (!account) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-red-400">
        Account details could not be loaded.
      </div>
    );
  }

  const portfolioUrl = `/portfolio/${account.username}`;

  return (
    <div className="h-full overflow-y-auto px-4 py-8 text-[var(--os-text)] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-3xl space-y-10">
        <header>
          <h1 className="text-xl font-semibold text-[var(--os-text)]/80">
            {ADMIN_HEADERS.ACCOUNT.title}
          </h1>
          <p className="text-sm text-[var(--os-text)]/65">
            {ADMIN_HEADERS.ACCOUNT.subtitle}
          </p>
        </header>

        <Section title="Identity" icon={<UserRound size={15} />}>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Email">
              <ReadOnlyRow icon={<AtSign size={16} />} value={account.email} />
            </Field>

            <Field label="Role">
              <ReadOnlyRow icon={<ShieldCheck size={16} />} value={account.role.replace(/^ROLE_/, "")} />
            </Field>

            <Field label="Username" className="md:col-span-2">
              <div className="space-y-3">
                <input
                  value={usernameInput}
                  onChange={(event) => setUsernameInput(event.target.value)}
                  className={`${inputCls} ${
                    availability.state === "taken" || availability.state === "invalid"
                      ? "border-red-500/70 ring-1 ring-red-500/40"
                      : ""
                  }`}
                  placeholder="your-username"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                />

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
                    {(availability.state === "idle") && (
                      <AtSign size={16} className="text-[var(--os-text)]/45" />
                    )}
                    <span
                      className={`${
                        availability.state === "taken" || availability.state === "invalid"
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
                    {`/portfolio/${normalizedUsername || account.username}`}
                  </span>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handleUsernameSave}
                  disabled={!usernameChanged || savingUsername || availability.state === "checking"}
                  className="flex cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 font-medium text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Save size={16} />
                  {savingUsername ? "Saving..." : "Save Username"}
                </motion.button>
              </div>
            </Field>
          </div>
        </Section>

        <Section title="Live Portfolio" icon={<ExternalLink size={15} />}>
          <div className="rounded-3xl border border-orange-500/25 bg-orange-500/8 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-400/90">
                  Public URL
                </div>
                <div className="mt-2 font-mono text-sm text-[var(--os-text)]/80">{portfolioUrl}</div>
              </div>

              <button
                type="button"
                onClick={() => window.open(portfolioUrl, "_blank", "noopener,noreferrer")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-orange-400"
              >
                <ExternalLink size={15} />
                Open Live Portfolio
              </button>
            </div>
          </div>
        </Section>

        <Section title="Password Reset" icon={<KeyRound size={15} />}>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Current Password">
              <input
                type="password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                className={inputCls}
                placeholder="Current password"
              />
            </Field>

            <Field label="New Password">
              <input
                type="password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                className={inputCls}
                placeholder="New password"
              />
            </Field>

            <Field label="Confirm New Password" className="md:col-span-2">
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className={inputCls}
                placeholder="Confirm new password"
              />
            </Field>
          </div>

          <div className="rounded-2xl border border-[var(--os-border)]/70 bg-[var(--os-hover)]/12 px-4 py-3 text-sm text-[var(--os-text)]/65">
            Password updates keep your account data intact. After a username change, you will sign in again with the new username.
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handlePasswordSave}
            disabled={savingPassword}
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--os-text)] px-5 py-2.5 font-medium text-[var(--os-bg)] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <KeyRound size={16} />
            {savingPassword ? "Updating..." : "Update Password"}
          </motion.button>
        </Section>

        <div className="rounded-2xl border border-[var(--os-border)]/60 bg-[var(--os-hover)]/10 px-4 py-3 text-sm text-[var(--os-text)]/60">
          Signed in as <span className="font-medium text-[var(--os-text)]">{authUser?.username ?? account.username}</span>.
        </div>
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

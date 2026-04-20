"use client";

import React, { memo, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, Save, Sparkles } from "lucide-react";
import { adminWidgetApi, getApiErrorMessage } from "@/lib/api";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";
import { usePortfolio } from "@/context/PortfolioContext";
import type { DesktopWidgetsDto } from "@/lib/portfolio.types";
import { useWidgetAdminStore, type WidgetAdminTab } from "@/store/useWidgetAdminStore";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  BOTTOM_LEFT_PRIMARY_OPTIONS,
  BOTTOM_LEFT_SECONDARY_OPTIONS,
  TOP_RIGHT_OPTIONS,
} from "@/components/desktop/widgets/widgetConfig";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";

function uniq(values: string[]): string[] {
  return Array.from(new Set(values.map((value) => value.trim()).filter(Boolean)));
}

function OptionSection({
  title,
  description,
  values,
  onChange,
  options,
}: {
  title: string;
  description: string;
  values: string[];
  onChange: (next: string[]) => void;
  options: string[];
}) {
  const [draft, setDraft] = useState("");
  const selected = useMemo(() => new Set(values), [values]);

  return (
    <section className="space-y-4 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-5">
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--os-text)]/82">{title}</h3>
        <p className="mt-1 text-xs text-[var(--os-text)]/58">{description}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = selected.has(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() =>
                onChange(active ? values.filter((value) => value !== option) : uniq([...values, option]))
              }
              className={`rounded-full border px-3 py-1 text-[15px] font-medium transition ${active
                ? "border-orange-500/80 bg-orange-500 text-black"
                : "border-[var(--os-border)] bg-[var(--os-bg)]/55 text-[var(--os-text)]/75 hover:bg-[var(--os-hover)]/55"
                }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={60}
          placeholder="Add custom text"
          className="w-full rounded-xl border border-[var(--os-border)] bg-[var(--os-bg)]/55 px-3 py-2 text-sm outline-none focus:border-orange-500"
        />
        <button
          type="button"
          data-tooltip="ADMIN_WIDGETS_ADD_CUSTOM"
          onClick={() => {
            const next = draft.trim();
            if (!next) return;
            onChange(uniq([...values, next]));
            setDraft("");
          }}
          className="rounded-xl border border-[var(--os-border)] px-4 py-2 text-sm transition hover:bg-[var(--os-hover)]/55"
        >
          Add
        </button>
      </div>

      <AdminCharacterCount value={draft} max={60} className="-mt-3 mr-17" />

      {values.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {values.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => onChange(values.filter((item) => item !== value))}
              className="rounded-full border border-[var(--os-border)] bg-[var(--os-bg)]/65 px-3 py-1 text-[13px] text-[var(--os-text)]/82"
            >
              {value}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 text-xs text-[var(--os-text)]/50">
        Note: Click on the button to remove it
      </div>

    </section>
  );
}

const WidgetsAdminApp = memo(function WidgetsAdminApp() {
  const { patchWidgets, refresh } = usePortfolio();
  const activeTab = useWidgetAdminStore((state) => state.activeTab);
  const setActiveTab = useWidgetAdminStore((state) => state.setActiveTab);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [widgets, setWidgets] = useState<DesktopWidgetsDto>({
    bottomLeftPrimary: [],
    bottomLeftSecondary: [],
    topRight: [],
  });
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) {
      return;
    }
    fetchedRef.current = true;

    async function loadWidgets() {
      try {
        setLoading(true);
        const data = await adminWidgetApi.getWidgets();
        setWidgets(
          data ?? {
            bottomLeftPrimary: [],
            bottomLeftSecondary: [],
            topRight: [],
          }
        );
      } catch (error: unknown) {
        notify.error(getApiErrorMessage(error, "Failed to load desktop widgets"));
      } finally {
        setLoading(false);
      }
    }

    void loadWidgets();
  }, []);

  async function handleSave() {
    try {
      setSaving(true);
      const payload = {
        bottomLeftPrimary: uniq(widgets.bottomLeftPrimary),
        bottomLeftSecondary: uniq(widgets.bottomLeftSecondary),
        topRight: uniq(widgets.topRight),
      };
      const saved = await adminWidgetApi.updateWidgets(payload);
      setWidgets(saved);
      patchWidgets(saved);
      await refresh();
      notify.success("Desktop widgets updated");
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to save desktop widgets"));
    } finally {
      setSaving(false);
    }
  }

  const tabs: Array<{ id: WidgetAdminTab; label: string; icon: React.ReactNode }> = [
    { id: "top-right", label: "Status Widget", icon: <Sparkles size={14} /> },
    { id: "bottom-left", label: "Rotating Widget", icon: <LayoutGrid size={14} /> },
  ];

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<WidgetsAdminSkeleton />}>
      <div className="h-full overflow-y-auto no-scrollbar px-6 py-8 text-[var(--os-text)] lg:px-10">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <header>
              <h1 className="text-xl font-semibold text-[var(--os-text)]/80">{ADMIN_HEADERS.WIDGETS.title}</h1>
              <p className="text-sm text-[var(--os-text)]/65">{ADMIN_HEADERS.WIDGETS.subtitle}</p>
            </header>

            <motion.button
              whileTap={{ scale: 0.98 }}
              data-tooltip="ADMIN_WIDGETS_SAVE"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--os-text)] px-5 py-2.5 font-medium text-[var(--os-bg)] transition hover:opacity-85 disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Widgets"}
            </motion.button>
          </div>

          <div className="flex gap-3 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-tooltip={tab.id === "top-right" ? "ADMIN_WIDGETS_TAB_STATUS" : "ADMIN_WIDGETS_TAB_ROTATING"}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${isActive
                    ? "bg-[var(--os-text)] text-[var(--os-bg)]"
                    : "text-[var(--os-text)]/68 hover:bg-[var(--os-hover)]/45"
                    }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>

          <section className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-5">
            {activeTab === "top-right" ? (
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                    Widget Name
                  </p>
                  <h2 className="text-lg font-semibold text-[var(--os-text)]/85">Status Widget</h2>
                </div>
                <p className="text-sm text-[var(--os-text)]/62">Position: Top Right</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                    Widget Name
                  </p>
                  <h2 className="text-lg font-semibold text-[var(--os-text)]/85">Rotating Widget</h2>
                </div>
                <p className="text-sm text-[var(--os-text)]/62">Position: Bottom Left</p>
              </div>
            )}
          </section>

          {activeTab === "top-right" ? (
            <OptionSection
              title="Status Entries"
              description="Add the status words or phrases that appear in the top-right desktop widget."
              values={widgets.topRight}
              options={TOP_RIGHT_OPTIONS}
              onChange={(next) => setWidgets((current) => ({ ...current, topRight: next }))}
            />
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              <OptionSection
                title="What I Care About"
                description="Add topics, values, or areas that matter most to you."
                values={widgets.bottomLeftPrimary}
                options={BOTTOM_LEFT_PRIMARY_OPTIONS}
                onChange={(next) => setWidgets((current) => ({ ...current, bottomLeftPrimary: next }))}
              />
              <OptionSection
                title="How I Think"
                description="Add ideas, beliefs, or ways you approach problems and decisions."
                values={widgets.bottomLeftSecondary}
                options={BOTTOM_LEFT_SECONDARY_OPTIONS}
                onChange={(next) => setWidgets((current) => ({ ...current, bottomLeftSecondary: next }))}
              />
            </div>
          )}
        </div>
      </div>
    </SkeletonWrapper>
  );
});

export default WidgetsAdminApp;

// ─── Widgets Skeleton ──────────────────────────────────────────────────────────
function WidgetsAdminSkeleton() {
  return (
    <div className="h-full overflow-y-auto no-scrollbar px-6 py-8 text-[var(--os-text)] lg:px-10 pointer-events-none select-none">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <header className="space-y-2">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-5 w-64" />
          </header>
          <Skeleton className="h-[44px] w-36 rounded-xl" />
        </div>

        <div className="flex gap-3 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-2">
          <Skeleton className="h-9 w-32 rounded-xl" />
          <Skeleton className="h-9 w-36 rounded-xl" />
        </div>

        <section className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-5 space-y-3">
          <div>
            <Skeleton className="h-3 w-28 mb-2" />
            <Skeleton className="h-6 w-40" />
          </div>
          <Skeleton className="h-5 w-48" />
        </section>

        <section className="space-y-4 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-5">
          <div>
            <Skeleton className="h-4 w-32 mb-1" />
            <Skeleton className="h-3 w-64" />
          </div>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-6 w-24 rounded-full" />
            ))}
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-[38px] w-full rounded-xl" />
            <Skeleton className="h-[38px] w-16 rounded-xl" />
          </div>
        </section>
      </div>
    </div>
  );
}

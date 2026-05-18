"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, PencilLine, RefreshCcw, TimerReset, X } from "lucide-react";

const traditionalItems = [
    "Code changes for every update",
    "Rebuild and redeploy each time",
    "Outdated within weeks",
    "Technical skills required",
    "Time-consuming maintenance",
    "Forget to update and it goes stale"
];

const portfolioOsItems = [
    "Edit instantly from admin dashboard",
    "Changes live immediately",
    "Always current, always fresh",
    "Zero coding required",
    "Update in minutes, not hours",
    "Keep it updated like your resume"
];

const messagingCards = [
    {
        icon: "📝",
        title: "Edit Like a Document, Not Code",
        description: "Just finished a new project, added a skill, or changed jobs? Update your portfolio in minutes from the admin panel without opening a code editor."
    },
    {
        icon: "⚡",
        title: "Instant Updates, Zero Deployment",
        description: "No git commits, no build queues, no waiting. Click save and your public portfolio reflects the latest version of your work right away."
    },
    {
        icon: "🔄",
        title: "Stay Current Effortlessly",
        description: "Treat your portfolio like your resume. Add projects as you complete them, refresh your stack as you learn, and keep momentum visible every week."
    },
    {
        icon: "🎯",
        title: "Built for the Long Term",
        description: "Portfolio OS is meant to stay useful for years. It grows with your career instead of becoming another site you built once and abandoned."
    },
    {
        icon: "💼",
        title: "Professional, Always",
        description: "Recruiters and clients see your latest work, current role, and newest skills instead of a portfolio that quietly fell behind months ago."
    }
];

const traditionalFlow = [
    "Update portfolio",
    "Edit code",
    "Rebuild",
    "Redeploy",
    "Takes Mins to Hours"
];

const modernFlow = [
    "Update portfolio",
    "Edit form / Upload Latest Resume to Built-in AI (Auto Update Portfolio)",
    "Save",
    "Live",
    "Takes Secs to Mins"
];

export default function NotTypicalSection() {
    return (
        <section id="features" className="relative overflow-hidden border-b border-[var(--os-border)] bg-[linear-gradient(180deg,rgba(251,146,60,0.08),rgba(251,146,60,0.02))] px-4 pb-16 md:pb-20 pt-4 md:pt-10">
            <div className="absolute inset-0 -z-10">
                <div className="absolute left-[10%] top-16 h-52 w-52 rounded-full bg-orange-500/10 blur-3xl" />
                <div className="absolute right-[8%] top-24 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />
            </div>

            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-4xl text-center"
                >
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4 text-2xl font-bold sm:text-4xl uppercase"
                    >
                        Features
                    </motion.h2>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
                        Not Your Typical Portfolio Builder
                    </p>
                    <h2 className="mt-4 text-xl font-extrabold tracking-tight sm:text-2xl uppercase">
                        Your Portfolio Should Evolve With You, Not Gather Dust
                    </h2>
                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[var(--os-text)]/70 sm:text-xl">
                        Unlike static portfolio websites that become outdated the day after you deploy them, Portfolio OS is designed to stay current.
                        Update your projects, skills, and experience anytime, just like you update your resume.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.04 }}
                    className="mx-auto mt-8 max-w-6xl rounded-3xl border border-[var(--os-border)] bg-[var(--os-bg)]/90 px-6 py-6 shadow-lg"
                >
                    <p className="text-center text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">
                        How Dashboard Editing Becomes Your Live Portfolio
                    </p>
                    <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                        <div className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 p-5">
                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--os-text)]/45">Private editing space</p>
                            <h3 className="mt-2 text-lg font-bold">Admin Dashboard</h3>
                            <div className="mt-3 inline-flex rounded-full border border-[var(--os-border)] bg-[var(--os-bg)] px-3 py-1 text-xs font-medium text-[var(--os-text)]/60">
                                portfoliooss.vercel.app/dashboard
                            </div>
                            <p className="mt-3 text-sm leading-6 text-[var(--os-text)]/68">
                                Add a project, update a skill, change your role, or refresh your summary.
                            </p>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-2 text-center">
                            <div className="rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white">Click Save</div>
                            <p className="text-xs uppercase tracking-[0.24em] text-[var(--os-text)]/40">Updates instantly</p>
                        </div>
                        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-500">Live public view</p>
                            <h3 className="mt-2 text-lg font-bold">Public Portfolio</h3>
                            <div className="mt-3 inline-flex rounded-full border border-emerald-500/20 bg-[var(--os-bg)] px-3 py-1 text-xs font-medium text-[var(--os-text)]/60">
                                portfoliooss.vercel.app/username
                            </div>
                            <p className="mt-3 text-sm leading-6 text-[var(--os-text)]/68">
                                Recruiters and clients immediately see the updated version of your work, skills, and experience.
                            </p>
                        </div>
                    </div>
                    <p className="mt-5 text-center text-sm leading-7 text-[var(--os-text)]/70 md:text-base">
                        Simple idea: edit in the dashboard, save once, and your public portfolio is updated automatically.
                    </p>
                </motion.div>

                <div className="mt-14 grid gap-6 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="rounded-3xl border border-rose-500/20 bg-rose-500/5 p-6 shadow-[0_24px_70px_rgba(244,63,94,0.10)]"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-2xl bg-rose-500/10 p-3 text-rose-500">
                                <X className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-500">Traditional Portfolio Builders</p>
                                <p className="mt-1 text-sm text-[var(--os-text)]/55">Build once, update later, then keep postponing it.</p>
                            </div>
                        </div>

                        <ul className="space-y-4">
                            {traditionalItems.map((item) => (
                                <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/5 bg-black/5 px-4 py-3 text-[var(--os-text)]/75">
                                    <X className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: 0.08 }}
                        className="rounded-3xl border border-emerald-500/30 bg-emerald-500/8 p-6 shadow-[0_24px_70px_rgba(16,185,129,0.14)]"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-500">
                                <Check className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-500">This Portfolio OS</p>
                                <p className="mt-1 text-sm text-[var(--os-text)]/55">A living portfolio you can keep fresh without touching code.</p>
                            </div>
                        </div>

                        <ul className="space-y-4">
                            {portfolioOsItems.map((item) => (
                                <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/5 bg-black/5 px-4 py-3 text-[var(--os-text)]/80">
                                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-bg)]/90 p-6 shadow-xl"
                    >
                        <div className="flex items-center justify-between gap-3 border-b border-[var(--os-border)] pb-4">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--os-text)]/45">Static workflow</p>
                                <h3 className="mt-1 text-2xl font-bold">Code editor path</h3>
                            </div>
                            <TimerReset className="h-8 w-8 text-rose-500" aria-hidden="true" />
                        </div>

                        <div className="mt-6 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/50 p-4">
                            <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--os-text)]/45">
                                <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                                <div className="h-3 w-3 rounded-full bg-amber-400/80" />
                                <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                                <span className="ml-2">Edit Code + Deploy</span>
                            </div>
                            <div className="space-y-3">
                                {traditionalFlow.map((step, index) => (
                                    <div key={step} className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-sm font-bold text-rose-500">
                                            {index + 1}
                                        </div>
                                        <div className="flex-1 rounded-xl border border-rose-500/15 bg-rose-500/5 px-4 py-3 text-sm font-medium text-[var(--os-text)]/80">
                                            {step}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: 0.08 }}
                        className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-bg)]/90 p-6 shadow-xl"
                    >
                        <div className="flex items-center justify-between gap-3 border-b border-[var(--os-border)] pb-4">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--os-text)]/45">Living workflow</p>
                                <h3 className="mt-1 text-2xl font-bold">Admin dashboard path</h3>
                            </div>
                            <PencilLine className="h-8 w-8 text-emerald-500" aria-hidden="true" />
                        </div>

                        <div className="mt-6 rounded-2xl border border-[var(--os-border)] bg-[linear-gradient(180deg,rgba(16,185,129,0.08),rgba(16,185,129,0.02))] p-4">
                            <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--os-text)]/45">
                                <RefreshCcw className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                                <span>Edit Dashboard + Instant Published Portfolio</span>
                            </div>
                            <p className="mb-4 text-sm leading-6 text-[var(--os-text)]/65">
                                Edit content in your private admin dashboard, click save, and that same content appears on your public portfolio immediately.
                            </p>
                            <div className="space-y-3">
                                {modernFlow.map((step, index) => (
                                    <div key={step} className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-sm font-bold text-emerald-500">
                                            {index + 1}
                                        </div>
                                        <div className="flex-1 rounded-xl border border-emerald-500/15 bg-emerald-500/5 px-4 py-3 text-sm font-medium text-[var(--os-text)]/80">
                                            {step}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                    {messagingCards.map((card, index) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.06 }}
                            className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-bg)]/90 p-5 shadow-lg backdrop-blur"
                        >
                            <div className="text-2xl">{card.icon}</div>
                            <h3 className="mt-4 text-lg font-bold">{card.title}</h3>
                            <p className="mt-3 text-sm leading-6 text-[var(--os-text)]/65">{card.description}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl border border-orange-500/20 bg-[var(--os-bg)]/90 px-6 py-6 text-center shadow-xl md:flex-row md:text-left"
                >
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Start Building Your Living Portfolio</p>
                        <p className="mt-2 max-w-2xl text-[var(--os-text)]/70">
                            You control your narrative. Keep your portfolio current the same way you keep your resume current, without code changes or deployment chores.
                        </p>
                    </div>
                    <Link
                        href="/login"
                        className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-orange-600 px-8 text-base font-semibold text-white transition-all hover:bg-orange-700 hover:shadow-lg active:scale-95"
                    >
                        Get Started Free
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

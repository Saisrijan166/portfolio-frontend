"use client";

import { motion } from "framer-motion";
import { CalendarClock, CheckCircle2, Clock3, Sparkles, TrendingUp } from "lucide-react";

const rhythmPoints = [
    "Weekly: add the project you just finished while the details are still fresh",
    "Monthly: refresh your skills, tools, and recent wins in a few minutes",
    "Quarterly: polish your summary and featured work before interviews or outreach",
    "Anytime: update your role, certifications, or current focus the day it changes"
];

const outcomes = [
    {
        icon: Sparkles,
        title: "Fresh first impression",
        description: "Visitors see recent work, current skills, and an active career story instead of a portfolio frozen in the past."
    },
    {
        icon: CalendarClock,
        title: "Low-effort maintenance",
        description: "Small updates become part of your routine because they take minutes and do not interrupt your day with technical steps."
    },
    {
        icon: TrendingUp,
        title: "Stronger career momentum",
        description: "Your portfolio keeps up with your growth, so opportunities reflect who you are now, not who you were months ago."
    }
];

export default function LongTermValueSection() {
    return (
        <section id="stay-current" className="bg-[linear-gradient(180deg,transparent,rgba(15,23,42,0.03),transparent)] px-4 mt-10 md:mt-20">
            <div className="mx-auto max-w-7xl">
                <div className="mb-20 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4 text-3xl font-bold uppercase sm:text-4xl"
                    >
                        Stay Current
                    </motion.h2>
                    <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[var(--os-text)]/70">
                        This Portfolio OS is built for what happens after launch. Keep your portfolio fresh with small updates over time instead of waiting for a full rebuild moment.
                    </p>
                    <div className="mx-auto h-1.5 w-20 rounded-full bg-orange-500" />
                </div>

                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-[2rem] border border-[var(--os-border)] bg-[var(--os-bg)] p-8 shadow-xl md:p-10"
                >
                    <h3 className="text-3xl font-extrabold tracking-tight sm:text-2xl">
                        Keep your portfolio current without turning updates into a project
                    </h3>
                    <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--os-text)]/70">
                        This section is about what happens after launch. Portfolio OS is built so regular maintenance feels light, fast, and realistic enough to keep doing over time.
                    </p>

                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                        {rhythmPoints.map((item) => (
                            <div key={item} className="flex items-start gap-3 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/30 p-4">
                                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
                                <p className="text-sm leading-6 text-[var(--os-text)]/75">{item}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 rounded-3xl border border-orange-500/20 bg-[linear-gradient(135deg,rgba(251,146,60,0.10),rgba(251,191,36,0.04))] p-6">
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">Why this matters</p>
                        <div className="mt-5 grid gap-4 md:grid-cols-3">
                            {outcomes.map((outcome) => (
                                <div key={outcome.title} className="rounded-2xl border border-[var(--os-border)] bg-white/5 p-5">
                                    <div className="flex items-center gap-3">
                                        <outcome.icon className="h-5 w-5 text-orange-500" aria-hidden="true" />
                                        <h3 className="font-bold">{outcome.title}</h3>
                                    </div>
                                    <p className="mt-3 text-sm leading-6 text-[var(--os-text)]/65">
                                        {outcome.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.08 }}
                    className="rounded-[2rem] border border-[var(--os-border)] bg-[var(--os-hover)]/20 p-8 shadow-xl md:p-10"
                >
                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl bg-orange-500/10 p-3 pt-4 text-orange-500">
                            <Clock3 className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">Maintenance Rhythm</p>
                            <h3 className="mt-1 text-xl font-bold">What staying current actually looks like</h3>
                        </div>
                    </div>

                    <div className="mt-8 space-y-4">
                        {[
                            "Add new projects as soon as you ship them, while the impact is easy to describe.",
                            "Refresh your skills whenever your stack changes, not when you remember months later.",
                            "Update your current role right away so recruiters never see outdated experience.",
                            "Keep certifications, highlights, and featured work aligned with what you want next."
                        ].map((scenario, index) => (
                            <div
                                key={scenario}
                                className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)] p-5"
                            >
                                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--os-text)]/40">
                                    Update moment {index + 1}
                                </p>
                                <p className="mt-3 text-sm leading-6 text-[var(--os-text)]/75">{scenario}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)] p-5">
                        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--os-text)]/45">
                            Update Frequency
                        </p>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl border border-rose-500/15 bg-rose-500/5 p-4">
                                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-500">Traditional</p>
                                <p className="mt-2 text-sm text-[var(--os-text)]/70">Updates pile up until the portfolio feels like a chore, so it gets touched every few months at best.</p>
                            </div>
                            <div className="rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-4">
                                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-500">Portfolio OS</p>
                                <p className="mt-2 text-sm text-[var(--os-text)]/70">Small updates happen whenever something changes, so your portfolio reflects this week instead of last year.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
                </div>
            </div>
        </section>
    );
}

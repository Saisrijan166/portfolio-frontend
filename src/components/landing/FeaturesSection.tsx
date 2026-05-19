"use client";

import React from "react";
import { motion } from "framer-motion";

const aiBlocks = [
    {
        label: "Resume AI",
        title: "Turn your RESUME into a PORTFOLIO in one click",
        description: "Upload your PDF or DOCX resume and Portfoliooss extracts the important details into structured portfolio sections automatically.",
        useCase: "Best for getting your first version live fast without filling every field manually. No need to fill each field manually. Just update latest resume and upload it to Dashboard. Done."
    },
    {
        label: "Summarize AI",
        title: "Write better summaries without staring at a blank box",
        description: "Generate professional, impact-driven summaries for each portfolio sections like profile, experience, projects, achievements etc.",
        useCase: "Best for turning raw points into cleaner portfolio copy that sounds polished and clear."
    }
];

const useCases = [
    "New user with an existing resume: upload once and get a usable portfolio structure in seconds.",
    "Busy professional updating later: paste fresh details and let AI help rewrite them into stronger summaries.",
    "Job search sprint: refresh your portfolio copy quickly before sharing it with recruiters or clients.",
    "Ongoing maintenance: use AI as a helper whenever you add projects, roles, skills, or achievements."
];

export default function FeaturesSection() {
    return (
        <section id="ai-features" className="bg-[var(--os-bg)] px-4  mt-10 md:mt-20">
            <div className="mx-auto max-w-7xl">
                <div className="mb-14 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4 text-2xl font-bold sm:text-4xl uppercase"
                    >
                        AI Features Built For <span className="text-orange-500">Your Speed</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mx-auto max-w-3xl text-lg text-[var(--os-text)]/70"
                    >
                        The AI tools in Portfoliooss are here to save time and reduce friction. They help you set up faster, write better, and keep your portfolio updated with less manual effort.
                    </motion.p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {aiBlocks.map((block, index) => (
                        <motion.div
                            key={block.label}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-bg)] p-7 shadow-xl"
                        >
                            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">{block.label}</p>
                            <h3 className="mt-4 text-2xl font-bold">{block.title}</h3>
                            <p className="mt-4 text-sm leading-7 text-[var(--os-text)]/70 md:text-base">
                                {block.description}
                            </p>
                            <div className="mt-5 rounded-2xl border border-orange-500/15 bg-orange-500/5 p-4">
                                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">How it helps</p>
                                <p className="mt-2 text-sm leading-6 text-[var(--os-text)]/72">
                                    {block.useCase}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 }}
                    className="mt-8 rounded-3xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 p-6 md:p-8"
                >
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">Simple use cases</p>
                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                        {useCases.map((item) => (
                            <div key={item} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)] p-4">
                                <p className="text-sm leading-6 text-[var(--os-text)]/72">{item}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

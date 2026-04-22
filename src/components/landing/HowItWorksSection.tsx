"use client";

import React from "react";
import { motion } from "framer-motion";
import { UserPlus, LayoutDashboard, Pencil, Share2 } from "lucide-react";

const steps = [
    {
        icon: UserPlus,
        title: "Step 1: Set Up Once",
        description: "Sign up, open your admin dashboard, and either fill in guided fields or use Resume AI to turn your PDF or DOCX resume into a structured portfolio in one click."
    },
    {
        icon: LayoutDashboard,
        title: "Step 2: Update Anytime",
        description: "Add projects, skills, certifications, and experience as your career evolves. Summarize AI can also generate professional, impact-driven section summaries for you."
    },
    {
        icon: Share2,
        title: "Step 3: Go Live Instantly",
        description: "Everything you edit in the admin dashboard is connected directly to your public portfolio. Hit save and the live site updates immediately with no rebuild, deploy, or waiting."
    },
    {
        icon: Pencil,
        title: "Step 4: Stay Current",
        description: "Share your unique URL and keep it fresh for years. Treat your portfolio like your resume, something you refine as you grow."
    },
];

export default function HowItWorksSection() {
    return (
        <section id="how-it-works" className="bg-[var(--os-hover)]/10 px-4 py-6 mt-5 md:mt-14">
            <div className="mx-auto max-w-7xl">
                <div className="mb-20 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4 text-3xl font-bold sm:text-4xl uppercase"
                    >
                        How It Works
                    </motion.h2>
                    <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[var(--os-text)]/70">
                        Portfolio OS is designed for ongoing updates, not one-time launches. Set it up once, then keep your story current whenever your career moves forward.
                    </p>
                    <div className="mx-auto h-1.5 w-20 rounded-full bg-orange-500" />
                </div>

                <div className="mx-auto mb-12 max-w-5xl rounded-3xl border border-[var(--os-border)] bg-[var(--os-bg)] px-6 py-5 shadow-lg">
                    <p className="text-center text-sm leading-7 text-[var(--os-text)]/72 md:text-base">
                        Think of it like this: the <span className="font-semibold text-orange-500">admin dashboard</span> is your private editing space, and the
                        <span className="font-semibold text-orange-500"> public portfolio</span> is what recruiters and clients see. When you update content in the dashboard and click save, the public portfolio reflects that update automatically.
                    </p>
                </div>

                <div className="relative">
                    <div className="absolute left-1/2 top-0 hidden h-full w-px bg-[var(--os-border)] lg:block" />

                    <div className="grid gap-12 lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative flex flex-col items-center text-center"
                            >
                                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--os-bg)] shadow-lg border border-[var(--os-border)] z-10 transition-transform group-hover:rotate-6">
                                    <step.icon className="h-10 w-10 text-orange-500" />
                                </div>
                                <h3 className="mb-3 text-xl font-bold">{step.title}</h3>
                                <p className="text-[var(--os-text)]/60">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Layout,
    Cpu,
    Sparkles,
    Palette,
    Globe,
    Mail
} from "lucide-react";

const features = [
    {
        icon: Layout,
        title: "Interactive Desktop UI",
        description: "Transform your portfolio into a fully functional desktop operating system with windows, widgets, and a taskbar.",
        color: "text-blue-500"
    },
    {
        icon: Cpu,
        title: "Powerful Admin Dashboard",
        description: "Complete CMS to manage your projects, skills, experience, and certifications without touching code.",
        color: "text-purple-500"
    },
    {
        icon: Sparkles,
        title: "AI-Powered Features",
        description: "Built-in AI chat assistant, resume auto-fill, and real-time field suggestions to help you stand out.",
        color: "text-amber-500"
    },
    {
        icon: Palette,
        title: "Total Customization",
        description: "Personalize your space with custom themes, wallpapers, and widgets that reflect your brand.",
        color: "text-emerald-500"
    },
    {
        icon: Globe,
        title: "Public Shareable URLs",
        description: "Get a clean, professional link like portfoliooss.vercel.app/johndoe to share with recruiters.",
        color: "text-rose-500"
    },
    {
        icon: Mail,
        title: "Weekly Engagement",
        description: "Stay top-of-mind with automated weekly engagement emails sent to your portfolio subscribers.",
        color: "text-indigo-500"
    }
];

export default function FeaturesSection() {
    return (
        <section id="features" className="bg-[var(--os-bg)] px-4 py-16 md:pt-10 md:pb-20">
            <div className="mx-auto max-w-7xl">
                <div className="mb-20 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4 text-3xl font-bold sm:text-5xl"
                    >
                        Everything You Need to <span className="text-orange-500">Impress</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mx-auto max-w-2xl text-lg text-[var(--os-text)]/70"
                    >
                        Portfolio OS is the ultimate AI portfolio builder. It's a comprehensive platform for building a professional presence that sticks with recruiters and hiring managers.
                    </motion.p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)] p-8 transition-all hover:border-orange-500/50 hover:shadow-xl"
                        >
                            <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--os-hover)] ${feature.color}`}>
                                <feature.icon className="h-7 w-7" aria-hidden="true" />
                            </div>
                            <h3 className="mb-3 text-xl font-bold">{feature.title}</h3>
                            <p className="text-[var(--os-text)]/60 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

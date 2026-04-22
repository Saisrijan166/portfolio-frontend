"use client";

import React from "react";
import { motion } from "framer-motion";
import { UserPlus, LayoutDashboard, Palette, Share2 } from "lucide-react";

const steps = [
    {
        icon: UserPlus,
        title: "Step 1: Sign Up",
        description: "Create your free account in seconds and get immediate access to your Portfolio dashboard."
    },
    {
        icon: LayoutDashboard,
        title: "Step 2: Add Content",
        description: "Use our intuitive dashboard to add your work history, projects, skills, and more."
    },
    {
        icon: Palette,
        title: "Step 3: Customize",
        description: "Pick a theme, set a wallpaper, and arrange widgets to make the Portfolio uniquely yours, customize it the way you want."
    },
    {
        icon: Share2,
        title: "Step 4: Go Public",
        description: "Share your unique Portfolio URL with the world and start making lasting impressions."
    }
];

export default function HowItWorksSection() {
    return (
        <section className="bg-[var(--os-hover)]/10 px-4 py-24 md:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="mb-20 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4 text-3xl font-bold sm:text-4xl"
                    >
                        How It Works
                    </motion.h2>
                    <div className="mx-auto h-1.5 w-20 rounded-full bg-orange-500" />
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

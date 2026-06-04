"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layout, Palette, Code2, Monitor, Layers, Zap } from "lucide-react";

export default function TemplatesSection() {
    const templateFeatures = [
        {
            icon: Monitor,
            title: "Linux OS Style Experience",
            description: "Stand out with our flagship OS-style interface. A highly interactive, desktop-like experience that makes exploring your portfolio engaging and memorable."
        },
        {
            icon: Layout,
            title: "Multiple Layout Options",
            description: "Choose from a variety of distinct visual styles to match your personal brand, from minimalist designs to bold, creative layouts."
        },
        {
            icon: Zap,
            title: "Instant Theme Switching",
            description: "Switch between different templates with a single click. Your data remains perfectly intact while the entire look and feel transforms."
        },
        {
            icon: Layers,
            title: "Smart Data Mapping",
            description: "Our portfolio builder intelligently maps your projects, skills, and experience into any template structure automatically."
        },
        {
            icon: Palette,
            title: "Customizable Themes",
            description: "Built-in support for dark mode, light mode, and dynamic color palettes that automatically adjust to your chosen aesthetic."
        },
        {
            icon: Code2,
            title: "Developer Optimized",
            description: "All templates are built with modern web standards, ensuring perfect responsive behavior and high performance across all devices."
        }
    ];

    return (
        <section id="templates" className="relative py-14 px-4 bg-[var(--os-bg)] overflow-hidden border-b border-[var(--os-border)]">
            <div className="max-w-[1250px] mx-auto relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-[var(--os-text)] uppercase">
                        Versatile Portfolio <span className="text-orange-500">Templates</span>
                    </h2>
                    <p className="text-lg text-[var(--os-text)]/70">
                        Our dynamic portfolio builder separates your data from the design. Choose from multiple professional templates to showcase your work exactly how you want. No rebuilding required.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {templateFeatures.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="p-6 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 hover:bg-[var(--os-hover)]/30 transition-all duration-300 group"
                        >
                            <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon className="w-6 h-6 text-orange-500" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-[var(--os-text)]">
                                {feature.title}
                            </h3>
                            <p className="text-[var(--os-text)]/70 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

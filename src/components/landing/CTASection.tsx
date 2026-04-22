"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
    return (
        <section className="px-4 py-24 md:py-32">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-600 to-amber-600 p-8 text-center text-white shadow-2xl md:p-16"
            >
                <h2 className="text-3xl font-extrabold sm:text-5xl">
                    Ready to build your <span className="italic">extraordinary</span> portfolio?
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-lg text-white/80 md:text-xl">
                    Join hundreds of developers and designers who are already showcasing their work in a memory-making way.
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                        href="/login"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-lg font-bold text-orange-600 transition-all hover:scale-105 active:scale-95 shadow-xl"
                    >
                        Get Started Free
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                        href="/login"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-semibold text-white/90 hover:text-white transition-colors border-b-2 border-transparent hover:border-white/30"
                    >
                        Sign in to existing account
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}

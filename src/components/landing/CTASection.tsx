"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
    return (
        <section className="px-4 pb-12 pt-0 md:pb-20 md:pt-0">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-600 to-amber-600 p-8 text-center text-white shadow-2xl md:p-16"
            >
                <h2 className="text-2xl font-extrabold sm:text-4xl">
                    Don&apos;t let your portfolio become a time capsule
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-lg text-white/80 md:text-xl">
                    Build a portfolio today that you&apos;ll actually keep updated tomorrow. Start with Portfolio OS and get a living portfolio that grows with your career, no coding required.
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                        href="/login"
                        aria-label="Get started free and build your living portfolio"
                        className="group flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-lg font-bold text-orange-600 transition-all hover:scale-105 active:scale-95 shadow-xl"
                    >
                        Start Your Living Portfolio
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                    <Link
                        href="/login"
                        aria-label="Sign in to your existing account"
                        className="text-lg font-semibold text-white/90 hover:text-white transition-colors border-b-2 border-transparent hover:border-white/30"
                    >
                        Sign in to existing account
                    </Link>
                </div>

                <p className="mt-8 text-sm font-medium uppercase tracking-[0.25em] text-white/70">
                    Update it like your resume. Use it for years.
                </p>
            </motion.div>
        </section>
    );
}

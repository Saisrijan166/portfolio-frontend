"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 pt-20 text-center md:pt-26 md:pb-12 pb-8 border-b border-[var(--os-border)]">
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--os-hover)] opacity-20 blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-6xl"
            >
                <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
                    Living Portfolio Platform
                </p>
                <h1 className="mb-6 text-3xl font-extrabold tracking-tight lg:text-6xl uppercase">
                    Your Career Changes.
                    <span className="block my-2 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                        Your Portfolio Should Too.
                    </span>
                    Build once, update forever.
                </h1>
                <p className="mx-auto mb-8 max-w-3xl text-lg text-[var(--os-text)]/70 sm:text-2xl leading-relaxed">
                    The only portfolio builder designed to stay current.
                    <br />Update your projects, skills, experience, and other details anytime from an admin dashboard, just like updating your resume.
                    <br />No coding, no rebuilding, no hassle.
                </p>

                <div className="mb-10 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-[var(--os-text)]/60">
                    <span className="rounded-full border border-[var(--os-border)] bg-[var(--os-bg)]/80 px-4 py-2">📝 Edit anytime</span>
                    <span className="rounded-full border border-[var(--os-border)] bg-[var(--os-bg)]/80 px-4 py-2">⚡ Changes go live instantly</span>
                    <span className="rounded-full border border-[var(--os-border)] bg-[var(--os-bg)]/80 px-4 py-2">🔄 Always current like your resume</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                        href="/login"
                        aria-label="Start your living portfolio for free"
                        className="group relative flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-orange-600 px-8 py-3 text-lg font-semibold text-white transition-all hover:bg-orange-700 hover:shadow-lg active:scale-95"
                    >
                        Create Your Living Portfolio
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                    <Link
                        href="/home"
                        aria-label="View a live demo of the portfolio platform"
                        className="flex h-14 items-center justify-center gap-2 rounded-full border border-[var(--os-border)] bg-[var(--os-bg)] px-8 py-3 text-lg font-semibold transition-all hover:bg-[var(--os-hover)] active:scale-95"
                    >
                        <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                        View Live Demo
                    </Link>
                </div>

                <p className="mt-12 text-sm font-medium opacity-40 uppercase tracking-widest">
                    An engaging desktop-style portfolio you can actually keep updated
                </p>
            </motion.div>
        </section>
    );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 pt-20 pb-12 border-b border-[var(--os-border)] overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--os-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--os-border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10" />
                <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-orange-600 to-amber-600 opacity-10 blur-[150px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full max-w-[1250px] relative z-10"
            >
                {/* The Command Palette Wrapper */}
                <div className="bg-[var(--os-bg)]/90 backdrop-blur-xl border border-[var(--os-border)] rounded-2xl shadow-2xl overflow-hidden filter drop-shadow-[0_25px_25px_rgba(0,0,0,0.25)]">
                    
                    {/* Palette Header / Search Bar */}
                    <div className="flex items-center gap-3 px-6 py-4 border-b border-[var(--os-border)] bg-[var(--os-hover)]/30">
                        <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span className="text-sm font-semibold uppercase tracking-wider text-orange-500">
                            Living Portfolio Platform
                        </span>
                        <div className="ml-auto flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                    </div>

                    {/* Palette Body */}
                    <div className="grid grid-cols-1 lg:grid-cols-6 border-t border-[var(--os-border)]">
                        {/* Left Pane - Main Content (Col span 3) */}
                        <div className="p-8 lg:col-span-4 text-left flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--os-border)]">
                            <div>
                                <h1 className="text-3xl font-extrabold tracking-tight lg:text-5xl uppercase text-[var(--os-text)] mb-4">
                                    Your Career Changes.
                                    <span className="block my-1 lg:my-2 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                                        Your Portfolio Should Too.
                                    </span>
                                    Build once, update forever.
                                </h1>

                                <p className="text-lg text-[var(--os-text)]/70 mb-8 lg:mb-12 mt-4 lg:mt-8 leading-relaxed">
                                    The only free <strong className="text-orange-500">PORTFOLIO BUILDER</strong> that lets you create, manage, and keep your portfolio up to date without touching code.
                                    <br /><br />Update your projects, skills, experience, etc. anytime through a simple dashboard - just like updating your resume. 
                                    <br />Choose from multiple portfolio templates and switch between them whenever you want.
                                    <br /><br />No coding, no rebuilding, no hassle.
                                </p>
                            </div>

                            {/* Actions / Buttons */}
                            <div className="flex flex-wrap gap-3 pt-6 border-t border-[var(--os-border)]">
                                <Link
                                    href="/login"
                                    aria-label="Start your living portfolio for free"
                                    className="group relative flex h-11 items-center justify-center gap-2 overflow-hidden rounded-lg bg-orange-600 px-5 text-sm font-semibold text-white transition-all hover:bg-orange-700 active:scale-95"
                                >
                                    Create Your Portfolio
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/home"
                                    aria-label="View a live demo of the portfolio platform"
                                    className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--os-border)] bg-[var(--os-bg)] px-5 text-sm font-semibold transition-all hover:bg-[var(--os-hover)] active:scale-95 text-[var(--os-text)]"
                                >
                                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                                    View Live Demo
                                </Link>
                            </div>
                        </div>

                        {/* Right Pane - Features & Footer (Col span 2) */}
                        <div className="p-8 lg:col-span-2 flex flex-col justify-between bg-[var(--os-hover)]/10">
                            {/* Results / Features Section */}
                            <div className="space-y-3">
                                {[
                                    "Stop rebuilding your portfolio every time",
                                    "Edit your portfolio anytime from the dashboard",
                                    "Changes go live instantly in your portfolio",
                                    "Managing your portfolio is on us - just update and relax!"
                                ].map((text, index) => (
                                    <div 
                                        key={index}
                                        className="flex items-center justify-between p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-bg)]/80 backdrop-blur-sm hover:border-orange-500/30 hover:shadow-lg transition-all group cursor-pointer"
                                    >
                                        <span className="text-[var(--os-text)]/90 text-sm font-medium flex items-center gap-2">
                                            {text}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Footer text */}
                            <p className="text-xs font-medium opacity-40 uppercase tracking-widest text-[var(--os-text)] text-left pt-6 lg:pt-0">
                                A modern portfolio building and managing platform designed to stay current throughout your career.
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

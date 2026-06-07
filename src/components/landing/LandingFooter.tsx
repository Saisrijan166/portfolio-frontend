"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Mail, ExternalLink } from "lucide-react";

export default function LandingFooter() {
    return (
        <footer className="border-t border-[var(--os-border)] bg-[var(--os-bg)] px-4 py-8 md:py-12">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6">
                    <div className="col-span-1 lg:col-span-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="relative h-7 w-7 overflow-hidden rounded-md">
                                <Image
                                    src="/logos/logo_portfolioos.png"
                                    alt="Portfoliooss Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-xl font-bold tracking-wider">
                                PORTFOLIO<span className="text-orange-500">OS</span>S
                            </span>
                        </Link>
                        <p className="mt-4 max-w-xs text-[var(--os-text)]/60">
                            Helping professionals maintain a living portfolio that stays current with their career, without the complexity of coding.
                        </p>
                        <div className="mt-4 inline-flex items-center rounded-full border border-orange-500/20 bg-orange-500/8 px-4 py-2 text-sm font-medium text-orange-500">
                            <Mail size={16} className="mr-2" />
                            portfolioos.app@gmail.com
                        </div>
                    </div>

                    <div>
                        <h4 className="mb-4 font-bold uppercase tracking-widest text-sm opacity-50">Platform</h4>
                        <ul className="space-y-2 text-[var(--os-text)]/70">
                            <li><Link href="/home" aria-label="View live demo" className="hover:text-orange-500 transition-colors">Live Demo</Link></li>
                            <li>
                                <button
                                    onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                                    aria-label="Scroll to not your typical portfolio builder section"
                                    className="hover:text-orange-500 transition-colors"
                                >
                                    Features
                                </button>
                            </li>
                            <li><Link href="/login" aria-label="Sign in" className="hover:text-orange-500 transition-colors">Sign In</Link></li>
                            <li><Link href="/register" aria-label="Get started" className="hover:text-orange-500 transition-colors">Get Started</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="mb-4 font-bold uppercase tracking-widest text-sm opacity-50">Legal & Support</h4>
                        <ul className="space-y-2 text-[var(--os-text)]/70">
                            <li><Link href="/privacy-policy" className="hover:text-orange-500 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms-of-service" className="hover:text-orange-500 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-4 flex flex-col items-center justify-between pt-4 text-sm text-[var(--os-text)]/50 sm:flex-row">
                    <p>© 2026 Portfoliooss. All rights reserved.</p>
                    <div className="mt-4 flex flex-col items-center gap-4 sm:mt-0 sm:flex-row" aria-label="Credits">
                        <div className="flex items-center gap-1 text-[15px]">
                            <span>Crafted with</span>
                            <Heart size={14} fill="currentColor" className="text-rose-500" aria-label="love" />
                            <span>by</span>
                        </div>
                        {/* <div className="hidden h-4 w-px bg-[var(--os-border)] sm:block"></div> */}
                        <a 
                            href="https://portfoliooss.vercel.app/portfolio/srijansai166" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="group relative flex items-center rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-purple-500 p-[1px] transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                        >
                            <div className="flex h-full w-full items-center gap-2 rounded-full bg-[var(--os-bg)] px-4 py-1.5 transition-colors group-hover:bg-transparent">
                                <div className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500"></span>
                                </div>
                                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--os-text)] transition-colors group-hover:text-white">
                                    Saisrijan
                                </span>
                                <ExternalLink size={11} className="ml-0 text-[var(--os-text)]/70 transition-all group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";

export default function LandingFooter() {
    return (
        <footer className="border-t border-[var(--os-border)] bg-[var(--os-bg)] px-4 py-12 md:py-16">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="col-span-1 lg:col-span-2">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="relative h-7 w-7 overflow-hidden rounded-md">
                                <Image
                                    src="/logos/logo_portfolioos.png"
                                    alt="Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-xl font-bold tracking-tighter">
                                Portfolio<span className="text-orange-500">OS</span>
                            </span>
                        </Link>
                        <p className="mt-4 max-w-xs text-[var(--os-text)]/60">
                            Empowering professionals to build a stunning online presence without the complexity of coding.
                        </p>
                    </div>

                    <div>
                        <h4 className="mb-6 font-bold uppercase tracking-widest text-sm opacity-50">Platform</h4>
                        <ul className="space-y-4 text-[var(--os-text)]/70">
                            <li><Link href="/home" className="hover:text-orange-500 transition-colors">Live Demo</Link></li>
                            <li>
                                <button
                                    onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="hover:text-orange-500 transition-colors"
                                >
                                    Features
                                </button>
                            </li>
                            <li><Link href="/login" className="hover:text-orange-500 transition-colors">Sign In</Link></li>
                            <li><Link href="/register" className="hover:text-orange-500 transition-colors">Get Started</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="mb-6 font-bold uppercase tracking-widest text-sm opacity-50">Legal & Support</h4>
                        <ul className="space-y-4 text-[var(--os-text)]/70">
                            <li><Link href="/privacy-policy" className="hover:text-orange-500 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms-of-service" className="hover:text-orange-500 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 flex flex-col items-center justify-between border-t border-[var(--os-border)] pt-8 text-sm text-[var(--os-text)]/40 sm:flex-row">
                    <p>© 2026 Portfolio OS. All rights reserved.</p>
                    <div className="mt-4 flex items-center gap-1 sm:mt-0">
                        <span>Crafted with</span>
                        <Heart size={14} fill="currentColor" className="text-rose-500" />
                        <span>for the professional community</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

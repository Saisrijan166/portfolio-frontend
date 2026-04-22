"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (sectionId: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        const element = document.getElementById(sectionId);
        if (element) {
            const navbarOffset = 96;
            const targetTop = element.getBoundingClientRect().top + window.scrollY - navbarOffset;

            window.scrollTo({
                top: Math.max(targetTop, 0),
                behavior: "smooth"
            });
        }
    };

    return (
        <nav
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled
                ? "border-b border-[var(--os-border)] bg-[var(--os-bg)]/80 backdrop-blur-lg py-3"
                : "bg-transparent py-5"
                }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative h-8 w-8 overflow-hidden rounded-lg">
                        <Image
                            src="/logos/logo_portfolioos.png"
                            alt="Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <span className="text-xl font-bold tracking-tighter sm:text-2xl">
                        Portfolio<span className="text-orange-600">OS</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden items-center gap-8 md:flex">
                    <button
                        onClick={scrollToSection("features")}
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Features
                    </button>
                    <button
                        onClick={scrollToSection("ai-features")}
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        AI Features
                    </button>
                    <button
                        onClick={scrollToSection("stay-current")}
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Stay Current
                    </button>
                    <button
                        onClick={scrollToSection("how-it-works")}
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        How It Works
                    </button>
                    <button
                        onClick={scrollToSection("faq")}
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        FAQ
                    </button>
                    <Link
                        href="/home"
                        aria-label="View live demo of Portfolio OS"
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Demo
                    </Link>
                    <Link
                        href="/login"
                        aria-label="Sign in to your account"
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Sign In
                    </Link>
                    <Link
                        href="/login"
                        aria-label="Get started with Portfolio OS"
                        className="flex items-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-orange-700 active:scale-95 shadow-md"
                    >
                        Get Started
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="block md:hidden"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-expanded={isMobileMenuOpen}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-b border-[var(--os-border)] bg-[var(--os-bg)] md:hidden"
                    >
                        <div className="flex flex-col gap-4 p-6">
                            <button onClick={scrollToSection("features")} className="text-left text-lg font-medium">Features</button>
                            <button onClick={scrollToSection("ai-features")} className="text-left text-lg font-medium">AI Features</button>
                            <button onClick={scrollToSection("stay-current")} className="text-left text-lg font-medium">Stay Current</button>
                            <button onClick={scrollToSection("how-it-works")} className="text-left text-lg font-medium">How It Works</button>
                            <button onClick={scrollToSection("faq")} className="text-left text-lg font-medium">FAQ</button>
                            <Link
                                href="/home"
                                aria-label="View live demo"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg font-medium"
                            >
                                Demo
                            </Link>
                            <Link
                                href="/login"
                                aria-label="Sign in"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg font-medium"
                            >
                                Sign In
                            </Link>
                            <Link
                                href="/login"
                                aria-label="Get started free"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 py-4 text-lg font-bold text-white"
                            >
                                Get Started Free
                                <ArrowRight className="h-5 w-5" aria-hidden="true" />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

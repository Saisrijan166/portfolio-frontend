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

        // If mobile menu is open, close it first
        if (isMobileMenuOpen) {
            setIsMobileMenuOpen(false);

            // On mobile, we wait a tiny bit for the menu closing to start/complete 
            // so the layout is stable for scrolling
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                    const offset = 80;
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = element.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }, 100);
        } else {
            const element = document.getElementById(sectionId);
            if (element) {
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = element.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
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
                    <span className="text-xl font-bold tracking-wider sm:text-2xl">
                        PORTFOLIO<span className="text-orange-600">OS</span>S
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden items-center gap-8 md:flex">
                    <button
                        type="button"
                        onClick={scrollToSection("features")}
                        className="cursor-pointer text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Features
                    </button>
                    <button
                        type="button"
                        onClick={scrollToSection("templates")}
                        className="cursor-pointer text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Portfolio Templates
                    </button>
                    <button
                        type="button"
                        onClick={scrollToSection("ai-features")}
                        className="cursor-pointer text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        AI Features
                    </button>
                    <button
                        type="button"
                        onClick={scrollToSection("stay-current")}
                        className="cursor-pointer text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Stay Current
                    </button>
                    <button
                        type="button"
                        onClick={scrollToSection("how-it-works")}
                        className="cursor-pointer text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        How It Works
                    </button>
                    <button
                        type="button"
                        onClick={scrollToSection("faq")}
                        className="cursor-pointer text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        FAQ
                    </button>
                    <Link
                        href="/home"
                        title="View live demo of Portfoliooss"
                        className="cursor-pointer text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Demo
                    </Link>
                    <Link
                        href="/login"
                        title="Sign in to your account"
                        className="rounded-full bg-orange-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-orange-700 active:scale-95 shadow-md"
                    >
                        Login
                    </Link>
                    <Link
                        href="/register"
                        title="Create your free Account & Portfolio"
                        className="flex items-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-orange-700 active:scale-95 shadow-md"
                    >
                        Get Started
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    className="block md:hidden"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-expanded={isMobileMenuOpen}
                    title={isMobileMenuOpen ? "Close menu" : "Open menu"}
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
                        className="border-b border-[var(--os-border)] bg-[var(--os-bg)] md:hidden overflow-hidden"
                    >
                        <div className="flex flex-col gap-4 p-6">
                            <button type="button" onClick={scrollToSection("features")} className="text-left text-lg font-medium py-2">Features</button>
                            <button type="button" onClick={scrollToSection("templates")} className="text-left text-lg font-medium py-2">Portfolio Templates</button>
                            <button type="button" onClick={scrollToSection("ai-features")} className="text-left text-lg font-medium py-2">AI Features</button>
                            <button type="button" onClick={scrollToSection("stay-current")} className="text-left text-lg font-medium py-2">Stay Current</button>
                            <button type="button" onClick={scrollToSection("how-it-works")} className="text-left text-lg font-medium py-2">How It Works</button>
                            <button type="button" onClick={scrollToSection("faq")} className="text-left text-lg font-medium py-2">FAQ</button>
                            <Link
                                href="/home"
                                title="View live demo"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg font-medium py-2"
                            >
                                Demo
                            </Link>
                            <Link
                                href="/login"
                                title="Sign in"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 py-4 text-lg font-bold text-white shadow-lg active:scale-95 transition-all"
                            >
                                Login
                            </Link>
                            <Link
                                href="/register"
                                title="Get started free"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 py-4 text-lg font-bold text-white shadow-lg active:scale-95 transition-all"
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

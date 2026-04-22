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

    const scrollToFeatures = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        const element = document.getElementById("features");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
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
                        onClick={scrollToFeatures}
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Features
                    </button>
                    <Link
                        href="/home"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Demo
                    </Link>
                    <Link
                        href="/login"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Sign in to existing account
                    </Link>
                    <Link
                        href="/login"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-orange-700 active:scale-95 shadow-md"
                    >
                        Get Started
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="block md:hidden"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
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
                            <button onClick={scrollToFeatures} className="text-left text-lg font-medium">Features</button>
                            <Link
                                href="/home"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg font-medium"
                            >
                                Demo
                            </Link>
                            <Link
                                href="/login"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg font-medium"
                            >
                                Sign in to existing account
                            </Link>
                            <Link
                                href="/login"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 py-4 text-lg font-bold text-white"
                            >
                                Get Started Free
                                <ArrowRight className="h-5 w-5" />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

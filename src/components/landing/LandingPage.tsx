"use client";

import React from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import HowItWorksSection from "./HowItWorksSection";
import TechStackSection from "./TechStackSection";
import CTASection from "./CTASection";
import LandingFooter from "./LandingFooter";
import { useSystemTheme } from "@/context/SystemThemeContext";

export default function LandingPage() {
    const { theme } = useSystemTheme();

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-[var(--os-bg)] text-[var(--os-text)] transition-colors duration-500">
            <Navbar />
            <main>
                <HeroSection />
                <FeaturesSection />
                <HowItWorksSection />
                <TechStackSection />
                <CTASection />
            </main>
            <LandingFooter />
        </div>
    );
}

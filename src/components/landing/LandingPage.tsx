"use client";

import React from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import NotTypicalSection from "./NotTypicalSection";
import FeaturesSection from "./FeaturesSection";
import HowItWorksSection from "./HowItWorksSection";
import LongTermValueSection from "./LongTermValueSection";
import TechStackSection from "./TechStackSection";
import FAQSection from "./FAQSection";
import CTASection from "./CTASection";
import LandingFooter from "./LandingFooter";
import TemplatesSection from "./TemplatesSection";

export default function LandingPage() {
    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-[var(--os-bg)] text-[var(--os-text)] transition-colors duration-500">
            <Navbar />
            <main>
                <HeroSection />
                <NotTypicalSection />
                <TemplatesSection />
                <FeaturesSection />
                <HowItWorksSection />
                <LongTermValueSection />
                <FAQSection />
                <CTASection />
                <TechStackSection />
            </main>
            <LandingFooter />
        </div>
    );
}

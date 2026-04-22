"use client";

import { motion } from "framer-motion";

const faqs = [
    {
        question: "Do I need coding skills to update my portfolio?",
        answer: "Not at all. Edit everything from a simple admin dashboard, fill in forms, click save, and your changes go live. If you can update your LinkedIn profile, you can update Portfolio OS."
    },
    {
        question: "How often can I update my portfolio?",
        answer: "As often as you want. Daily, weekly, or monthly. Portfolio OS is designed to stay fresh with your career, and updates happen instantly with zero technical overhead."
    },
    {
        question: "What if I want to add a project 6 months from now?",
        answer: "Log into the admin panel, add the new project details, and save. It takes seconds or minutes, not hours, and there is no code change or redeployment step."
    }
];

export default function FAQSection() {
    return (
        <section id="faq" className="px-4  mt-10 md:mt-20 md:pb-20">
            <div className="mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <p className="text-2xl font-semibold uppercase tracking-[0.28em] text-orange-500">FAQ</p>
                    <h2 className="mt-4 text-xl font-extrabold tracking-tight sm:text-3xl">
                        Questions people ask before choosing a living portfolio
                    </h2>
                    <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[var(--os-text)]/70">
                        The goal is simple: help you keep your portfolio always current without needing coding knowledge or a maintenance weekend every time something changes.
                    </p>
                </motion.div>

                <div className="mt-10 space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={faq.question}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-bg)] p-6 shadow-lg"
                        >
                            <h3 className="text-xl font-bold">{faq.question}</h3>
                            <p className="mt-3 text-sm leading-7 text-[var(--os-text)]/70 md:text-base">
                                {faq.answer}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

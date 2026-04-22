"use client";

import { motion } from "framer-motion";

const techs = [
    { name: "Next.js", logo: "https://cdn.worldvectorlogo.com/logos/next-js.svg" },
    { name: "React", logo: "https://cdn.worldvectorlogo.com/logos/react-2.svg" },
    { name: "Tailwind CSS", logo: "https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg" },
    { name: "Spring Boot", logo: "https://cdn.worldvectorlogo.com/logos/spring-3.svg" },
    { name: "PostgreSQL", logo: "https://cdn.worldvectorlogo.com/logos/postgresql.svg" },
    { name: "Framer Motion", logo: "https://cdn.worldvectorlogo.com/logos/framer-motion.svg" },
];

export default function TechStackSection() {
    return (
        <section className="bg-[var(--os-bg)] px-4 py-16 md:py-24">
            <div className="mx-auto max-w-7xl">
                <div className="mb-12 text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
                        Powered by Modern Tech
                    </p>
                    <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                        Built with Enterprise-Grade Technologies
                    </h2>
                    <p className="mt-4 text-[var(--os-text)]/60">
                        Deployable on 100% free tiers including Vercel, Render, and Neon.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-8 opacity-60 grayscale transition-all hover:opacity-100 hover:grayscale-0 md:gap-16">
                    {techs.map((tech, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center gap-2"
                        >
                            <div className="relative h-12 w-12 sm:h-16 sm:w-16">
                                <img
                                    src={tech.logo}
                                    alt={tech.name}
                                    className="h-full w-full object-contain"
                                />
                            </div>
                            <span className="text-xs font-medium">{tech.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

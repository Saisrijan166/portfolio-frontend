"use client";

import { motion } from "framer-motion";
import {
    NextJsIcon,
    ReactIcon,
    TailwindIcon,
    SpringBootIcon,
    PostgreSqlIcon,
    FramerMotionIcon
} from "./TechIcons";

const techs = [
    { name: "Next.js", icon: NextJsIcon },
    { name: "React", icon: ReactIcon },
    { name: "Tailwind CSS", icon: TailwindIcon },
    { name: "Spring Boot", icon: SpringBootIcon },
    { name: "PostgreSQL", icon: PostgreSqlIcon },
    { name: "Framer Motion", icon: FramerMotionIcon }
];

export default function TechStackSection() {
    return (
        <section className="bg-[var(--os-bg)] px-4 pb-12 pt-0 md:pb-16 md:pt-0">
            <div className="mx-auto max-w-7xl">
                <div className="mb-12 text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
                        Powerful Under The Hood
                    </p>
                    <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                        Modern technology supporting a simple editing experience
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-[var(--os-text)]/65">
                        You get the polish of a high-performance app without needing to think like a developer every time you want to keep your portfolio fresh.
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
                            aria-label={`Built with ${tech.name}`}
                        >
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-[var(--os-bg)] p-3 shadow-lg border border-[var(--os-border)]">
                                <tech.icon />
                            </div>
                            <span className="text-xs font-medium">{tech.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

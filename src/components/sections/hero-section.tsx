"use client";

import { motion } from "framer-motion";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { TextReveal } from "@/components/ui/text-reveal";
import { ArrowRight, Sparkles, Terminal, GitBranch, Layers } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Radial gradient from top */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(0,85,255,0.08)_0%,transparent_70%)]" />

                {/* Accent orbs */}
                <motion.div
                    className="absolute -top-20 right-1/4 w-96 h-96 bg-[var(--accent-primary)]/10 rounded-full blur-[150px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#8B5CF6]/10 rounded-full blur-[120px]"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-default)] bg-[var(--background-card)] mb-8"
                >
                    <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" />
                    <AnimatedShinyText className="text-sm font-medium">
                        Enterprise Architecture
                    </AnimatedShinyText>
                </motion.div>

                {/* Main Heading */}
                <TextReveal
                    text="Arquitectura de Software Empresarial"
                    className="text-display text-white justify-center mb-6"
                    delay={0.2}
                />

                {/* Subheading */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    Diseñamos sistemas escalables, mantenibles y robustos con clean architecture,
                    microservicios y cloud-native technologies.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <motion.button
                        className="btn-primary text-base"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span className="flex items-center gap-2">
                            Explorar Arquitectura
                            <ArrowRight className="w-4 h-4" />
                        </span>
                    </motion.button>

                    <motion.button
                        className="btn-secondary text-base"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Ver Proyectos
                    </motion.button>
                </motion.div>

                {/* Tech Icons */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-20 flex flex-wrap justify-center gap-8 md:gap-12"
                >
                    {[
                        { icon: Layers, label: "Clean Architecture" },
                        { icon: GitBranch, label: "Microservices" },
                        { icon: Terminal, label: "DevOps" },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex items-center gap-3 text-[var(--text-muted)]"
                            whileHover={{ color: "white", y: -2 }}
                            transition={{ duration: 0.2 }}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="text-sm font-medium">{item.label}</span>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-16 pt-16 border-t border-[var(--border-subtle)]"
                >
                    <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
                        {[
                            { value: "100+", label: "Proyectos" },
                            { value: "50+", label: "Enterprise Clients" },
                            { value: "99.9%", label: "Uptime" },
                        ].map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-[var(--text-muted)]">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

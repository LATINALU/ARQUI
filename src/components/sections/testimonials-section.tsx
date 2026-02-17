"use client";

import { motion } from "framer-motion";
import { BlurFade } from "@/components/ui/blur-fade";
import { AnimatedGradientBorder } from "@/components/ui/animated-gradient-border";
import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        content: "La arquitectura de microservicios que diseñaron transformó completamente nuestra capacidad de escalar. El clean architecture nos permitió reducir el tiempo de desarrollo en un 60%.",
        author: "Carlos Mendoza",
        role: "Chief Architect, TechStart",
        avatar: "C",
        rating: 5
    },
    {
        content: "Su enfoque en Domain-Driven Design y SOLID principles creó un sistema mantenible que ha soportado 10x crecimiento sin degradación de performance.",
        author: "María López",
        role: "VP Engineering, Innovate",
        avatar: "M",
        rating: 5
    },
    {
        content: "La migración de nuestro legacy system a cloud native fue excepcional. La arquitectura zero-trust y los patrones de seguridad implementados son de clase mundial.",
        author: "Roberto García",
        role: "CTO, DataFlow",
        avatar: "R",
        rating: 5
    },
];

export function TestimonialsSection() {
    return (
        <section className="section">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--accent-primary)]/5 to-transparent pointer-events-none" />

            <div className="container relative">
                {/* Section header */}
                <BlurFade>
                    <div className="text-center mb-16">
                        <span className="tag mb-4 inline-block">Testimonios</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                            Experiencia en
                            <span className="gradient-text-blue block mt-2">
                                Arquitectura Real
                            </span>
                        </h2>
                        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
                            Lo que dicen los líderes técnicos sobre nuestra colaboración.
                        </p>
                    </div>
                </BlurFade>

                {/* Testimonials grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <BlurFade key={index} delay={index * 0.15}>
                            <motion.div
                                whileHover={{ y: -4 }}
                                transition={{ duration: 0.3 }}
                            >
                                <AnimatedGradientBorder className="p-8 h-full">
                                    {/* Rating */}
                                    <div className="flex gap-1 mb-6">
                                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className="w-4 h-4 text-[var(--accent-primary)] fill-current"
                                            />
                                        ))}
                                    </div>

                                    {/* Quote */}
                                    <p className="text-[var(--text-accent)] leading-relaxed mb-8">
                                        &ldquo;{testimonial.content}&rdquo;
                                    </p>

                                    {/* Author */}
                                    <div className="flex items-center gap-4 pt-6 border-t border-[var(--border-subtle)]">
                                        <div
                                            className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-semibold"
                                            style={{
                                                background: `linear-gradient(135deg, var(--accent-primary), #8B5CF6)`
                                            }}
                                        >
                                            {testimonial.avatar}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white">
                                                {testimonial.author}
                                            </div>
                                            <div className="text-sm text-[var(--text-muted)]">
                                                {testimonial.role}
                                            </div>
                                        </div>
                                    </div>
                                </AnimatedGradientBorder>
                            </motion.div>
                        </BlurFade>
                    ))}
                </div>

                {/* Clients logos placeholder */}
                <BlurFade delay={0.5}>
                    <div className="mt-20 text-center">
                        <p className="text-sm text-[var(--text-muted)] mb-8">
                            Empresas que confían en nuestra arquitectura
                        </p>
                        <div className="flex flex-wrap justify-center items-center gap-12 opacity-40">
                            {["TechStart", "Innovate", "DataFlow", "CloudCo", "SecureBank"].map((company, i) => (
                                <span
                                    key={i}
                                    className="text-xl font-bold text-white tracking-tight"
                                >
                                    {company}
                                </span>
                            ))}
                        </div>
                    </div>
                </BlurFade>
            </div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import { GlowingCard } from "@/components/ui/glowing-card";
import { BlurFade } from "@/components/ui/blur-fade";
import { Layers, Zap, Shield, Palette, Code2, Rocket } from "lucide-react";

const features = [
    {
        icon: Layers,
        title: "Clean Architecture",
        description: "Separación de responsabilidades con capas independientes, dependency injection y testability garantizada.",
        color: "#0055FF",
    },
    {
        icon: Zap,
        title: "High Performance",
        description: "Optimización de arquitectura para microsegundos de respuesta y throughput máximo bajo carga.",
        color: "#F59E0B",
    },
    {
        icon: Shield,
        title: "Security by Design",
        description: "Zero-trust architecture con defense in depth, encryption y compliance integrado.",
        color: "#10B981",
    },
    {
        icon: Palette,
        title: "System Design",
        description: "Diagramas de arquitectura UML, patrones estructurales y diseño de componentes escalables.",
        color: "#EC4899",
    },
    {
        icon: Code2,
        title: "Code Excellence",
        description: "SOLID principles, clean code, TDD y documentación arquitectónica completa.",
        color: "#06B6D4",
    },
    {
        icon: Rocket,
        title: "Cloud Native",
        description: "Microservices, containers, orchestration y CI/CD para despliegue automatizado.",
        color: "#8B5CF6",
    },
];

export function FeaturesSection() {
    return (
        <section className="section">
            <div className="container">
                {/* Section header */}
                <BlurFade>
                    <div className="text-center mb-16">
                        <span className="tag mb-4 inline-block">Características</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                            Principios de
                            <span className="gradient-text-blue block mt-2">
                                Arquitectura Moderna
                            </span>
                        </h2>
                        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
                            Fundamentos técnicos y mejores prácticas para construir software excepcional.
                        </p>
                    </div>
                </BlurFade>

                {/* Features grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <BlurFade key={index} delay={index * 0.1}>
                            <GlowingCard className="p-8 h-full group">
                                <div
                                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                                    style={{
                                        background: `${feature.color}15`,
                                        border: `1px solid ${feature.color}30`
                                    }}
                                >
                                    <feature.icon
                                        className="w-7 h-7"
                                        style={{ color: feature.color }}
                                    />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-[var(--text-secondary)] leading-relaxed text-sm">
                                    {feature.description}
                                </p>
                            </GlowingCard>
                        </BlurFade>
                    ))}
                </div>
            </div>
        </section>
    );
}

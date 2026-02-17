"use client";

import { motion } from "framer-motion";
import { BlurFade } from "@/components/ui/blur-fade";
import {
  Layers,
  GitBranch,
  Shield,
  Blocks,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const principles = [
  {
    id: "clean",
    icon: Layers,
    title: "Clean Architecture",
    subtitle: "Separation of Concerns",
    description: "Arquitectura en capas con dependencias que apuntan hacia adentro. El dominio es el núcleo inmutable.",
    details: [
      "Domain Layer - Entidades y reglas de negocio",
      "Application Layer - Casos de uso y orquestación",
      "Infrastructure Layer - Frameworks y drivers",
      "Presentation Layer - UI y controladores"
    ],
    color: "#0055FF"
  },
  {
    id: "solid",
    icon: Blocks,
    title: "SOLID Principles",
    subtitle: "Object-Oriented Design",
    description: "Cinco principios fundamentales para crear software mantenible, escalable y testeable.",
    details: [
      "Single Responsibility - Una razón para cambiar",
      "Open/Closed - Abierto a extensión, cerrado a modificación",
      "Liskov Substitution - Subtipos intercambiables",
      "Interface Segregation - Interfaces específicas",
      "Dependency Inversion - Depender de abstracciones"
    ],
    color: "#8B5CF6"
  },
  {
    id: "ddd",
    icon: GitBranch,
    title: "Domain-Driven Design",
    subtitle: "Strategic & Tactical Patterns",
    description: "Modelado del dominio como núcleo del software, con lenguaje ubicuo y bounded contexts.",
    details: [
      "Bounded Contexts - Límites claros del dominio",
      "Aggregates - Consistencia transaccional",
      "Domain Events - Comunicación asíncrona",
      "Value Objects - Inmutabilidad y validación"
    ],
    color: "#10B981"
  },
  {
    id: "security",
    icon: Shield,
    title: "Security by Design",
    subtitle: "Zero-Trust Architecture",
    description: "Seguridad integrada desde el diseño, no como un afterthought. Defense in depth.",
    details: [
      "Authentication & Authorization - OAuth 2.0, JWT",
      "Encryption - At rest y in transit",
      "Input Validation - Sanitización y escape",
      "Audit Logging - Trazabilidad completa"
    ],
    color: "#F59E0B"
  }
];

export function ArchitecturePrinciplesSection() {
  return (
    <section className="section section-highlight">
      <div className="container">
        {/* Section Header */}
        <BlurFade>
          <div className="text-center mb-20">
            <span className="tag mb-4 inline-block">Fundamentos</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Principios de
              <span className="gradient-text-blue block mt-2">
                Arquitectura
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
              La base teórica y práctica que sustenta cada decisión arquitectónica.
            </p>
          </div>
        </BlurFade>

        {/* Principles Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {principles.map((principle, index) => (
            <BlurFade key={principle.id} delay={index * 0.1}>
              <motion.div
                className="card p-8 h-full group"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${principle.color}15`,
                      border: `1px solid ${principle.color}30`
                    }}
                  >
                    <principle.icon
                      className="w-7 h-7"
                      style={{ color: principle.color }}
                    />
                  </div>
                  <div>
                    <span className="text-mono block mb-1" style={{ color: principle.color }}>
                      {principle.subtitle}
                    </span>
                    <h3 className="text-2xl font-bold text-white">
                      {principle.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                  {principle.description}
                </p>

                {/* Details List */}
                <ul className="space-y-3">
                  {principle.details.map((detail, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start gap-3 text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 flex-shrink-0"
                        style={{ color: principle.color }}
                      />
                      <span className="text-[var(--text-muted)]">{detail}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Hover Arrow */}
                <div className="mt-6 pt-6 border-t border-[var(--border-subtle)]">
                  <motion.span
                    className="inline-flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: principle.color }}
                  >
                    Explorar más
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </div>
              </motion.div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { BlurFade } from "@/components/ui/blur-fade";

const architectureLayers = [
  {
    name: "Presentation",
    color: "#0055FF",
    items: ["React/Next.js", "Controllers", "View Models"],
    description: "UI Components y entrada del usuario"
  },
  {
    name: "Application",
    color: "#8B5CF6",
    items: ["Use Cases", "DTOs", "Services"],
    description: "Orquestación y casos de uso"
  },
  {
    name: "Domain",
    color: "#10B981",
    items: ["Entities", "Value Objects", "Domain Events"],
    description: "Reglas de negocio puras"
  },
  {
    name: "Infrastructure",
    color: "#F59E0B",
    items: ["Repositories", "External APIs", "Database"],
    description: "Implementaciones técnicas"
  }
];

const techStack = [
  { category: "Frontend", items: ["React 19", "Next.js 15", "TypeScript", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "NestJS", "GraphQL", "REST APIs"] },
  { category: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM"] },
  { category: "DevOps", items: ["Docker", "Kubernetes", "GitHub Actions", "AWS/GCP"] },
];

export function TechnicalArchitectureSection() {
  return (
    <section className="section">
      <div className="container">
        {/* Section Header */}
        <BlurFade>
          <div className="text-center mb-20">
            <span className="tag mb-4 inline-block">Sistema</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Arquitectura
              <span className="gradient-text block mt-2">
                Técnica
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
              Stack tecnológico y capas arquitectónicas que utilizamos en cada proyecto.
            </p>
          </div>
        </BlurFade>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Architecture Diagram */}
          <BlurFade delay={0.1}>
            <div className="diagram-container">
              <h3 className="text-xl font-bold text-white mb-8 text-center">
                Clean Architecture Layers
              </h3>
              <div className="space-y-4">
                {architectureLayers.map((layer, index) => (
                  <motion.div
                    key={layer.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div
                      className="p-5 rounded-lg border transition-all duration-300 hover:scale-[1.02]"
                      style={{
                        background: `${layer.color}08`,
                        borderColor: `${layer.color}30`
                      }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ background: layer.color }}
                          />
                          <span className="font-bold text-white">{layer.name}</span>
                        </div>
                        <span className="text-mono text-xs" style={{ color: layer.color }}>
                          Layer {index + 1}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--text-muted)] mb-3">
                        {layer.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {layer.items.map((item) => (
                          <span
                            key={item}
                            className="px-2 py-1 text-xs rounded"
                            style={{
                              background: `${layer.color}15`,
                              color: layer.color
                            }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Connection Arrow */}
                    {index < architectureLayers.length - 1 && (
                      <div className="flex justify-center py-2">
                        <motion.div
                          animate={{ y: [0, 4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="text-[var(--text-muted)]"
                        >
                          ↓
                        </motion.div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Dependency Rule */}
              <div className="mt-8 p-4 rounded-lg bg-[var(--background-elevated)] border border-[var(--border-subtle)]">
                <p className="text-sm text-center text-[var(--text-secondary)]">
                  <span className="text-[var(--accent-primary)] font-medium">Dependency Rule:</span>{" "}
                  Las dependencias siempre apuntan hacia adentro, hacia el Domain Layer.
                </p>
              </div>
            </div>
          </BlurFade>

          {/* Tech Stack Grid */}
          <BlurFade delay={0.2}>
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-6">
                Tech Stack
              </h3>
              {techStack.map((stack, index) => (
                <motion.div
                  key={stack.category}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card p-6"
                >
                  <span className="text-mono text-[#0055FF] block mb-4">
                    {stack.category}
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {stack.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ scale: 1.05 }}
                        className="px-4 py-2 rounded-lg bg-[var(--background-elevated)] border border-[var(--border-subtle)] text-sm text-white font-medium cursor-default"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { value: "99.9%", label: "Uptime" },
                  { value: "<50ms", label: "Latency" },
                  { value: "100%", label: "Coverage" }
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center p-4 rounded-lg bg-[var(--background-card)] border border-[var(--border-subtle)]"
                  >
                    <div className="text-2xl font-bold gradient-text-blue">{stat.value}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

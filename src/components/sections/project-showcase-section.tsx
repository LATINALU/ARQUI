"use client";

import { motion } from "framer-motion";
import { BlurFade } from "@/components/ui/blur-fade";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Microservices",
    category: "Microservices Architecture",
    description: "Plataforma de comercio electrónico escalable con event-driven architecture, CQRS y saga pattern.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
    tags: ["Node.js", "Kafka", "PostgreSQL", "Docker"],
    metrics: { requests: "10M+/día", latency: "<30ms", uptime: "99.99%" },
    color: "#0055FF"
  },
  {
    id: 2,
    title: "Banking Core System",
    category: "Domain-Driven Design",
    description: "Sistema bancario core con clean architecture, event sourcing y compliance financiero integrado.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    tags: ["TypeScript", "Event Sourcing", "Redis", "K8s"],
    metrics: { transactions: "5M+/día", security: "PCI-DSS", availability: "24/7" },
    color: "#10B981"
  },
  {
    id: 3,
    title: "Real-Time Analytics",
    category: "Stream Processing",
    description: "Pipeline de analytics en tiempo real con procesamiento de streams y ML inference.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    tags: ["Apache Kafka", "Flink", "ClickHouse", "Python"],
    metrics: { events: "100K/seg", latency: "<100ms", data: "50TB+" },
    color: "#8B5CF6"
  },
  {
    id: 4,
    title: "Healthcare Platform",
    category: "HIPAA Compliant",
    description: "Plataforma de salud digital con arquitectura zero-trust y cifrado end-to-end.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
    tags: ["NestJS", "MongoDB", "FHIR", "AWS"],
    metrics: { patients: "500K+", compliance: "HIPAA", regions: "15+" },
    color: "#F59E0B"
  }
];

export function ProjectShowcaseSection() {
  return (
    <section className="section section-highlight">
      <div className="container">
        {/* Section Header */}
        <BlurFade>
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Proyectos
              <span className="gradient-text block mt-2">
                Destacados
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
              Casos de éxito donde la arquitectura de software transformó el negocio.
            </p>
          </div>
        </BlurFade>

        {/* Projects Masonry Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <BlurFade key={project.id} delay={index * 0.1}>
              <motion.article
                className="card group cursor-pointer overflow-hidden"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
              >
                {/* Image Container */}
                <div className="relative aspect-video overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--background-card)] via-transparent to-transparent opacity-60" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1.5 text-xs font-medium rounded"
                      style={{
                        background: `${project.color}20`,
                        color: project.color,
                        border: `1px solid ${project.color}40`
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Hover Actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white border border-white/20"
                    >
                      <Github className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white border border-white/20"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Title */}
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-[var(--accent-primary)] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors" />
                  </div>

                  {/* Description */}
                  <p className="text-[var(--text-secondary)] text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="tag"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Metrics */}
                  <div className="pt-4 border-t border-[var(--border-subtle)]">
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-sm font-bold text-white">{value}</div>
                          <div className="text-xs text-[var(--text-muted)] capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            </BlurFade>
          ))}
        </div>

        {/* View All CTA */}
        <BlurFade delay={0.5}>
          <div className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary"
            >
              Ver todos los proyectos
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

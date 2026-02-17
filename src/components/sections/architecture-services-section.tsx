"use client";

import { motion } from "framer-motion";
import { BlurFade } from "@/components/ui/blur-fade";
import {
  Building2,
  Code2,
  Cloud,
  Shield,
  BarChart3,
  Users,
  ArrowRight,
  Check
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Enterprise Architecture",
    description: "Diseño de arquitectura empresarial end-to-end con roadmaps de transformación digital.",
    features: [
      "Assessment de arquitectura actual",
      "Diseño de target architecture",
      "Migration roadmap",
      "Governance framework"
    ],
    price: "Desde $15,000",
    popular: false
  },
  {
    icon: Code2,
    title: "System Design & Development",
    description: "Diseño e implementación de sistemas con clean architecture y mejores prácticas.",
    features: [
      "Clean Architecture implementation",
      "Microservices design",
      "API design (REST/GraphQL)",
      "Full-stack development"
    ],
    price: "Desde $25,000",
    popular: true
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description: "Migración y optimización de arquitectura cloud-native para máxima escalabilidad.",
    features: [
      "Cloud migration strategy",
      "Kubernetes orchestration",
      "Serverless architecture",
      "Cost optimization"
    ],
    price: "Desde $20,000",
    popular: false
  },
  {
    icon: Shield,
    title: "Security Architecture",
    description: "Diseño de seguridad zero-trust con compliance y auditoría integrada.",
    features: [
      "Zero-trust implementation",
      "Security audit & review",
      "Compliance (GDPR, HIPAA, PCI)",
      "Penetration testing"
    ],
    price: "Desde $18,000",
    popular: false
  },
  {
    icon: BarChart3,
    title: "Performance Optimization",
    description: "Análisis y optimización de rendimiento para sistemas de alta carga.",
    features: [
      "Performance profiling",
      "Database optimization",
      "Caching strategies",
      "Load testing"
    ],
    price: "Desde $12,000",
    popular: false
  },
  {
    icon: Users,
    title: "Architecture Consulting",
    description: "Consultoría técnica y mentoría para equipos de desarrollo.",
    features: [
      "Technical leadership",
      "Code review & mentoring",
      "Best practices training",
      "Architecture workshops"
    ],
    price: "Desde $5,000/mes",
    popular: false
  }
];

export function ArchitectureServicesSection() {
  return (
    <section className="section">
      <div className="container">
        {/* Section Header */}
        <BlurFade>
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">Servicios</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Servicios de
              <span className="gradient-text-blue block mt-2">
                Arquitectura
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
              Soluciones integrales de arquitectura de software para empresas de todos los tamaños.
            </p>
          </div>
        </BlurFade>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <BlurFade key={service.title} delay={index * 0.1}>
              <motion.div
                className={`card p-8 h-full flex flex-col relative ${service.popular ? 'ring-2 ring-[var(--accent-primary)]' : ''
                  }`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge">
                      Más Popular
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-[var(--accent-primary)]15 border border-[var(--accent-primary)]30 flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-[var(--accent-primary)]" />
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="w-4 h-4 text-[var(--accent-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--text-muted)]">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="pt-6 border-t border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[var(--text-muted)] text-xs block">Inversión</span>
                      <span className="text-white font-bold">{service.price}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${service.popular
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'bg-[var(--background-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                        }`}
                    >
                      Consultar
                      <ArrowRight className="w-3 h-3" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </BlurFade>
          ))}
        </div>

        {/* Bottom CTA */}
        <BlurFade delay={0.6}>
          <div className="mt-16 text-center p-8 rounded-2xl bg-gradient-to-r from-[var(--accent-primary)]10 to-[#8B5CF6]10 border border-[var(--border-subtle)]">
            <h3 className="text-2xl font-bold text-white mb-3">
              ¿Necesitas una solución personalizada?
            </h3>
            <p className="text-[var(--text-secondary)] mb-6 max-w-xl mx-auto">
              Cada proyecto es único. Cuéntanos tus necesidades y diseñamos una arquitectura a medida.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary"
            >
              Agendar Consulta Gratuita
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

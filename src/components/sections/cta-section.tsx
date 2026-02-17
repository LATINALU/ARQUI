"use client";

import { motion } from "framer-motion";
import { BlurFade } from "@/components/ui/blur-fade";
import { ArrowRight, Calendar, Clock, Video } from "lucide-react";

export function CTASection() {
    return (
        <section className="section overflow-hidden">
            <div className="container">
                <BlurFade>
                    <div className="relative rounded-2xl overflow-hidden">
                        {/* Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/20 via-[#8B5CF6]/10 to-transparent" />
                        <div className="absolute inset-0 grid-dots opacity-30" />

                        {/* Glowing orb */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--accent-primary)]/20 rounded-full blur-[150px]" />

                        <div className="relative z-10 px-8 py-16 md:px-16 md:py-24">
                            <div className="max-w-3xl mx-auto text-center">
                                {/* Badge */}
                                <motion.div
                                    initial={{ scale: 0.95, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5 }}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 mb-8"
                                >
                                    <Video className="w-4 h-4 text-[var(--accent-primary)]" />
                                    <span className="text-[var(--accent-primary)] text-sm font-medium">
                                        Consulta Gratuita
                                    </span>
                                </motion.div>

                                {/* Heading */}
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight"
                                >
                                    ¿Listo para escalar tu
                                    <span className="gradient-text-blue block mt-2">
                                        arquitectura?
                                    </span>
                                </motion.h2>

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto mb-10"
                                >
                                    Agenda una llamada de 30 minutos con nuestro equipo de arquitectos
                                    para discutir tu proyecto y recibir recomendaciones personalizadas.
                                </motion.p>

                                {/* CTA Buttons */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                                >
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="btn-primary text-base"
                                    >
                                        <Calendar className="w-4 h-4" />
                                        Agendar Consulta
                                        <ArrowRight className="w-4 h-4" />
                                    </motion.button>

                                    <motion.a
                                        href="#"
                                        className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-white transition-colors group"
                                        whileHover={{ x: 5 }}
                                    >
                                        <Clock className="w-4 h-4" />
                                        <span>30 min • Sin compromiso</span>
                                    </motion.a>
                                </motion.div>

                                {/* Trust indicators */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                    className="mt-12 pt-8 border-t border-[var(--border-subtle)] flex flex-wrap justify-center items-center gap-8 text-sm text-[var(--text-muted)]"
                                >
                                    <span>✓ Sin costo</span>
                                    <span>✓ Sin compromiso</span>
                                    <span>✓ Respuesta en 24h</span>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </BlurFade>
            </div>
        </section>
    );
}

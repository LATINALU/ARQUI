"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Mail, href: "#", label: "Email" },
];

const footerLinks = [
    {
        title: "Servicios",
        links: [
            "Enterprise Architecture",
            "System Design",
            "Cloud Migration",
            "Security Audit",
        ],
    },
    {
        title: "Recursos",
        links: [
            "Blog Técnico",
            "Documentación",
            "Case Studies",
            "Architecture Patterns",
        ],
    },
    {
        title: "Empresa",
        links: [
            "Sobre Nosotros",
            "Equipo",
            "Carreras",
            "Contacto",
        ],
    },
];

export function Footer() {
    return (
        <footer className="relative border-t border-[var(--border-subtle)] py-16 px-6">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background-elevated)] to-transparent opacity-50" />

            <div className="container relative">
                <div className="grid md:grid-cols-5 gap-12 mb-16">
                    {/* Brand column */}
                    <div className="md:col-span-2">
                        <Link href="/" className="inline-block mb-6">
                            <span className="text-2xl font-bold text-white tracking-tight">
                                ARQUI<span className="text-[var(--accent-primary)]">.</span>
                            </span>
                        </Link>
                        <p className="text-[var(--text-secondary)] max-w-xs mb-6 leading-relaxed text-sm">
                            Arquitectura de software empresarial. Diseñamos sistemas que escalan
                            con tu negocio y resisten el paso del tiempo.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--background-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:border-[var(--border-default)] transition-all duration-300"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <social.icon className="w-4 h-4" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links columns */}
                    {footerLinks.map((column, index) => (
                        <div key={index}>
                            <h4 className="text-mono text-[var(--accent-primary)] mb-4">
                                {column.title}
                            </h4>
                            <ul className="space-y-3">
                                {column.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <Link
                                            href="#"
                                            className="text-[var(--text-secondary)] hover:text-white transition-colors text-sm flex items-center gap-1 group"
                                        >
                                            {link}
                                            <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[var(--text-muted)] text-sm">
                        © 2026 ARQUI. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6 text-sm text-[var(--text-muted)]">
                        <Link href="#" className="hover:text-white transition-colors">
                            Privacidad
                        </Link>
                        <Link href="#" className="hover:text-white transition-colors">
                            Términos
                        </Link>
                        <Link href="#" className="hover:text-white transition-colors">
                            Cookies
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

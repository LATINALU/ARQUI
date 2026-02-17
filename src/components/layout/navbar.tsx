"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Search, Command } from "lucide-react";

const navLinks = [
    { label: "Inicio", href: "#" },
    { label: "Principios", href: "#principles" },
    { label: "Arquitectura", href: "#technical" },
    { label: "Proyectos", href: "#showcase" },
    { label: "Servicios", href: "#services" },
    { label: "Contacto", href: "#contact" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? "glass"
                    : "bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="relative z-10">
                        <motion.span
                            className="text-xl font-bold text-white tracking-tight"
                            whileHover={{ scale: 1.02 }}
                        >
                            ARQUI<span className="text-[var(--accent-primary)]">.</span>
                        </motion.span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link, index) => (
                            <motion.a
                                key={index}
                                href={link.href}
                                className="px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-white transition-colors rounded-lg hover:bg-white/5"
                                whileHover={{ y: -1 }}
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="hidden lg:flex items-center gap-3">
                        {/* Search Button */}
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border-subtle)] text-sm text-[var(--text-muted)] hover:border-[var(--border-default)] transition-colors"
                        >
                            <Search className="w-4 h-4" />
                            <span>Buscar</span>
                            <kbd className="hidden md:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[var(--background-elevated)] text-xs">
                                <Command className="w-3 h-3" />K
                            </kbd>
                        </motion.button>

                        {/* CTA Button */}
                        <motion.button
                            className="btn-primary text-sm"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Contactar
                        </motion.button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden relative z-10 text-white p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <motion.div
                initial={false}
                animate={{
                    height: isMobileMenuOpen ? "auto" : 0,
                    opacity: isMobileMenuOpen ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden overflow-hidden glass"
            >
                <div className="px-6 py-8 space-y-2">
                    {navLinks.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            className="block px-4 py-3 text-lg text-[var(--text-secondary)] hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="pt-4 mt-4 border-t border-[var(--border-subtle)]">
                        <button className="btn-primary w-full">
                            Contactar
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.nav>
    );
}

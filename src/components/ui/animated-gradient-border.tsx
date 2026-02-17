"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedGradientBorderProps {
    children: React.ReactNode;
    className?: string;
    containerClassName?: string;
}

export function AnimatedGradientBorder({
    children,
    className,
    containerClassName,
}: AnimatedGradientBorderProps) {
    return (
        <div className={cn("relative p-[2px] overflow-hidden rounded-2xl", containerClassName)}>
            <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{
                    background: "linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7, #dfe6e9, #ff6b6b)",
                    backgroundSize: "300% 300%",
                }}
                animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />
            <div className={cn("relative bg-black rounded-2xl", className)}>
                {children}
            </div>
        </div>
    );
}

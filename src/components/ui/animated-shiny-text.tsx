"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedShinyTextProps {
    children: React.ReactNode;
    className?: string;
}

export function AnimatedShinyText({
    children,
    className,
}: AnimatedShinyTextProps) {
    return (
        <motion.span
            className={cn(
                "inline-flex animate-shine bg-[linear-gradient(110deg,#939393,45%,#1e293b,55%,#939393)] bg-[length:250%_100%] bg-clip-text text-transparent",
                className
            )}
            initial={{ backgroundPosition: "200% 0" }}
            animate={{ backgroundPosition: "-200% 0" }}
            transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
            }}
        >
            {children}
        </motion.span>
    );
}

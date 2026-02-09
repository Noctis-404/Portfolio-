"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
    className?: string;
    children: React.ReactNode;
    hoverEffect?: boolean;
}

export function Card({ className, children, hoverEffect = true }: CardProps) {
    return (
        <motion.div
            whileHover={hoverEffect ? { y: -5, scale: 1.02 } : {}}
            transition={{ type: "spring", stiffness: 300 }}
            className={cn(
                "relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(0,0,0,0.3)]",
                className
            )}
        >
            {/* Dynamic Gradient Border Effect handled by parent or pseudo-elements in advanced use cases */}
            <div className="relative z-10">{children}</div>

            {/* Decorative background blobs */}
            <div className="absolute -right-20 -top-20 z-0 h-40 w-40 rounded-full bg-primary/20 blur-3xl transition-all group-hover:bg-primary/30" />
            <div className="absolute -bottom-20 -left-20 z-0 h-40 w-40 rounded-full bg-secondary/20 blur-3xl transition-all group-hover:bg-secondary/30" />
        </motion.div>
    );
}

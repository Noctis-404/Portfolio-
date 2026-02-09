"use client";

import * as React from "react";
import { Copy, ArrowRight } from "lucide-react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "crazy";
    size?: "sm" | "md" | "lg" | "icon";
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

// Separate motion props from HTML button props for the component definition
type MotionButtonProps = ButtonProps & HTMLMotionProps<"button">;

export const Button = React.forwardRef<HTMLButtonElement, MotionButtonProps>(
    (
        {
            className,
            variant = "primary",
            size = "md",
            isLoading,
            leftIcon,
            rightIcon,
            children,
            ...props
        },
        ref
    ) => {
        const baseStyles =
            "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden group";

        const variants = {
            primary:
                "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(0,255,157,0.3)] hover:shadow-[0_0_30px_rgba(0,255,157,0.6)]",
            secondary:
                "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-[0_0_20px_rgba(112,0,255,0.3)]",
            outline:
                "border border-input bg-background hover:bg-accent hover:text-accent-foreground border-border",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            crazy:
                "bg-gradient-to-r from-primary via-accent to-secondary text-white border-2 border-transparent bg-clip-padding hover:bg-transparent hover:border-white transition-all duration-300 animate-pulse",
        };

        const sizes = {
            sm: "h-9 px-3 text-xs",
            md: "h-11 px-6 text-sm",
            lg: "h-14 px-8 text-base",
            icon: "h-10 w-10",
        };

        return (
            <motion.button
                ref={ref}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                {...props}
            >
                {/* Glow Effect for Crazy Variant */}
                {variant === "crazy" && (
                    <span className="absolute inset-0 z-[-1] bg-gradient-to-r from-primary via-accent to-secondary blur-lg opacity-70 group-hover:opacity-100 transition-opacity" />
                )}

                {isLoading ? (
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                    leftIcon && <span className="mr-2">{leftIcon}</span>
                )}

                <span className="relative z-10 flex items-center gap-2">
                    {children}
                </span>

                {rightIcon && <span className="ml-2">{rightIcon}</span>}
            </motion.button>
        );
    }
);

Button.displayName = "Button";

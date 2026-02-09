"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/Button";
import { siteConfig } from "@/data/config";
// Dynamic import for 3D component to avoid SSR issues
import dynamic from "next/dynamic";

const ParticleField = dynamic(() => import("./3d/ParticleField").then((mod) => mod.default), {
    ssr: false,
});

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <ParticleField />
            </div>

            {/* Content Overlay */}
            <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    {/* Glitchy Text Effect Title */}
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-secondary animate-gradient-x select-none uppercase">
                        {siteConfig.title.split(" ")[0]}
                        <br />
                        <span className="text-stroke text-transparent stroke-white/20">{siteConfig.title.split(" ").slice(1).join(" ")}</span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-xl md:text-2xl text-muted-foreground max-w-[600px] mx-auto"
                    >
                        {siteConfig.description}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="flex flex-col sm:flex-row gap-4 pt-8 justify-center items-center"
                    >
                        <Button variant="crazy" size="lg" rightIcon={<ArrowRight size={18} />}>
                            View My Work
                        </Button>
                        <Button variant="outline" size="lg">
                            Contact Me
                        </Button>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.5 }}
                        className="flex gap-6 pt-12 justify-center"
                    >
                        {siteConfig.socials.map((social, i) => (
                            <motion.a
                                key={i}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.2, color: "#00ff9d" }}
                                className="text-muted-foreground transition-colors hover:text-primary"
                            >
                                <social.icon size={24} />
                            </motion.a>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-primary to-transparent" />
            </motion.div>
        </section>
    );
}

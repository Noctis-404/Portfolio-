"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Github } from "lucide-react";

import { projectsData } from "@/data/config";

export default function Projects() {
    return (
        <section id="projects" className="min-h-screen py-20 relative px-4 md:px-6">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-4">
                        Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Works</span>
                    </h2>
                    <div className="h-1 w-20 bg-primary rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full flex flex-col group hover:border-primary/50 transition-all duration-300">
                                {/* Project Image Placeholder */}
                                <div
                                    className="h-48 w-full rounded-lg mb-6 transition-transform duration-500 group-hover:scale-105"
                                    style={{ background: project.image }}
                                />

                                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-muted-foreground mb-4 flex-grow">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4 mt-auto">
                                    <Button variant="outline" size="sm" className="flex-1" rightIcon={<Github size={16} />}>
                                        Code
                                    </Button>
                                    <Button variant="primary" size="sm" className="flex-1" rightIcon={<ArrowUpRight size={16} />}>
                                        Demo
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

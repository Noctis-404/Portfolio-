"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Code, Cpu, Globe, Zap } from "lucide-react";

import { aboutData } from "@/data/config";

const icons = [Code, Zap, Globe, Cpu];

export default function About() {
    return (
        <section id="about" className="min-h-screen py-20 relative overflow-hidden">
            <div className="container px-4 md:px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        {aboutData.title}
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        {aboutData.description}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Skills Visualization */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-semibold mb-6">Technical Arsenal</h3>
                        <div className="space-y-6">
                            {aboutData.skills.map((skill, index) => (
                                <div key={skill.name} className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="font-medium">{skill.name}</span>
                                        <span className="text-muted-foreground">{skill.level}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.level}%` }}
                                            transition={{ duration: 1, delay: 0.4 + index * 0.1 }}
                                            viewport={{ once: true }}
                                            className={`h-full ${skill.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {aboutData.features.map((feature, index) => {
                            const Icon = icons[index % icons.length];
                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <Card className="h-full border-white/5 hover:border-primary/50 transition-colors">
                                        <div className="mb-4 p-3 bg-white/5 w-fit rounded-lg">
                                            <Icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                                        <p className="text-sm text-muted-foreground">
                                            {feature.description}
                                        </p>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

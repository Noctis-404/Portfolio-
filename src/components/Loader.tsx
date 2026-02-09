"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-[99999] flex items-center justify-center bg-black text-white overflow-hidden"
                >
                    <div className="relative">
                        <motion.h1
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="text-6xl md:text-9xl font-bold tracking-tighter"
                        >
                            LOADING
                        </motion.h1>

                        {/* Glitch Effect Layers */}
                        <motion.h1
                            className="absolute top-0 left-0 text-6xl md:text-9xl font-bold tracking-tighter text-primary opacity-50 mix-blend-screen"
                            animate={{
                                x: [-2, 2, -1, 0, 3],
                                y: [1, -1, 0, 2, -2]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 0.2,
                                repeatType: "mirror"
                            }}
                        >
                            LOADING
                        </motion.h1>
                        <motion.h1
                            className="absolute top-0 left-0 text-6xl md:text-9xl font-bold tracking-tighter text-secondary opacity-50 mix-blend-screen"
                            animate={{
                                x: [2, -2, 1, 0, -3],
                                y: [-1, 1, 0, -2, 2]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 0.3,
                                repeatType: "mirror"
                            }}
                        >
                            LOADING
                        </motion.h1>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

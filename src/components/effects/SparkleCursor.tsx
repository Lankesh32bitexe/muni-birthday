"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SparkleCursor() {
    const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Add a new sparkle occasionally to avoid too many DOM nodes
            if (Math.random() < 0.3) {
                const newSparkle = {
                    id: Date.now(),
                    x: e.clientX,
                    y: e.clientY,
                };

                setSparkles((prev) => [...prev.slice(-20), newSparkle]);

                // Remove sparkle after a short delay
                setTimeout(() => {
                    setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
                }, 1000);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            <AnimatePresence>
                {sparkles.map((sparkle) => (
                    <motion.div
                        key={sparkle.id}
                        initial={{ scale: 0, opacity: 1, x: sparkle.x, y: sparkle.y }}
                        animate={{ scale: 1, opacity: 0, y: sparkle.y + 20 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute w-2 h-2 bg-romantic-300 rounded-full shadow-[0_0_10px_rgba(249,168,212,0.8)]"
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}

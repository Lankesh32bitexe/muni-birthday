"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface FlipCardProps {
    front: React.ReactNode;
    back: React.ReactNode;
}

export default function FlipCard({ front, back }: FlipCardProps) {
    const [isFlipped, setIsFlipped] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const handleFlip = () => {
        if (!isAnimating) {
            setIsFlipped(!isFlipped);
            setIsAnimating(true);
        }
    };

    return (
        <div
            className="h-64 w-full perspective-1000 cursor-pointer group"
            onClick={handleFlip}
        >
            <motion.div
                className="relative w-full h-full text-center transition-all duration-500 transform-style-3d"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                onAnimationComplete={() => setIsAnimating(false)}
            >
                {/* Front */}
                <div className="absolute inset-0 w-full h-full backface-hidden rounded-xl shadow-xl overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center p-6 group-hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-shadow">
                    {front}
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 w-full h-full backface-hidden rounded-xl shadow-xl overflow-hidden bg-romantic-900/90 backdrop-blur-md border border-romantic-500/30 flex items-center justify-center p-6"
                    style={{ transform: "rotateY(180deg)" }}
                >
                    {back}
                </div>
            </motion.div>
        </div>
    );
}

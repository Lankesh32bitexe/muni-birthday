"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TypewriterProps {
    text: string;
    speed?: number;
    startDelay?: number;
    className?: string;
    onComplete?: () => void;
}

export default function Typewriter({
    text,
    speed = 50,
    startDelay = 0,
    className = "",
    onComplete
}: TypewriterProps) {
    const [displayedText, setDisplayedText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setHasStarted(true);
        }, startDelay);

        return () => clearTimeout(timeout);
    }, [startDelay]);

    useEffect(() => {
        if (!hasStarted) return;

        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + text[currentIndex]);
                setCurrentIndex((prev) => prev + 1);
            }, speed);

            return () => clearTimeout(timeout);
        } else if (onComplete) {
            onComplete();
        }
    }, [currentIndex, text, speed, hasStarted, onComplete]);

    return (
        <div className={className}>
            {displayedText}
            <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block ml-1 w-0.5 h-[1em] bg-current align-middle"
            />
        </div>
    );
}

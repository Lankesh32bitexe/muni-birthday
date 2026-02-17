"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import Link from "next/link";
import { ArrowRight, Timer, CalendarHeart } from "lucide-react";
import { motion } from "framer-motion";

export default function CountdownPage() {
    const [timeSpent, setTimeSpent] = useState({
        years: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    // Set this to her 18th birthday: February 18, 2026.
    // This means she was born on February 18, 2007.
    // The user wants the timer to show "time spent on earth" / "living time".
    // So we calculate from her BIRTH DATE: Feb 18, 2007.
    const birthDate = new Date("2007-02-18T00:00:00").getTime();

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const difference = now - birthDate; // Time elapsed since she was born

            const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365.25)); // Accounting for leap years roughly
            const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            setTimeSpent({ years, days, hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(interval);
    }, [birthDate]);

    // Trigger confetti on load as a celebration of life
    useEffect(() => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => {
            return Math.random() * (max - min) + min;
        };

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            });
        }, 250);
    }, []);

    const TimeUnit = ({ value, label }: { value: number; label: string }) => (
        <div className="flex flex-col items-center mx-2 md:mx-4 mb-6">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 md:p-6 min-w-[80px] md:min-w-[120px] text-center border border-white/20 shadow-lg">
                <span className="text-3xl md:text-5xl font-bold font-mono text-white">
                    {String(value).padStart(2, "0")}
                </span>
            </div>
            <span className="mt-2 text-gray-400 text-xs md:text-sm uppercase tracking-wider">{label}</span>
        </div>
    );

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <div className="text-center z-10 w-full max-w-5xl">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-3xl md:text-5xl font-heading text-romantic-200 mb-2 flex items-center justify-center gap-3">
                        <CalendarHeart className="w-8 h-8 md:w-12 md:h-12 text-romantic-500" />
                        Time Spent Being Wonderful
                    </h1>
                    <p className="text-gray-400 mb-10 text-lg">You have graced this Earth for...</p>
                </motion.div>

                <div className="flex flex-wrap justify-center items-center">
                    <TimeUnit value={timeSpent.years} label="Years" />
                    <TimeUnit value={timeSpent.days} label="Days" />
                    <TimeUnit value={timeSpent.hours} label="Hours" />
                    <TimeUnit value={timeSpent.minutes} label="Minutes" />
                    <TimeUnit value={timeSpent.seconds} label="Seconds" />
                </div>

                <div className="mt-12">
                    <Link
                        href="/secret"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-full transition-all border border-gray-700 hover:border-romantic-500 hover:text-white"
                    >
                        Enter Secret Room
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

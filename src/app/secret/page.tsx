"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, Key } from "lucide-react";
import confetti from "canvas-confetti";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SecretPage() {
    const [password, setPassword] = useState("");
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [error, setError] = useState(false);
    const [revealTimer, setRevealTimer] = useState<number | null>(null);
    const [showGift, setShowGift] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Set the secret password here
    const SECRET_CODE = "forever";

    const handleUnlock = (e: React.FormEvent) => {
        e.preventDefault();
        if (password.toLowerCase() === SECRET_CODE) {
            setIsUnlocked(true);
            setError(false);
            triggerCelebration();
        } else {
            setError(true);
        }
    };

    const triggerCelebration = () => {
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
    };

    useEffect(() => {
        const handleScroll = () => {
            if (isUnlocked && !showGift && revealTimer === null) {
                const scrollValues = window.scrollY;
                if (scrollValues > 100) { // Threshold for scroll
                    startRevealTimer();
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isUnlocked, showGift, revealTimer]);

    const startRevealTimer = () => {
        let count = 3;
        setRevealTimer(count);
        const timer = setInterval(() => {
            count--;
            if (count > 0) {
                setRevealTimer(count);
            } else {
                clearInterval(timer);
                setRevealTimer(null);
                setShowGift(true);
            }
        }, 1000);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
            <AnimatePresence mode="wait">
                {!isUnlocked ? (
                    <motion.div
                        key="lock-screen"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                        className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl text-center space-y-6 shadow-2xl z-20"
                    >
                        <div className="mx-auto w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                            <Lock className="w-8 h-8 text-romantic-300" />
                        </div>

                        <h2 className="text-2xl font-heading text-white">This Page is Locked</h2>
                        <p className="text-gray-400 text-sm">Enter the secret password to unlock your final surprise.</p>

                        <form onSubmit={handleUnlock} className="space-y-4">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Hint: It's 'forever'"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-romantic-500 transition-colors text-center"
                            />

                            {error && (
                                <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-red-400 text-sm"
                                >
                                    Incorrect password. Try again!
                                </motion.p>
                            )}

                            <button
                                type="submit"
                                className="w-full bg-romantic-600 hover:bg-romantic-700 text-white rounded-xl py-3 font-medium transition-colors flex items-center justify-center gap-2"
                            >
                                <Key className="w-4 h-4" />
                                Unlock
                            </button>
                        </form>

                        <div className="pt-4">
                            <Link href="/" className="text-sm text-gray-500 hover:text-white transition-colors">
                                Back to Home
                            </Link>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="unlocked-content"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }} // Wait for exit animation
                        className="max-w-3xl w-full text-center space-y-8 pb-32"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.4 }}
                            className="inline-flex p-4 bg-romantic-500/20 rounded-full mb-8"
                        >
                            <Unlock className="w-12 h-12 text-romantic-300" />
                        </motion.div>

                        <h1 className="text-4xl md:text-6xl font-heading text-transparent bg-clip-text bg-gradient-to-r from-romantic-200 via-white to-romantic-200">
                            You Are My Forever
                        </h1>

                        <div className="prose prose-invert mx-auto bg-black/30 backdrop-blur-md p-8 rounded-2xl border border-white/5">
                            <p className="text-xl leading-relaxed text-gray-200">
                                "I didn't fall on purpose, but I'm glad I did. Because in that fall, I found the one person who was worth catching me."
                                <br /><br />
                                Happy Birthday, my love. This is just the beginning of our story.
                            </p>
                        </div>

                        <div className="pt-12 min-h-[50vh] flex flex-col items-center justify-center">
                            {!showGift && revealTimer === null && (
                                <motion.p
                                    animate={{ y: [0, 10, 0] }}
                                    transition={{ repeat: Infinity, duration: 2 }}
                                    className="text-romantic-400 text-lg mb-8"
                                >
                                    Scroll down for your real gift...
                                </motion.p>
                            )}

                            <AnimatePresence>
                                {revealTimer !== null && (
                                    <motion.div
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 1.5, opacity: 0 }}
                                        className="text-8xl font-bold text-white fixed inset-0 flex items-center justify-center z-50 bg-black/80 backdrop-blur-sm"
                                    >
                                        {revealTimer}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <AnimatePresence>
                                {showGift && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="relative w-full max-w-lg mx-auto bg-gradient-to-br from-romantic-900 to-black p-8 rounded-2xl border border-romantic-500/50 shadow-[0_0_50px_rgba(236,72,153,0.3)] z-40 overflow-hidden"
                                    >
                                        {/* Bokeh Effect Removed per request */}

                                        <div className="relative z-10 space-y-6 w-full flex flex-col items-center">
                                            <h3 className="text-3xl font-heading text-romantic-200">Surprise! ❤️</h3>

                                            <div className="w-full max-w-sm overflow-hidden rounded-xl border-4 border-white/20 shadow-2xl bg-white">
                                                <div className="tenor-gif-embed" data-postid="3162435647008889847" data-share-method="host" data-aspect-ratio="1" data-width="100%">
                                                    <a href="https://tenor.com/view/bubu-dudu-sseeyall-gif-3162435647008889847">Bubu Dudu Sseeyall GIF</a>
                                                    from <a href="https://tenor.com/search/bubu+dudu-gifs">Bubu Dudu GIFs</a>
                                                </div>
                                                <script type="text/javascript" async src="https://tenor.com/embed.js"></script>
                                            </div>

                                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 w-full">
                                                <p className="text-xl text-white">
                                                    Happy Birthday Muni!
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => setShowGift(false)}
                                                className="text-sm text-gray-500 hover:text-white transition-colors"
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <Link href="/" className="inline-block mt-8 text-gray-400 hover:text-white transition-colors">
                            <ArrowLeft className="w-4 h-4 inline mr-2" />
                            Return to start
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

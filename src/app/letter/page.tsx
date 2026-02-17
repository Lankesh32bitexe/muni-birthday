"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Typewriter from "@/components/features/Typewriter";
import { useState } from "react";

const loveLetter = `
HAPPY BIRTHDAY
to the most precious girl I know. Today isn't just about celebrating your birth - it's about celebrating the love, light, and laughter you bring into everyone's life. You're the kind of person whose presence feels like home. Whether it's your warm smile, your caring heart, or the way you listen like you truly feel every word - you make people feel seen, safe, and loved. You're not just beautiful outside, you're a galaxy of softness, strength, and kindness inside. On this special day, I hope you see yourself the way the world sees you a rare soul, full of light and grace. You deserve all the magic this universe has to offer. May this year heal what hurt you, grow what you've planted, and bring you a kind of peace you've never felt before. Keep shining, keep blooming, and keep being unapologetically you. You are loved, deeply - today and always.

Happy Birthday Muni😊🎂❤️💐🎉
`;

export default function LetterPage() {
    const [showButton, setShowButton] = useState(false);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 pt-20">
            <div className="max-w-2xl w-full bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(236,72,153,0.3)] relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 p-8 opacity-20 text-6xl rotate-12">💌</div>

                <div className="relative z-10">
                    <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Back
                    </Link>

                    <div className="prose prose-invert prose-lg max-w-none">
                        <Typewriter
                            text={loveLetter}
                            speed={40}
                            startDelay={500}
                            className="font-subheading text-xl md:text-2xl leading-relaxed text-romantic-100 whitespace-pre-wrap"
                            onComplete={() => setShowButton(true)}
                        />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: showButton ? 1 : 0, y: showButton ? 0 : 20 }}
                        className="mt-12 flex justify-end"
                    >
                        {showButton && (
                            <Link
                                href="/timeline"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all border border-white/20 hover:border-romantic-400"
                            >
                                Our Memories
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

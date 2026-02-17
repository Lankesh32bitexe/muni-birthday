"use client";

import FlipCard from "@/components/features/FlipCard";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Heart, Star, Smile, Sun, Music, Coffee } from "lucide-react";

const reasons = [
    {
        icon: <Heart className="w-12 h-12 text-romantic-400" />,
        text: "\"In a sea of people, my eyes will always search for you.\""
    },
    {
        icon: <Smile className="w-12 h-12 text-romantic-300" />,
        text: "\"Your smile is the only sunrise I need.\""
    },
    {
        icon: <Star className="w-12 h-12 text-yellow-300" />,
        text: "\"You are my favorite thought, my favorite notification, my favorite everything.\""
    },
    {
        icon: <Sun className="w-12 h-12 text-orange-400" />,
        text: "\"Every day with you is a new adventure I never want to end.\""
    },
    {
        icon: <Music className="w-12 h-12 text-purple-400" />,
        text: "\"My heart beats to the rhythm of your laughter.\""
    },
    {
        icon: <Coffee className="w-12 h-12 text-amber-700" />,
        text: "\"Life is beautiful, but you make it a masterpiece.\""
    },
];

export default function ReasonsPage() {
    return (
        <div className="min-h-screen py-20 px-4 md:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
                    <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors order-1 md:order-none">
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Back Home
                    </Link>

                    <div className="text-center order-first md:order-none">
                        <h1 className="text-3xl md:text-5xl font-heading text-romantic-200 mb-8 text-center flex items-center justify-center gap-3">
                            <Heart className="w-8 h-8 md:w-12 md:h-12 text-romantic-500 fill-romantic-500 animate-pulse" />
                            Reasons I Love Muni
                        </h1>
                        <p className="text-gray-400 mt-2">Just a few of the million reasons.</p>
                    </div>

                    <div className="w-24 hidden md:block"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reasons.map((reason, index) => (
                        <FlipCard
                            key={index}
                            front={
                                <div className="flex flex-col items-center gap-4">
                                    {reason.icon}
                                    <span className="text-4xl font-heading text-white/20">#{index + 1}</span>
                                    <span className="text-sm text-gray-400">Tap to reveal</span>
                                </div>
                            }
                            back={
                                <p className="text-center text-lg font-medium text-romantic-50 leading-relaxed">
                                    {reason.text}
                                </p>
                            }
                        />
                    ))}
                </div>

                <div className="text-center mt-20">
                    <Link
                        href="/countdown"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-romantic-600 hover:bg-romantic-700 text-white rounded-full transition-all shadow-[0_0_20px_rgba(219,39,119,0.5)]"
                    >
                        The Big Countdown
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

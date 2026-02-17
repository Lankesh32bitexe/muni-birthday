"use client";

import Timeline from "@/components/features/Timeline";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const memories = [
    {
        date: "May 15, 2024",
        title: "First Meeting",
        description: "The day our eyes met for the first time. The world stopped for a moment, and I knew something special was beginning.",
        image: "/images/memory-01.jpg" // Girl
    },
    {
        date: "June 02, 2024",
        title: "First Call",
        description: "We talked for hours about everything and nothing. Your voice became my favorite sound.",
        image: "/images/boy-01.jpg" // Boy
    },
    {
        date: "August 10, 2024",
        title: "First Trip",
        description: "Our adventure to the mountains. The cold breeze, the warm coffee, and your hand in mine.",
        image: "/images/memory-02.jpg" // Girl
    },
    {
        date: "December 25, 2024",
        title: "Our First Christmas",
        description: "Exchanging gifts, laughter, and the warmth of being together during the holidays.",
        image: "/images/boy-02.jpg" // Boy
    },
];

export default function TimelinePage() {
    return (
        <div className="min-h-screen py-20 px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-heading text-romantic-200 mb-4 animate-float">Our Journey</h1>
                    <p className="text-gray-400">Every moment with you is a treasure.</p>
                </div>

                <Timeline events={memories} />

                <div className="text-center mt-12">
                    <Link
                        href="/gallery"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-romantic-600 hover:bg-romantic-700 text-white rounded-full transition-all shadow-[0_0_20px_rgba(219,39,119,0.5)]"
                    >
                        See Our Photos
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

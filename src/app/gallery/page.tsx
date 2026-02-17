"use client";

import GalleryGrid from "@/components/features/GalleryGrid";
import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";

export default function GalleryPage() {
    return (
        <div className="min-h-screen py-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
                    <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors order-1 md:order-none">
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Back Home
                    </Link>

                    <div className="text-center order-first md:order-none">
                        <h1 className="text-4xl md:text-5xl font-heading text-romantic-200 flex items-center justify-center gap-3">
                            Sweet Memories <Heart className="w-8 h-8 text-romantic-500 fill-current animate-pulse" />
                        </h1>
                        <p className="text-gray-400 mt-2">Freezing time with you.</p>
                    </div>

                    <div className="w-24 hidden md:block"></div> {/* Spacer for alignment */}
                </div>

                <GalleryGrid />

                <div className="text-center mt-16 pb-8">
                    <Link
                        href="/reasons"
                        className="inline-block px-8 py-3 rounded-full border border-romantic-600 text-romantic-300 hover:bg-romantic-600 hover:text-white transition-all shadow-[0_0_15px_rgba(219,39,119,0.3)]"
                    >
                        Why I Love You &rarr;
                    </Link>
                </div>
            </div>
        </div>
    );
}

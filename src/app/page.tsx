"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="space-y-6"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-heading text-transparent bg-clip-text bg-gradient-to-r from-romantic-300 via-romantic-500 to-romantic-700 pb-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Happy Birthday Muni <span className="inline-block animate-pulse-slow">❤️</span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-300 font-light"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          A small world made only for you
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="pt-8"
        >
          <Link
            href="/letter"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-romantic-600 hover:bg-romantic-700 text-white rounded-full text-lg font-medium transition-all shadow-[0_0_20px_rgba(219,39,119,0.5)] hover:shadow-[0_0_30px_rgba(219,39,119,0.7)] hover:scale-105"
          >
            <span>Open Your Surprise</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 animate-pulse-slow" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

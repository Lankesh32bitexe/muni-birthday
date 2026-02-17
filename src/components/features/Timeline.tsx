"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface TimelineEvent {
    date: string;
    title: string;
    description: string;
    image?: string;
}

const TimelineItem = ({ event, index }: { event: TimelineEvent; index: number }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`relative flex items-center justify-between md:justify-normal w-full mb-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
        >
            <div className="order-1 md:w-5/12"></div>

            <div className="z-20 flex items-center order-1 bg-romantic-500 shadow-xl w-8 h-8 rounded-full border-4 border-romantic-200">
                <h1 className="mx-auto font-semibold text-lg text-white">{index + 1}</h1>
            </div>

            <motion.div
                whileHover={{ scale: 1.02 }}
                className={`order-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-xl w-full md:w-5/12 px-6 py-4 ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                    }`}
            >
                <h3 className="mb-1 font-bold text-romantic-300 text-xl font-heading">{event.title}</h3>
                <span className="mb-3 block text-sm text-gray-400">{event.date}</span>
                <p className="text-sm leading-snug tracking-wide text-gray-200 text-opacity-100">
                    {event.description}
                </p>

                {event.image && (
                    <div className="mt-4 relative h-48 w-full rounded-lg overflow-hidden">
                        <div className="absolute inset-0 bg-romantic-900/50 flex items-center justify-center">
                            <span className="text-sm text-gray-400">Image Placeholder</span>
                        </div>
                        <Image src={event.image} alt={event.title} fill className="object-cover object-top" />
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
};

export default function Timeline({ events }: { events: TimelineEvent[] }) {
    return (
        <div className="container mx-auto w-full h-full">
            <div className="relative wrap overflow-hidden p-4 md:p-10 h-full">
                <div className="border-2-2 absolute border-opacity-20 border-gray-700 h-full border left-4 md:left-1/2 ml-[14px] md:ml-[-1px] top-0 border-dashed rounded-full"></div>
                {events.map((event, index) => (
                    <TimelineItem key={index} event={event} index={index} />
                ))}
            </div>
        </div>
    );
}

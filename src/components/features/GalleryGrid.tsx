"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import Image from "next/image";

interface Photo {
    src: string;
    alt: string;
}

// Alternate between 'memory' (girl) and 'boy' images
// 7 of each = 14 total
const photos: Photo[] = Array.from({ length: 14 }).map((_, i) => {
    const isBoy = i % 2 !== 0; // Even index = Girl, Odd index = Boy
    const girlIndex = Math.floor(i / 2) + 1;
    const boyIndex = Math.floor(i / 2) + 1;

    return {
        src: isBoy
            ? `/images/boy-${String(boyIndex).padStart(2, '0')}.jpg`
            : `/images/memory-${String(girlIndex).padStart(2, '0')}.jpg`,
        alt: isBoy ? `Our Best Moments ${boyIndex}` : `Beautiful Memory ${girlIndex}`
    };
});

export default function GalleryGrid() {
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

    return (
        <>
            <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4 p-4">
                {photos.map((photo, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="break-inside-avoid relative group rounded-xl overflow-hidden cursor-pointer"
                        onClick={() => setSelectedPhoto(photo)}
                    >
                        <div className="relative aspect-[3/4] md:aspect-auto w-full group">
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                width={500}
                                height={500}
                                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <ZoomIn className="text-white w-8 h-8" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedPhoto && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedPhoto(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
                    >
                        <button
                            onClick={() => setSelectedPhoto(null)}
                            className="absolute top-4 right-4 text-white hover:text-romantic-300 transition-colors p-2"
                        >
                            <X size={32} />
                        </button>
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center rounded-lg overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={selectedPhoto.src}
                                alt={selectedPhoto.alt}
                                fill
                                className="object-contain"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

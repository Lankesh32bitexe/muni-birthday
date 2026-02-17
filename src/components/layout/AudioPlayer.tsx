"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function AudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Attempt to autoplay on mount
        const playAudio = async () => {
            try {
                if (audioRef.current) {
                    audioRef.current.volume = 0.5;
                    await audioRef.current.play();
                    setIsPlaying(true);
                }
            } catch (err) {
                console.log("Autoplay blocked by browser");
            }
        };

        playAudio();

        // Fallback: Play on ANY user interaction
        const handleInteraction = () => {
            if (audioRef.current && audioRef.current.paused) {
                audioRef.current.play()
                    .then(() => setIsPlaying(true))
                    .catch(() => { });
            }
            // Once played, remove listeners
            ['click', 'scroll', 'keydown', 'touchstart'].forEach(event =>
                window.removeEventListener(event, handleInteraction)
            );
        };

        ['click', 'scroll', 'keydown', 'touchstart'].forEach(event =>
            window.addEventListener(event, handleInteraction)
        );

        return () => {
            ['click', 'scroll', 'keydown', 'touchstart'].forEach(event =>
                window.removeEventListener(event, handleInteraction)
            );
        };
    }, []);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <audio ref={audioRef} src="/audio/background-music.mp3" loop autoPlay />
            <button
                onClick={togglePlay}
                className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white hover:bg-white/20 transition-all shadow-lg animate-pulse-slow active:scale-95"
                title={isPlaying ? "Pause Music" : "Play Music"}
            >
                {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
            </button>
        </div>
    );
}

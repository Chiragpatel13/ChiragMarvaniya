"use client";
import { useEffect, useState, useRef } from 'react';
import { Howl } from 'howler';
import { Music, VolumeX } from 'lucide-react';

export function AudioEngine() {
    const [isPlaying, setIsPlaying] = useState(false);
    const soundRef = useRef(null);

    useEffect(() => {
        // We assume lofi_ambient.mp3 is placed in the public folder.
        soundRef.current = new Howl({
            src: ['/lofi_ambient.mp3'],
            loop: true,
            volume: 0, // Start at 0 for fade in
        });

        return () => {
            if (soundRef.current) {
                soundRef.current.unload();
            }
        };
    }, []);

    const togglePlay = () => {
        if (!soundRef.current) return;

        if (isPlaying) {
            soundRef.current.fade(0.5, 0, 500);
            setTimeout(() => soundRef.current.pause(), 500);
        } else {
            soundRef.current.play();
            soundRef.current.fade(0, 0.5, 500);
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <button
            onClick={togglePlay}
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-full backdrop-blur-md border border-[var(--color-neon-purple)] transition-all duration-300 ${isPlaying ? 'bg-[var(--color-neon-purple)]/20 shadow-[0_0_15px_var(--color-neon-purple)]' : 'bg-black/50 hover:bg-black/80'
                }`}
            aria-label="Toggle Audio"
        >
            {isPlaying ? (
                <Music className="w-6 h-6 text-white animate-pulse" />
            ) : (
                <VolumeX className="w-6 h-6 text-white/50" />
            )}
            {/* Optional: EQ Bars Pulse animation could go here */}
            {isPlaying && (
                <div className="absolute -top-2 -right-2 flex space-x-1">
                    <span className="w-1 h-3 bg-[var(--color-neon-cyan)] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1 h-4 bg-[var(--color-neon-pink)] animate-bounce" style={{ animationDelay: '100ms' }}></span>
                    <span className="w-1 h-2 bg-[var(--color-neon-purple)] animate-bounce" style={{ animationDelay: '200ms' }}></span>
                </div>
            )}
        </button>
    );
}

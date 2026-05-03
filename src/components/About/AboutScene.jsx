"use client";
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Laptop } from 'lucide-react';

export function AboutScene() {
    const bioText = "I'm a Computer Engineering student from Gujarat who builds real-world web applications. I love turning ideas into products that actually work.";
    const [typedBio, setTypedBio] = useState('');
    const [startTypingBio, setStartTypingBio] = useState(false);
    const [bioTypingDone, setBioTypingDone] = useState(false);
    const audioContextRef = useRef(null);

    // Coordinated stagger container
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 }
        }
    };

    // Pill badge springs open with rotation
    const pillVariants = {
        hidden: { opacity: 0, scale: 0.5, y: 50, rotate: -15 },
        visible: {
            opacity: 1, scale: 1, y: 0, rotate: -2,
            transition: { type: "spring", stiffness: 150, damping: 12, mass: 1 }
        }
    };

    // Cards pop up with 3D perspective fold
    const cardVariants = {
        hidden: { opacity: 0, y: 80, scale: 0.9, rotateX: 10 },
        visible: {
            opacity: 1, y: 0, scale: 1, rotateX: 0,
            transition: { type: "spring", stiffness: 120, damping: 15, mass: 1 }
        }
    };

    const tagListVariants = {
        hidden: {},
        visible: {
            transition: { staggerChildren: 0.1, delayChildren: 0.15 }
        }
    };

    const tagVariants = {
        hidden: { opacity: 0, y: 14, scale: 0.94 },
        visible: {
            opacity: 1, y: 0, scale: 1,
            transition: { type: "spring", stiffness: 260, damping: 18 }
        }
    };

    const playTypingClick = () => {
        if (typeof window === 'undefined') return;

        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;

        if (!audioContextRef.current) {
            audioContextRef.current = new AudioContextClass();
        }

        const audioContext = audioContextRef.current;
        if (audioContext.state === 'suspended') {
            audioContext.resume().catch(() => { });
        }
        if (audioContext.state !== 'running') return;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const now = audioContext.currentTime;

        oscillator.type = 'square';
        oscillator.frequency.value = 860 + Math.random() * 220;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.015, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

        oscillator.onended = () => {
            oscillator.disconnect();
            gain.disconnect();
        };

        oscillator.start(now);
        oscillator.stop(now + 0.045);
    };

    useEffect(() => {
        if (!startTypingBio || bioTypingDone) return;

        let timeoutId;
        let charIndex = 0;

        const typeNext = () => {
            charIndex += 1;
            const nextText = bioText.slice(0, charIndex);
            setTypedBio(nextText);

            const addedChar = bioText[charIndex - 1];
            if (addedChar && addedChar.trim()) {
                playTypingClick();
            }

            if (charIndex < bioText.length) {
                timeoutId = setTimeout(typeNext, 24);
            } else {
                setBioTypingDone(true);
            }
        };

        timeoutId = setTimeout(typeNext, 140);

        return () => {
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [startTypingBio, bioTypingDone, bioText]);

    useEffect(() => {
        return () => {
            if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
                audioContextRef.current.close().catch(() => { });
            }
        };
    }, []);

    return (
        <div
            className="relative w-full min-h-screen bg-[#ecdac9] flex flex-col items-center justify-center py-20 px-4 md:px-10 overflow-hidden font-syne"
            style={{ perspective: "1200px" }}
        >
            <motion.div
                className="w-full max-w-5xl flex flex-col items-center gap-6 relative z-10"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {/* Floating Title Badge */}
                <motion.div
                    className="z-20 mb-8"
                    variants={pillVariants}
                >
                    <div className="bg-[#f64330] text-white px-8 py-3 rounded-full border-[3px] border-dashed border-[#ffb03a] shadow-lg">
                        <h2 className="text-3xl md:text-5xl font-bold italic tracking-tight font-orbitron">
                            A little about Me
                        </h2>
                    </div>
                </motion.div>

                <div className="w-full flex flex-col gap-6">
                    {/* Top Blue Card - Profile */}
                    <motion.div
                        className="w-full bg-gradient-to-r from-[#1f4fc8] via-[#285bda] to-[#3268ea] rounded-r-2xl rounded-l-[100px] md:rounded-l-[150px] p-8 md:p-12 flex flex-col md:flex-row items-center md:items-stretch gap-8 text-white relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
                        variants={cardVariants}
                    >
                        <div
                            className="absolute inset-0 opacity-[0.12] pointer-events-none"
                            style={{
                                backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)',
                                backgroundSize: '16px 16px'
                            }}
                        />

                        {/* Left: Logo */}
                        <div className="flex-shrink-0 flex items-center justify-center relative z-10 w-32 h-32 md:w-48 md:h-48 bg-transparent rounded-2xl p-3">
                            <img src="/logo_creator.png" alt="Creator Logo" className="w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]" />
                        </div>

                        {/* Middle: Name & Info */}
                        <div className="flex-1 flex flex-col justify-center text-center md:text-left relative z-10">
                            <h3 className="text-4xl md:text-5xl font-bold mb-2 font-orbitron uppercase tracking-wider">Chirag Marvaniya</h3>
                            <p className="text-xl md:text-2xl italic text-[#fceab7]">Digital Product Developer</p>
                        </div>

                        {/* Right: Stats */}
                        <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center justify-center border-t md:border-t-0 md:border-l border-white/20 pt-6 md:pt-0 pl-0 md:pl-10 mt-6 md:mt-0 relative z-10">
                            <div className="text-center">
                                <h4 className="text-xl font-bold font-orbitron">FULL STACK</h4>
                                <p className="text-xs text-white/80 uppercase tracking-widest mt-1">Tech Expertise</p>
                            </div>
                            <div className="hidden md:block w-px h-12 bg-white/20"></div>
                            <div className="text-center">
                                <h4 className="text-xl font-bold font-orbitron">10+</h4>
                                <p className="text-xs text-white/80 uppercase tracking-widest mt-1">Projects Done</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="w-full bg-[#f2e6d8] border border-black/10 rounded-2xl px-6 md:px-8 py-5 text-[#2a2a2a] shadow-[0_10px_24px_rgba(0,0,0,0.08)]"
                        variants={cardVariants}
                        viewport={{ once: true, amount: 0.6 }}
                        onViewportEnter={() => setStartTypingBio(true)}
                    >
                        <p className="text-base md:text-lg leading-relaxed">
                            {typedBio}
                            {!bioTypingDone && <span className="inline-block w-[1ch] animate-pulse">|</span>}
                        </p>
                    </motion.div>

                    {/* Bottom Row */}
                    <div className="flex flex-col md:flex-row gap-6 w-full">
                        {/* Left Card - Red/Orange (Things I do) */}
                        <motion.div
                            className="flex-1 bg-[#f64330] rounded-3xl p-8 relative shadow-[0_20px_40px_rgba(0,0,0,0.15)] overflow-hidden"
                            variants={cardVariants}
                        >
                            <h3 className="text-3xl font-bold text-white mb-6 font-orbitron italic">Things I do</h3>
                            <p className="text-white/90 text-sm md:text-base mb-4 relative z-10">What I bring to every project</p>
                            <motion.div className="flex flex-wrap gap-3 relative z-10" variants={tagListVariants}>
                                {['Frontend Dev', 'Backend Dev', 'UI/UX Design', 'API Architecture', 'Database Modeling', 'Agile Workflows'].map(skill => (
                                    <motion.span
                                        key={skill}
                                        className="bg-white text-[#f64330] px-4 py-2 rounded-lg font-bold shadow-sm whitespace-nowrap cursor-default"
                                        variants={tagVariants}
                                        whileHover={{ y: -4, boxShadow: '0 8px 18px rgba(0,0,0,0.2)' }}
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </motion.div>
                            <p className="mt-8 text-sm md:text-base text-white font-semibold relative z-10">
                                Currently available for freelance work 🟢
                            </p>
                            <div className="absolute bottom-5 right-5 w-16 h-16 rounded-2xl bg-white/15 border border-white/20 backdrop-blur-sm flex items-center justify-center rotate-[-10deg]">
                                <Laptop className="w-8 h-8 text-white/95" strokeWidth={2.2} />
                            </div>
                        </motion.div>

                        {/* Right Card - Dark Green (Education) */}
                        <motion.div
                            className="flex-1 bg-[#205340] rounded-3xl p-8 md:p-10 relative shadow-[0_20px_40px_rgba(0,0,0,0.15)] overflow-hidden text-white"
                            variants={cardVariants}
                        >
                            <h3 className="text-3xl font-bold mb-6 font-orbitron italic">Education</h3>
                            <div className="space-y-4 relative z-10">
                                <div className="bg-white/10 p-5 rounded-xl backdrop-blur-sm border border-white/20 border-l-2 border-l-[#35d38a] transition-colors">
                                    <h4 className="font-bold text-lg mb-1">B.Tech Computer Engineering</h4>
                                    <p className="text-sm text-white/80">
                                        <a
                                            href="https://www.charusat.ac.in/cspit/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline decoration-white/50 hover:decoration-white"
                                        >
                                            CSPIT Charotar
                                        </a>
                                        {' '}• 2024-27
                                    </p>
                                    <div className="mt-3 text-xs font-mono text-white/90 flex items-center gap-2">
                                        <span>2024</span>
                                        <div className="h-2 flex-1 rounded-full bg-white/20 overflow-hidden">
                                            <div className="h-full w-4/5 bg-[#35d38a]" />
                                        </div>
                                        <span>2027</span>
                                    </div>
                                    <p className="mt-1 text-xs text-white/85">B.Tech ongoing</p>
                                    <span className="inline-block mt-3 bg-[#ffb03a] text-black text-xs font-bold px-3 py-1 rounded">7.36 CGPA</span>
                                </div>
                                <div className="bg-white/10 p-5 rounded-xl backdrop-blur-sm border border-white/20 border-l-2 border-l-[#ffb03a] transition-colors">
                                    <h4 className="font-bold text-lg mb-1">Diploma Computer Engineering</h4>
                                    <p className="text-sm text-white/80">BBIT GTU • 2021-24</p>
                                    <div className="mt-3 text-xs font-mono text-white/90 flex items-center gap-2">
                                        <span>2021</span>
                                        <div className="h-2 flex-1 rounded-full bg-white/20 overflow-hidden">
                                            <div className="h-full w-full bg-[#ffb03a]" />
                                        </div>
                                        <span>2024</span>
                                    </div>
                                    <p className="mt-1 text-xs text-white/85">Diploma complete ✓</p>
                                    <span className="inline-block mt-3 bg-[#ffb03a] text-black text-xs font-bold px-3 py-1 rounded">8.59 CGPA</span>
                                </div>
                            </div>
                            <div className="absolute -top-4 -right-4 text-9xl opacity-90 rotate-[12deg] hidden md:block">
                                🎓
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* Custom CSS for the Star Clip */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .clip-star {
                    clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
                }
            `}} />
        </div>
    );
}

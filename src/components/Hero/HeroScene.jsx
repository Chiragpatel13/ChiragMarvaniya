"use client";
import { useEasterEgg } from '@/hooks/useEasterEgg';
import LiquidChrome from '@/components/UI/LiquidChrome';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, ChevronDown } from 'lucide-react';

export function HeroScene() {
    const { clickCount, isDancing, showToast, handleClick } = useEasterEgg(5);

    const socialLinks = [
        { icon: Mail, url: "mailto:chiragmarvaniya1311@gmail.com" },
        { icon: Phone, url: "tel:+916353173587" },
        { icon: Github, url: "https://github.com/Chiragpatel13" },
        { icon: Linkedin, url: "https://linkedin.com/in/chiragmarvaniya" },
    ];

    return (
        <div className="relative w-full h-full overflow-hidden bg-black">
            <div className="absolute inset-0 z-0">
                <LiquidChrome
                    className="absolute inset-0"
                    baseColor={[0.05, 0.84, 1.0]}
                    speed={0.35}
                    amplitude={0.18}
                    frequencyX={2.8}
                    frequencyY={1.6}
                    interactive={false}
                    aria-hidden="true"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(123,47,255,0.28),transparent_40%),radial-gradient(circle_at_bottom,rgba(255,0,128,0.16),transparent_32%),linear-gradient(180deg,rgba(10,10,26,0.15)_0%,rgba(10,10,26,0.7)_72%,rgba(10,10,26,0.94)_100%)]" />
            </div>

            {/* Background HTML Typography - Layer 0 */}
            <div className="absolute inset-x-0 top-[10vh] md:top-[15vh] z-10 flex flex-col items-center pointer-events-none overflow-hidden pb-32">
                <motion.h1
                    className="text-[20vw] md:text-[16vw] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-[#00d4ff] to-[#7b2fff] opacity-90"
                    style={{ fontFamily: 'var(--font-orbitron)' }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                >
                    CHIRAG
                </motion.h1>
                <motion.h1
                    className="text-[14vw] md:text-[13vw] mt-[-4vw] md:mt-[-6vw] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-[#ff0080] to-[#7b2fff] opacity-90"
                    style={{ fontFamily: 'var(--font-orbitron)' }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    MARVANIYA
                </motion.h1>
            </div>

            {/* User Portrait Image - Placed Between Canvas and UI Layer */}
            <div className="absolute inset-x-0 bottom-0 z-[25] flex justify-center pointer-events-none">
                <motion.div
                    className="relative inline-flex"
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1, rotateZ: isDancing ? [0, -5, 5, -5, 0] : 0, transition: { rotateZ: { repeat: isDancing ? Infinity : 0, duration: 0.5 } } }}
                    transition={{ duration: 1, delay: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <motion.img
                        src="/Myphoto.png"
                        alt="Chirag Marvaniya"
                        className="relative h-[90vh] md:h-[95vh] object-contain object-bottom origin-bottom pointer-events-auto [filter:drop-shadow(0_0_12px_rgba(255,255,255,0.8))_drop-shadow(0_0_25px_rgba(255,255,255,0.4))]"
                        onClick={handleClick}
                    />
                </motion.div>
            </div>

            {/* HTML Overlay layer - Layer 2 (Above canvas for interaction/subtext) */}
            <div className="absolute inset-0 z-30 flex flex-col justify-end pb-[10vh] md:pb-[15vh] px-6 md:px-20 pointer-events-none">
                <div className="flex flex-col md:flex-row justify-between items-end w-full">

                    {/* Left Side Info */}
                    <div className="max-w-md w-full mb-4 md:mb-0">
                        <motion.p
                            className="text-sm md:text-xl text-white/90 font-syne mb-6 md:mb-6 text-center md:text-left drop-shadow-md"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5, duration: 1 }}
                        >
                            What makes my development unique is the combination of technical expertise and a distinct visual design sense.
                        </motion.p>

                        {/* Social Icons */}
                        <motion.div
                            className="flex gap-3 md:gap-4 justify-center md:justify-start pointer-events-auto"
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 1 } }
                            }}
                        >
                            {socialLinks.map((link, i) => (
                                <motion.a
                                    key={i}
                                    href={link.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    variants={{
                                        hidden: { opacity: 0, scale: 0 },
                                        visible: { opacity: 1, scale: 1, transition: { type: 'spring' } }
                                    }}
                                    className="p-3 md:p-3 rounded-full bg-black/50 md:bg-black backdrop-blur-sm border border-white/20 hover:border-[#00d4ff] hover:shadow-[0_0_15px_#00d4ff] transition-all"
                                >
                                    <link.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right Side Info */}
                    <div className="max-w-sm w-full text-right hidden md:block">
                        <motion.p
                            className="text-sm md:text-base text-white/60 font-syne"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8, duration: 1 }}
                        >
                            Immerse yourself in a world where each line of code tells a tale, capturing the beauty of the ordinary and the extraordinary. Full-Stack Web Developer.
                        </motion.p>
                    </div>

                </div>
            </div>

            {/* Easter Egg UI Hint */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2 z-40 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${i < clickCount ? 'bg-[#ff0080] shadow-[0_0_10px_#ff0080]' : 'bg-white/20'}`}
                    />
                ))}
            </div>

            {/* Easter Egg Toast */}
            {showToast && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-20 left-1/2 -translate-x-1/2 bg-[#ff0080]/20 border border-[#ff0080] text-[#ff0080] px-6 py-3 rounded-full backdrop-blur-md z-40"
                >
                    🎉 Easter Egg Found!
                </motion.div>
            )}

            {/* Scroll Down CTA */}
            <motion.div
                className="absolute bottom-6 right-8 md:right-20 z-40 pointer-events-none"
                animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <div className="p-4 rounded-full border border-white/20 bg-black/50 backdrop-blur">
                    <ChevronDown className="w-6 h-6 text-[#00d4ff]" />
                </div>
            </motion.div>

        </div>
    );
}

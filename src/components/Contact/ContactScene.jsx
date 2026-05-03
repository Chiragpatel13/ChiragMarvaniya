"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Download, ArrowUpRight, MoveRight } from 'lucide-react';
import { useRef } from 'react';

const MARQUEE_ITEMS = [
    "AVAILABLE FOR WORK",
    "OPEN TO COLLABORATE",
    "LET'S BUILD SOMETHING",
    "FULL‑STACK DEVELOPER",
    "BASED IN INDIA",
];

const socials = [
    { icon: Mail, label: "Email", value: "chiragmarvaniya1311@gmail.com", href: "mailto:chiragmarvaniya1311@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91 63531 73587", href: "tel:+916353173587" },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/chiragmarvaniya", href: "https://www.linkedin.com/in/chiragmarvaniya" },
    { icon: Github, label: "GitHub", value: "github.com/Chiragpatel13", href: "https://github.com/Chiragpatel13" },
];

/* ─── Inline font styles ─────────────────────────────────────────── */
const syneBase = { fontFamily: "'Syne', var(--font-syne), sans-serif" };
const syneLabel = { ...syneBase, fontSize: "10px", letterSpacing: "0.28em", fontWeight: 700, textTransform: "uppercase" };
const syneValue = { ...syneBase, fontSize: "15px", fontWeight: 500, letterSpacing: "0.01em" };
const syneSmall = { ...syneBase, fontSize: "11px", letterSpacing: "0.2em", fontWeight: 700, textTransform: "uppercase" };

/* ─── Animated Marquee ───────────────────────────────────────────── */
function MarqueeTrack() {
    const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
    return (
        <div className="relative w-full overflow-hidden border-y border-white/10 py-5">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#050d18] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#050d18] to-transparent" />
            <motion.div
                className="flex gap-16 whitespace-nowrap w-max"
                animate={{ x: ["0%", "-33.333%"] }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            >
                {repeated.map((item, i) => (
                    <div key={i} className="flex items-center gap-16">
                        <span style={{ ...syneLabel, color: "rgba(255,255,255,0.35)" }}>
                            {item}
                        </span>
                        <span style={{ color: "#7b2fff", fontSize: "18px", fontWeight: 700 }}>✦</span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

/* ─── Main Section ───────────────────────────────────────────────── */
export function ContactScene() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
    const headlineY = useTransform(scrollYProgress, [0, 1], [80, 0]);
    const headlineOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

    return (
        <section
            ref={sectionRef}
            id="contact"
            style={syneBase}
            className="relative w-full min-h-screen bg-[#050d18] flex flex-col justify-between overflow-hidden pt-10 md:pt-14"
        >
            {/* ── Ambient glows ── */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full"
                    style={{ background: "radial-gradient(circle, #7b2fff 0%, transparent 65%)" }}
                />
                <div
                    className="absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full opacity-10"
                    style={{ background: "radial-gradient(circle, #00d4ff 0%, transparent 65%)" }}
                />
            </div>

            {/* ── Section label ── */}
            <div className="relative z-10 px-8 md:px-16">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ ...syneLabel, color: "rgba(255,255,255,0.25)", marginBottom: "2rem" }}
                >
                    06 — Get In Touch
                </motion.p>
            </div>

            {/* ── Giant Headline ── */}
            <div className="relative z-10 px-4 sm:px-6 md:px-12">
                <motion.h2
                    className="text-[12vw] sm:text-[10vw] md:text-[8rem] lg:text-[9rem] font-[800] leading-[0.9] tracking-[-0.03em]"
                    style={{
                        ...syneBase,
                        y: headlineY,
                        opacity: headlineOpacity,
                    }}
                >
                    <span style={{ color: "#fff" }}>Let's build</span>
                    <br />
                    <span style={{
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundImage: "linear-gradient(90deg, #7b2fff, #c084fc, #00d4ff)",
                        backgroundClip: "text",
                        display: "inline-block",
                        paddingRight: "4px",
                    }}>
                        something
                    </span>
                    <br />
                    <span style={{ color: "rgba(255,255,255,0.15)" }}>great.</span>
                </motion.h2>
            </div>

            {/* ── Marquee ── */}
            <div className="relative z-10 mt-12 md:mt-16">
                <MarqueeTrack />
            </div>

            {/* ── Bottom Contact Rail ── */}
            <div className="relative z-10 px-8 md:px-16 py-12 md:py-16">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12">

                    {/* Left — social grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-9">
                        {socials.map(({ icon: Icon, label, value, href }, idx) => (
                            <motion.a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.08 }}
                                viewport={{ once: true }}
                                whileHover={{ x: 5 }}
                                className="group flex flex-col gap-2"
                                style={{ cursor: "pointer" }}
                            >
                                {/* Label row */}
                                <span style={{ ...syneLabel, color: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", gap: "6px" }}>
                                    <Icon style={{ width: "11px", height: "11px", flexShrink: 0 }} />
                                    {label}
                                </span>
                                {/* Value row */}
                                <span
                                    style={{ ...syneValue, color: "rgba(255,255,255,0.65)", display: "flex", alignItems: "center", gap: "6px", transition: "color 0.2s" }}
                                    className="group-hover:!text-white"
                                >
                                    {value}
                                    <ArrowUpRight
                                        style={{ width: "13px", height: "13px", flexShrink: 0, transition: "opacity 0.2s, transform 0.2s" }}
                                        className="opacity-0 group-hover:opacity-60 -translate-y-0.5 group-hover:translate-y-0"
                                    />
                                </span>
                            </motion.a>
                        ))}
                    </div>

                    {/* Right — CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">

                        {/* Resume */}
                        <motion.a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noreferrer"
                            download="Chirag_Marvaniya_Resume.pdf"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            style={{
                                ...syneSmall,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                gap: "10px",
                                padding: "18px 32px",
                                borderRadius: "16px",
                                border: "1px solid rgba(255,255,255,0.12)",
                                background: "rgba(255,255,255,0.04)",
                                color: "rgba(255,255,255,0.55)",
                                backdropFilter: "blur(8px)",
                                transition: "all 0.2s",
                                textDecoration: "none",
                            }}
                            className="hover:!border-white/40 hover:!bg-white/10 hover:!text-white"
                        >
                            <Download style={{ width: "15px", height: "15px" }} />
                            Resume
                        </motion.a>

                        {/* Say Hello */}
                        <motion.a
                            href="mailto:chiragmarvaniya1311@gmail.com"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            style={{
                                ...syneSmall,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                gap: "10px",
                                padding: "18px 40px",
                                borderRadius: "16px",
                                position: "relative",
                                color: "#fff",
                                overflow: "hidden",
                                textDecoration: "none",
                            }}
                        >
                            <span
                                style={{
                                    position: "absolute", inset: 0,
                                    background: "linear-gradient(90deg, #7b2fff, #00d4ff)",
                                }}
                            />
                            <span style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: "10px" }}>
                                Say Hello
                                <MoveRight style={{ width: "16px", height: "16px" }} />
                            </span>
                        </motion.a>

                    </div>
                </div>

                {/* Footer */}
                <div
                    style={{ ...syneLabel, letterSpacing: "0.15em" }}
                    className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4"
                >
                    <span style={{ color: "rgba(255,255,255,0.18)" }}>© 2026 CHIRAG MARVANIYA. ALL RIGHTS RESERVED.</span>
                    <span style={{ color: "rgba(255,255,255,0.15)" }}>DESIGNED & BUILT WITH NEXT.JS + FRAMER MOTION</span>
                </div>
            </div>
        </section>
    );
}

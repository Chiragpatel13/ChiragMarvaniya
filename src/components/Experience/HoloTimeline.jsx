"use client";
import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Ironman3D } from '../Hero/Ironman3D';
import { OrbitControls, Box } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';

function HoloWall() {
    return (
        <group position={[0, 0, -2]}>
            {/* Back glowing wall */}
            <mesh>
                <planeGeometry args={[10, 10]} />
                <meshBasicMaterial color="#00d4ff" transparent opacity={0.1} />
            </mesh>
            {/* Grid lines for wall */}
            <gridHelper args={[10, 20, '#00d4ff', '#00d4ff']} rotation={[Math.PI / 2, 0, 0]} material-transparent material-opacity={0.3} />
        </group>
    );
}

export function HoloTimeline() {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    // SVG Line drawing progress
    const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

    return (
        <div ref={containerRef} className="relative w-full min-h-screen bg-[var(--color-deep-black)] flex flex-col md:flex-row items-center justify-center p-4 py-20">

            {/* 3D Hologram Area */}
            <div className="w-full md:w-5/12 h-[40vh] md:h-[80vh] relative mt-10 md:mt-0 order-2 md:order-1">
                <Canvas camera={{ position: [-3, 2, 5], fov: 45 }} dpr={1}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} color="#00d4ff" />

                    <HoloWall />
                    <Ironman3D pose="idle" />

                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
                </Canvas>

                {/* OPEN TO WORK Badge */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 md:left-4 md:translate-x-0 bg-black/60 backdrop-blur border border-[#00ff44]/50 text-[#00ff44] px-4 py-2 rounded-full font-orbitron text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(0,255,68,0.2)]">
                    <span className="w-2 h-2 rounded-full bg-[#00ff44] animate-pulse"></span>
                    OPEN_TO_WORK
                </div>
            </div>

            {/* Timeline Area */}
            <div className="w-full md:w-1/2 relative min-h-[60vh] flex items-center order-1 md:order-2">
                <div className="relative pl-10">

                    {/* Animated SVG Line */}
                    <svg className="absolute top-0 left-0 w-8 h-full object-cover overflow-visible z-0">
                        <motion.line
                            x1="16" y1="0" x2="16" y2="100%"
                            stroke="#00d4ff"
                            strokeWidth="2"
                            strokeDasharray="1 1"
                            className="drop-shadow-[0_0_8px_#00d4ff]"
                        />
                        {/* The drew line */}
                        <motion.line
                            x1="16" y1="0" x2="16" y2="100%"
                            stroke="#ff0080"
                            strokeWidth="4"
                            style={{ pathLength }}
                            className="drop-shadow-[0_0_12px_#ff0080]"
                        />
                    </svg>

                    {/* Timeline Node */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10 bg-[#0a0a1a]/80 backdrop-blur-md border hover:border-[#ff0080] border-[#00d4ff]/30 p-6 rounded-xl shadow-[0_0_30px_rgba(0,212,255,0.1)] transition-colors group"
                    >
                        {/* Node Dot on the SVG line */}
                        <div className="absolute top-8 -left-10 w-4 h-4 rounded-full bg-[#0a0a1a] border-4 border-[#ff0080] shadow-[0_0_10px_#ff0080] group-hover:scale-150 transition-transform"></div>

                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                            <h3 className="text-2xl font-orbitron text-white">Freelance Web Developer</h3>
                            <span className="text-[#00d4ff] font-syne text-sm mt-2 md:mt-0">2025 – Present</span>
                        </div>

                        <p className="text-white/50 font-syne text-sm mb-6 flex items-center gap-2">
                            <span className="text-[#ff0080]">📍</span> Gandhinagar, Gujarat
                        </p>

                        <ul className="space-y-3 font-syne text-white/80">
                            <motion.li
                                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }}
                                className="flex items-start gap-3"
                            >
                                <span className="text-[#00d4ff] mt-1">◆</span>
                                <span className="border-r-2 border-transparent hover:border-white w-[max-content] animate-pulse">Developed ISR LIMS for real client</span>
                            </motion.li>
                            <motion.li
                                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }}
                                className="flex items-start gap-3"
                            >
                                <span className="text-[#00d4ff] mt-1">◆</span>
                                <span>Next.js + React + Node.js + PostgreSQL</span>
                            </motion.li>
                            <motion.li
                                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 }}
                                className="flex items-start gap-3"
                            >
                                <span className="text-[#00d4ff] mt-1">◆</span>
                                <span>Role-based auth · Responsive UI · RESTful APIs</span>
                            </motion.li>
                        </ul>
                    </motion.div>

                </div>
            </div>

        </div>
    );
}

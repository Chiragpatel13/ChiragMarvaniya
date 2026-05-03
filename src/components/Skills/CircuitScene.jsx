"use client";
import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const chipsData = [
    { id: "React.js", glow: "#00d4ff", pos: [-2, 0.1, -2] },
    { id: "Next.js", glow: "#7b2fff", pos: [0, 0.1, -2] },
    { id: "Node.js", glow: "#00ff00", pos: [2, 0.1, -2] },
    { id: "PostgreSQL", glow: "#0055ff", pos: [-2, 0.1, 0] },
    { id: "MongoDB", glow: "#32cd32", pos: [0, 0.1, 0] },
    { id: "Tailwind", glow: "#00d4ff", pos: [2, 0.1, 0] },
    { id: "JWT Auth", glow: "#ff0080", pos: [-2, 0.1, 2] },
    { id: "REST APIs", glow: "#ffffff", pos: [0, 0.1, 2] },
    { id: "AWS Basics", glow: "#ffa500", pos: [2, 0.1, 2] },
    { id: "Git", glow: "#ff0000", pos: [-3, 0.1, -1] },
    { id: "Express.js", glow: "#ffff00", pos: [3, 0.1, -1] },
    { id: "TypeScript", glow: "#00d4ff", pos: [0, 0.1, 3.5] }
];

const progressData = [
    ["React.js", 85], ["Next.js", 80], ["Node.js", 75],
    ["PostgreSQL", 70], ["MongoDB", 65], ["Tailwind CSS", 90],
    ["REST APIs", 85], ["Git", 80]
];

function IC_Chip({ id, glow, pos }) {
    const [hovered, setHover] = useState(false);
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = pos[1] + (hovered ? 0.2 : 0) + Math.sin(state.clock.elapsedTime * 2 + pos[0]) * 0.05;
        }
    });

    return (
        <group position={pos} ref={meshRef} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
            <mesh>
                <boxGeometry args={[1.2, 0.2, 1.2]} />
                <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Glow highlight */}
            <mesh position={[0, 0.11, 0]}>
                <planeGeometry args={[1, 1]} />
                <meshBasicMaterial color={glow} transparent opacity={hovered ? 0.8 : 0.2} />
            </mesh>
            {/* 3D Text */}
            <Text
                position={[0, 0.15, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                fontSize={0.2}
                color={hovered ? '#fff' : glow}
                anchorX="center"
                anchorY="middle"
                font="https://fonts.gstatic.com/s/orbitron/v25/y0R0NzQiYvq8F9HhXw-T_A.woff"
            >
                {id}
            </Text>
        </group>
    );
}

function PCB_Board() {
    const gridHelperRef = useRef();

    useFrame((state) => {
        if (gridHelperRef.current) {
            // Pulse grid trace slightly
            gridHelperRef.current.material.opacity = 0.5 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
        }
    });

    return (
        <group>
            {/* Base plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[10, 10]} />
                <meshStandardMaterial color="#051005" metalness={0.5} roughness={0.8} />
            </mesh>
            {/* Emissive Traces (Grid representation) */}
            <gridHelper ref={gridHelperRef} args={[10, 20, '#00ff44', '#00ff44']} position={[0, 0.01, 0]} />

            {chipsData.map((chip, idx) => (
                <IC_Chip key={idx} {...chip} />
            ))}
        </group>
    );
}

export function CircuitScene() {
    return (
        <div className="relative w-full min-h-screen bg-[var(--color-deep-black)] flex flex-col md:flex-row items-center justify-between p-4 md:p-12">

            {/* 3D PCB Board Area */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-[80vh] relative rounded-2xl overflow-hidden border border-[#00ff44]/30 shadow-[0_0_30px_rgba(0,255,68,0.1)]">
                <Canvas camera={{ position: [0, 5, 5], fov: 50 }}>
                    <ambientLight intensity={0.4} />
                    <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" />
                    <pointLight position={[0, 2, 0]} intensity={2} color="#00ff44" distance={10} />

                    <PCB_Board />
                    <OrbitControls
                        enableZoom={false}
                        maxPolarAngle={Math.PI / 2.2}
                        minPolarAngle={Math.PI / 4}
                        autoRotate
                        autoRotateSpeed={0.5}
                    />
                </Canvas>

                <div className="absolute inset-0 pointer-events-none rounded-2xl shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] z-10"></div>
                <div className="absolute top-4 left-4 z-20 text-[#00ff44] font-orbitron text-sm tracking-widest border border-[#00ff44]/50 px-3 py-1 bg-[#000]/50 backdrop-blur-md rounded">
                    PCB_SKILLS_MATRIX_v1.0
                </div>
            </div>

            {/* Progress Bars Area */}
            <div className="w-full md:w-5/12 mt-10 md:mt-0 space-y-6">
                <h2 className="text-4xl font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-[#00ff44] to-[#00d4ff] mb-8">
                    TECHNICAL_ARSENAL
                </h2>

                <div className="space-y-6">
                    {progressData.map(([skill, percentage], idx) => (
                        <div key={idx} className="relative">
                            <div className="flex justify-between text-sm font-syne mb-2 text-white/80">
                                <span className="tracking-wider">{skill}</span>
                                <span className="text-[#00d4ff] font-orbitron">{percentage}%</span>
                            </div>

                            <div className="h-3 w-full bg-[#111] rounded-full overflow-hidden border border-white/10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${percentage}%` }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 1.5, delay: idx * 0.1, ease: 'easeOut' }}
                                    className="h-full rounded-full relative"
                                    style={{
                                        background: `linear-gradient(90deg, #00d4ff ${percentage - 20}%, #ff0080 100%)`,
                                        boxShadow: '0 0 10px #00d4ff'
                                    }}
                                >
                                    {/* Scanline Sweep Effect */}
                                    <motion.div
                                        animate={{ x: ['-100%', '200%'] }}
                                        transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                                        className="absolute top-0 left-0 w-1/2 h-full bg-white/30 skew-x-[-20deg]"
                                    />
                                </motion.div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}

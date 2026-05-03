"use client";
import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Plane, Text, Html } from '@react-three/drei';
import { useGraph } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, useScroll, useTransform } from 'framer-motion';

import { useGLTF } from '@react-three/drei';
import { SkeletonUtils } from 'three-stdlib';

// A specialized walking Ironman version tailored for this scene to match the spec
function WalkingRobot({ scrollProgress }) {
    const groupRef = useRef();

    const { scene } = useGLTF('/ironman_mua3.glb');
    const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
    const { nodes, materials } = useGraph(clone);

    useFrame((state) => {
        // scrollProgress goes 0 to 1
        const t = scrollProgress.get(); // Get motion value
        const walkCycle = t * Math.PI * 20; // 10 steps total

        // Move forward (Z-axis)
        if (groupRef.current) {
            groupRef.current.position.z = -t * 40; // Travel 40 units

            // Basic bobbing to simulate walking
            groupRef.current.position.y = Math.abs(Math.sin(walkCycle * 2)) * 0.2;

            // Basic swaying to simulate walking
            groupRef.current.rotation.z = Math.sin(walkCycle) * 0.05;
            groupRef.current.rotation.y = Math.sin(walkCycle) * 0.1;
        }
    });

    return (
        <group ref={groupRef} position={[0, 0, 0]}>
            <group scale={0.02}>
                <primitive object={nodes._rootJoint} />
                <skinnedMesh geometry={nodes.Object_6.geometry} material={materials.model_1_submesh_0} skeleton={nodes.Object_6.skeleton} />
                <skinnedMesh geometry={nodes.Object_8.geometry} material={materials.model_1_submesh_1} skeleton={nodes.Object_8.skeleton} />
                <skinnedMesh geometry={nodes.Object_10.geometry} material={materials.model_1_submesh_2} skeleton={nodes.Object_10.skeleton} />
                <skinnedMesh geometry={nodes.Object_12.geometry} material={materials.model_1_submesh_3} skeleton={nodes.Object_12.skeleton} />
                <skinnedMesh geometry={nodes.Object_14.geometry} material={materials.model_1_submesh_4} skeleton={nodes.Object_14.skeleton} />
                <skinnedMesh geometry={nodes.Object_16.geometry} material={materials.model_1_submesh_5} skeleton={nodes.Object_16.skeleton} />
                <skinnedMesh geometry={nodes.Object_18.geometry} material={materials.model_1_submesh_6} skeleton={nodes.Object_18.skeleton} />
                <skinnedMesh geometry={nodes.Object_20.geometry} material={materials.model_2_submesh_0} skeleton={nodes.Object_20.skeleton} />
                <skinnedMesh geometry={nodes.Object_22.geometry} material={materials.model_3_submesh_0} skeleton={nodes.Object_22.skeleton} />
                <skinnedMesh geometry={nodes.Object_24.geometry} material={materials.model_4_submesh_0} skeleton={nodes.Object_24.skeleton} />
                <skinnedMesh geometry={nodes.Object_26.geometry} material={materials.model_5_submesh_0} skeleton={nodes.Object_26.skeleton} />
                <skinnedMesh geometry={nodes.Object_28.geometry} material={materials.model_6_submesh_0} skeleton={nodes.Object_28.skeleton} />
                <skinnedMesh geometry={nodes.Object_30.geometry} material={materials.model_7_submesh_0} skeleton={nodes.Object_30.skeleton} />
            </group>
        </group>
    );
}

useGLTF.preload('/ironman_mua3.glb');

function CityEnvironment({ scrollProgress }) {
    useFrame((state) => {
        // Camera follows robot
        const t = scrollProgress.get();
        const robotZ = -t * 40;
        state.camera.position.set(0, 3, robotZ + 8);
        state.camera.lookAt(0, 1, robotZ - 5);
    });

    return (
        <group>
            <fogExp2 attach="fog" args={['#2a0a4a', 0.05]} />

            {/* Wet Road */}
            <Plane args={[20, 100]} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -40]}>
                <meshStandardMaterial color="#0a0a1a" roughness={0.1} metalness={0.8} />
            </Plane>

            {/* City Buildings */}
            {/* Building 1: ISR LIMS (Spawn at Z: -15) */}
            <Building
                position={[-5, 4, -15]}
                color="#00d4ff"
                title="ISR LIMS"
                stack={["Next.js", "React", "Node.js", "PostgreSQL", "Tailwind CSS"]}
                desc="Role-based dashboards · RESTful APIs · Secure Auth · Sample Tracking"
                scrollProgress={scrollProgress}
                triggerZ={-15}
            />

            {/* Building 2: Green Community (Spawn at Z: -35) */}
            <Building
                position={[5, 4, -35]}
                color="#00ff88"
                title="GREEN COMMUNITY"
                stack={["Next.js", "React", "MongoDB", "Node.js", "Tailwind CSS"]}
                desc="Carbon footprint tracker · Community dashboard · Real-time chat"
                scrollProgress={scrollProgress}
                triggerZ={-35}
            />
        </group>
    );
}

function Building({ position, color, title, stack, desc, scrollProgress, triggerZ }) {
    const [active, setActive] = useState(false);

    useFrame(() => {
        const robotZ = -scrollProgress.get() * 40;
        // Active when robot is within 10 units of the building's Z position
        setActive(Math.abs(robotZ - triggerZ) < 10);
    });

    return (
        <group position={position}>
            {/* Building Mesh */}
            <Box args={[4, 8, 4]}>
                <meshStandardMaterial color="#050510" roughness={0.9} />
            </Box>
            <Box args={[4.2, 0.2, 4.2]} position={[0, 4, 0]}>
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
            </Box>

            {/* HTML Billboard popping up when nearby */}
            {active && (
                <Html position={[0, 5, 2]} center transform sprite zIndexRange={[100, 0]}>
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`w-80 p-6 rounded-xl border-2 bg-black/80 backdrop-blur pointer-events-auto shadow-[0_0_30px_#000]`}
                        style={{ borderColor: color }}
                    >
                        <h3 className="text-2xl font-orbitron mb-2" style={{ color: color }}>{title}</h3>
                        <p className="font-syne text-sm text-white/80 mb-4">{desc}</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {stack.map(s => (
                                <span key={s} className="px-2 py-1 text-xs font-mono bg-white/10 rounded">{s}</span>
                            ))}
                        </div>
                        <div className="flex gap-4">
                            <a href="#" className={`flex-1 text-center py-2 rounded-full border border-white/20 hover:border-white transition-colors`} style={{ color }}>GitHub</a>
                            <a href="#" className={`flex-1 text-center py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors`} style={{ color }}>Live</a>
                        </div>
                    </motion.div>
                </Html>
            )}
        </group>
    );
}

export function CyberpunkCity() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <div ref={containerRef} className="relative w-full h-[300vh] bg-[#2a0a4a]">
            {/* Sticky container for the Canvas so it stays while we scroll the 300vh */}
            <div className="sticky top-0 w-full h-screen overflow-hidden">
                <Canvas dpr={1}>
                    <ambientLight intensity={0.2} />
                    <directionalLight position={[0, 10, -10]} intensity={2} color="#ff0080" />

                    <CityEnvironment scrollProgress={scrollYProgress} />
                    <WalkingRobot scrollProgress={scrollYProgress} />
                </Canvas>

                {/* Helper overlay */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center text-white/50 pointer-events-none">
                    <p className="font-orbitron tracking-widest uppercase text-sm animate-pulse">Scroll to drive forward</p>
                </div>
            </div>
        </div>
    );
}

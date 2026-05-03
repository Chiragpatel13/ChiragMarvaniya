"use client";
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Edges } from '@react-three/drei';
import * as THREE from 'three';

export function Robot3D({ isDancing, onClick, pose = 'idle' }) {
    const groupRef = useRef();
    const visorRef = useRef();
    const leftArmRef = useRef();
    const rightArmRef = useRef();
    const bodyRef = useRef();

    // Basic materials
    const mainMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1a1a2e', roughness: 0.2, metalness: 0.8 }), []);
    const neonMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#00d4ff', emissive: '#00d4ff', emissiveIntensity: 2 }), []);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();

        if (!isDancing) {
            // Idle Animation: Hover Breathe + Visor Glow Pulse
            if (groupRef.current) {
                groupRef.current.position.y = Math.sin(t * 2) * 0.1;
            }
            if (visorRef.current) {
                visorRef.current.material.emissiveIntensity = 1 + Math.sin(t * 4) * 0.5;
            }
            // Reset arms if they were dancing
            if (leftArmRef.current) {
                leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, 0.1);
                leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, Math.PI / 8, 0.1);
            }
            if (rightArmRef.current) {
                rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, 0.1);
                rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -Math.PI / 8, 0.1);
            }
            if (bodyRef.current) {
                bodyRef.current.rotation.y = THREE.MathUtils.lerp(bodyRef.current.rotation.y, 0, 0.1);
            }
        } else if (pose === 'sit') {
            if (groupRef.current) {
                groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -0.5, 0.05);
            }
            if (leftArmRef.current) {
                leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, Math.PI / 4, 0.05);
                leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0, 0.05);
            }
            if (rightArmRef.current) {
                rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, Math.PI / 4, 0.05);
                rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0, 0.05);
            }
            // Assuming legs would fold, but we didn't add refs to legs. We'll leave legs static for now or just drop the body.
        } else if (pose === 'wave') {
            if (groupRef.current) {
                groupRef.current.position.y = Math.sin(t * 2) * 0.1;
            }
            if (rightArmRef.current) {
                rightArmRef.current.rotation.z = -Math.PI / 1.5;
                rightArmRef.current.rotation.x = Math.sin(t * 8) * 0.5; // sway LR effect due to rotated axis
            }
            if (leftArmRef.current) {
                leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, 0.1);
                leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, Math.PI / 8, 0.1);
            }
        } else {
            // Easter Egg Dance Animation
            if (groupRef.current) {
                // Hop
                groupRef.current.position.y = Math.abs(Math.sin(t * 10)) * 0.5;
            }
            if (bodyRef.current) {
                // Wiggle
                bodyRef.current.rotation.y = Math.sin(t * 15) * 0.5;
            }
            if (leftArmRef.current) {
                // Wave
                leftArmRef.current.rotation.x = Math.sin(t * 10) * Math.PI / 2;
                leftArmRef.current.rotation.z = Math.PI / 2; // Arms raised
            }
            if (rightArmRef.current) {
                // Wave alternate
                rightArmRef.current.rotation.x = Math.cos(t * 10) * Math.PI / 2;
                rightArmRef.current.rotation.z = -Math.PI / 2; // Arms raised
            }
        }
    });

    return (
        <group ref={groupRef} onClick={onClick} className="cursor-pointer">
            {/* Head */}
            <group position={[0, 1.2, 0]}>
                <RoundedBox args={[0.8, 0.8, 0.8]} radius={0.1} smoothness={4} material={mainMaterial}>
                    <Edges scale={1} threshold={15} color="#7b2fff" />
                </RoundedBox>
                {/* Visor */}
                <mesh ref={visorRef} position={[0, 0.1, 0.41]}>
                    <planeGeometry args={[0.5, 0.2]} />
                    <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} toneMapped={false} />
                </mesh>
            </group>

            {/* Body */}
            <group ref={bodyRef}>
                <mesh position={[0, 0, 0]} material={mainMaterial}>
                    <boxGeometry args={[1, 1.2, 0.8]} />
                    <Edges scale={1} threshold={15} color="#00d4ff" />
                </mesh>

                {/* Left Arm */}
                <mesh ref={leftArmRef} position={[-0.7, 0.3, 0]} rotation={[0, 0, Math.PI / 8]} material={mainMaterial}>
                    <cylinderGeometry args={[0.15, 0.15, 0.8, 16]} />
                    {/* offset origin for rotation */}
                    <group position={[0, -0.4, 0]} />
                </mesh>

                {/* Right Arm */}
                <mesh ref={rightArmRef} position={[0.7, 0.3, 0]} rotation={[0, 0, -Math.PI / 8]} material={mainMaterial}>
                    <cylinderGeometry args={[0.15, 0.15, 0.8, 16]} />
                    <group position={[0, -0.4, 0]} />
                </mesh>
            </group>

            {/* Legs (Static for now in idle) */}
            <group position={[0, -0.9, 0]}>
                <mesh position={[-0.25, 0, 0]} material={mainMaterial}>
                    <cylinderGeometry args={[0.15, 0.15, 0.6, 16]} />
                </mesh>
                <mesh position={[0.25, 0, 0]} material={mainMaterial}>
                    <cylinderGeometry args={[0.15, 0.15, 0.6, 16]} />
                </mesh>
            </group>
        </group>
    );
}

"use client";
import React, { useRef, useMemo } from 'react'
import { useGraph, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { SkeletonUtils } from 'three-stdlib'
import * as THREE from 'three';

export function Ironman3D({ isDancing, onClick, pose = 'idle', ...props }) {
  const groupRef = useRef()
  const leftArmRef = useRef()
  const rightArmRef = useRef()

  const { scene } = useGLTF('/ironman_mua3.glb')
  const clone = React.useMemo(() => SkeletonUtils.clone(scene), [scene])
  const { nodes, materials } = useGraph(clone)

  // Use the root joint to extract potential bones for manual animation if needed
  // Alternatively, we animate the entire group as we did for the Robot3D

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (pose === 'wave') {
      if (groupRef.current) {
        groupRef.current.position.y = Math.sin(t * 2) * 0.1; // gentle hover
        // basic group sway for wave
        groupRef.current.rotation.z = Math.sin(t * 8) * 0.1;
      }
    } else if (pose === 'sit') {
      if (groupRef.current) {
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -1, 0.05);
      }
    } else if (isDancing) {
      if (groupRef.current) {
        // Hop
        groupRef.current.position.y = Math.abs(Math.sin(t * 10)) * 0.5;
        // Wiggle
        groupRef.current.rotation.y = Math.sin(t * 15) * 0.5;
      }
    } else {
      // Idle Hover
      if (groupRef.current) {
        groupRef.current.position.y = Math.sin(t * 2) * 0.1;
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, 0.1);
        groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.1);
      }
    }
  });

  return (
    <group ref={groupRef} {...props} dispose={null} onClick={onClick} className="cursor-pointer">
      {/* 
         Based on the GLTF scale (0.01), we wrap it in an overarching group to control global size 
       */}
      <group scale={0.02} position={[0, -1, 0]}>
        <primitive object={nodes._rootJoint} />
        {/* We use basic emissive materials mapped over existing textrues to enhance CYBERPUNK look */}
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
  )
}

useGLTF.preload('/ironman_mua3.glb')

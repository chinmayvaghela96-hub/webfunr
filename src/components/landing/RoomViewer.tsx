"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Grid, Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import { MOCK_ROOM_3D } from "@/lib/mock-data";
import LiquidGlassCard from "./LiquidGlassCard";
import type { RoomObject } from "@/lib/types";
import * as THREE from "three";

type Tuple3 = [number, number, number];

// ── Individual Room Object Renderer ──

function RoomPrimitive({ obj }: { obj: RoomObject }) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Subtle idle sway for furniture pieces (not walls/floor)
  const isStructural = obj.id.startsWith("wall") || obj.id === "floor";
  useFrame((state) => {
    if (meshRef.current && !isStructural) {
      meshRef.current.position.y +=
        Math.sin(state.clock.elapsedTime * 0.8 + obj.position[0]) * 0.0003;
    }
  });

  const geometry = (() => {
    switch (obj.type) {
      case "box":
        return <boxGeometry args={[1, 1, 1]} />;
      case "cylinder":
        return <cylinderGeometry args={[0.5, 0.5, 1, 32]} />;
      case "sphere":
        return <sphereGeometry args={[0.5, 32, 32]} />;
      case "plane":
        return <planeGeometry args={[1, 1]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  })();

  return (
    <mesh
      ref={meshRef}
      position={obj.position as Tuple3}
      rotation={obj.rotation as Tuple3}
      scale={obj.scale as Tuple3}
    >
      {geometry}
      <meshStandardMaterial
        color={obj.color}
        roughness={isStructural ? 0.9 : 0.4}
        metalness={isStructural ? 0 : 0.1}
        side={obj.type === "plane" ? THREE.DoubleSide : THREE.FrontSide}
      />
    </mesh>
  );
}

// ── Room Scene Composition ──

function RoomScene() {
  const room = MOCK_ROOM_3D;

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={room.ambientLightIntensity} />
      <directionalLight
        position={room.directionalLightPosition as Tuple3}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Environment for reflections */}
      <Environment preset="apartment" />

      {/* Floor grid overlay for scanning aesthetic */}
      <Grid
        position={[0, 0.001, 0]}
        args={[room.dimensions.width, room.dimensions.depth]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#667eea"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#764ba2"
        fadeDistance={12}
        fadeStrength={1}
        followCamera={false}
        infiniteGrid={false}
      />

      {/* Room objects */}
      {room.objects.map((obj) => (
        <RoomPrimitive key={obj.id} obj={obj} />
      ))}
    </>
  );
}

// ── Public Component ──

export default function RoomViewer() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto max-w-5xl px-4 sm:px-6 pb-24"
    >
      <LiquidGlassCard intensity="medium" className="overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-2 sm:px-8 sm:pt-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-mesh-1/15 border border-mesh-1/25">
              <svg
                className="h-4.5 w-4.5 text-mesh-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0022 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-wf-cream">
                Interactive 3D Room Preview
              </h2>
              <p className="text-xs text-wf-cream/50">
                Drag to orbit • Scroll to zoom
              </p>
            </div>
          </div>

          {/* Status indicator */}
          <div className="flex items-center gap-2 rounded-full border border-green-500/25 bg-green-500/10 px-3 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
            </span>
            <span className="text-xs text-green-400/80">Live</span>
          </div>
        </div>

        {/* 3D Canvas */}
        <div className="relative aspect-[16/9] m-4 sm:m-6 rounded-2xl overflow-hidden border border-white/10 bg-wf-indigo-deep/50">
          <Canvas
            camera={{
              position: MOCK_ROOM_3D.cameraPosition as Tuple3,
              fov: 50,
              near: 0.1,
              far: 100,
            }}
            shadows
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <RoomScene />
            <OrbitControls
              target={MOCK_ROOM_3D.cameraTarget as Tuple3}
              enablePan={false}
              enableDamping
              dampingFactor={0.05}
              minPolarAngle={Math.PI / 6}
              maxPolarAngle={Math.PI / 2.2}
              minDistance={4}
              maxDistance={12}
            />
          </Canvas>

          {/* Corner scan marks */}
          <div className="pointer-events-none absolute inset-0">
            {/* Top-left */}
            <div className="absolute top-3 left-3 h-6 w-6 border-t border-l border-wf-gold/40 rounded-tl-lg" />
            {/* Top-right */}
            <div className="absolute top-3 right-3 h-6 w-6 border-t border-r border-wf-gold/40 rounded-tr-lg" />
            {/* Bottom-left */}
            <div className="absolute bottom-3 left-3 h-6 w-6 border-b border-l border-wf-gold/40 rounded-bl-lg" />
            {/* Bottom-right */}
            <div className="absolute bottom-3 right-3 h-6 w-6 border-b border-r border-wf-gold/40 rounded-br-lg" />
          </div>
        </div>
      </LiquidGlassCard>
    </motion.section>
  );
}

"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

function LivingRoomFurniture() {
  return (
    <group position={[-0.4, 0, -0.6]}>
      <mesh position={[-0.65, 0.46, -0.48]} castShadow><boxGeometry args={[2.8, 0.84, 0.38]} /><meshStandardMaterial color="#a99a82" roughness={0.92} /></mesh>
      <mesh position={[-0.65, 0.24, -0.02]} castShadow><boxGeometry args={[2.8, 0.36, 1.18]} /><meshStandardMaterial color="#b6a78f" roughness={0.92} /></mesh>
      <mesh position={[-0.65, 0.46, 0.02]}><boxGeometry args={[2.42, 0.3, 0.95]} /><meshStandardMaterial color="#eae4d7" roughness={0.96} /></mesh>
      <mesh position={[0.7, 0.38, 0.95]} castShadow><boxGeometry args={[1.45, 0.13, 0.8]} /><meshStandardMaterial color="#907c5d" roughness={0.75} /></mesh>
      <mesh position={[0.7, 0.47, 0.95]}><boxGeometry args={[1.33, 0.035, 0.68]} /><meshStandardMaterial color="#d4c8b2" roughness={0.62} /></mesh>
      <mesh position={[2.45, 0.44, -0.7]}><boxGeometry args={[0.12, 0.88, 0.88]} /><meshStandardMaterial color="#a28d6a" roughness={0.8} /></mesh>
      <mesh position={[2.45, 0.95, -0.7]}><boxGeometry args={[0.42, 0.08, 0.9]} /><meshStandardMaterial color="#e8e4d7" roughness={0.76} /></mesh>
    </group>
  );
}

function KitchenFurniture() {
  return (
    <group position={[0, 0, -0.3]}>
      <mesh position={[-1.6, 0.52, -1.25]} castShadow><boxGeometry args={[3.9, 0.9, 0.75]} /><meshStandardMaterial color="#a38c68" roughness={0.84} /></mesh>
      <mesh position={[-1.6, 1, -1.25]}><boxGeometry args={[4.02, 0.11, 0.84]} /><meshStandardMaterial color="#e3ded2" roughness={0.48} /></mesh>
      <mesh position={[1.05, 0.55, 0.15]} castShadow><boxGeometry args={[1.75, 0.95, 1.1]} /><meshStandardMaterial color="#9b8664" roughness={0.83} /></mesh>
      <mesh position={[1.05, 1.06, 0.15]}><boxGeometry args={[1.9, 0.12, 1.22]} /><meshStandardMaterial color="#ddd5c5" roughness={0.45} /></mesh>
      <mesh position={[1.7, 0.42, 1.5]}><boxGeometry args={[1.45, 0.13, 0.82]} /><meshStandardMaterial color="#8f795c" roughness={0.78} /></mesh>
      {[-0.3, 0.35].map((x) => (
        <mesh key={x} position={[1.7 + x, 0.22, 1.5]}>
          <cylinderGeometry args={[0.045, 0.045, 0.38, 8]} />
          <meshStandardMaterial color="#76654e" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function BedroomFurniture({ secondary = false }) {
  const width = secondary ? 1.7 : 2.35;
  return (
    <group position={[-0.45, 0, -0.85]}>
      <mesh position={[0, 0.23, -0.35]} castShadow><boxGeometry args={[width, 0.4, 2.5]} /><meshStandardMaterial color="#927d5e" roughness={0.85} /></mesh>
      <mesh position={[0, 0.49, -0.35]}><boxGeometry args={[width - 0.1, 0.16, 2.35]} /><meshStandardMaterial color="#f0ece3" roughness={0.96} /></mesh>
      <mesh position={[0, 0.63, -1.15]}><boxGeometry args={[width - 0.24, 0.15, 0.58]} /><meshStandardMaterial color="#c7b9a2" roughness={0.95} /></mesh>
      <mesh position={[1.65, 0.42, -1.25]}><boxGeometry args={[0.62, 0.78, 0.66]} /><meshStandardMaterial color="#9b8565" roughness={0.84} /></mesh>
      <mesh position={[1.65, 0.83, -1.25]}><cylinderGeometry args={[0.15, 0.15, 0.035, 20]} /><meshStandardMaterial color="#e4dccb" roughness={0.7} /></mesh>
      <mesh position={[-1.83, 0.47, 1.38]}><boxGeometry args={[0.92, 0.82, 0.1]} /><meshStandardMaterial color="#afaa91" roughness={0.6} /></mesh>
      {secondary && <mesh position={[1.65, 0.35, 1.05]}><boxGeometry args={[1.1, 0.12, 0.55]} /><meshStandardMaterial color="#947d5e" roughness={0.8} /></mesh>}
    </group>
  );
}

function BathroomFurniture() {
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[-1.25, 0.36, -0.85]} castShadow><boxGeometry args={[1.2, 0.6, 2.05]} /><meshStandardMaterial color="#e5e3db" roughness={0.45} /></mesh>
      <mesh position={[-1.25, 0.68, -0.85]}><boxGeometry args={[1.08, 0.045, 1.92]} /><meshStandardMaterial color="#b9c9c0" roughness={0.36} /></mesh>
      <mesh position={[1.2, 0.45, -1.15]}><boxGeometry args={[1.35, 0.85, 0.78]} /><meshStandardMaterial color="#a99470" roughness={0.78} /></mesh>
      <mesh position={[1.2, 0.9, -1.15]}><cylinderGeometry args={[0.24, 0.24, 0.045, 24]} /><meshStandardMaterial color="#f5f2e9" roughness={0.42} /></mesh>
      <mesh position={[0.2, 0.3, 1.1]}><cylinderGeometry args={[0.32, 0.32, 0.56, 20]} /><meshStandardMaterial color="#eeece5" roughness={0.45} /></mesh>
      <mesh position={[0.2, 0.59, 1.1]}><cylinderGeometry args={[0.32, 0.32, 0.045, 20]} /><meshStandardMaterial color="#faf8f1" roughness={0.4} /></mesh>
      <mesh position={[-0.38, 1.4, -2.35]}><boxGeometry args={[1.65, 1.4, 0.09]} /><meshStandardMaterial color="#b7c8bf" roughness={0.32} metalness={0.1} /></mesh>
    </group>
  );
}

function BalconyFurniture() {
  return (
    <group position={[0, 0, -0.2]}>
      <mesh position={[-1.05, 0.38, 0]} castShadow><boxGeometry args={[0.88, 0.16, 0.82]} /><meshStandardMaterial color="#9b8666" roughness={0.84} /></mesh>
      <mesh position={[-1.05, 0.76, -0.33]}><boxGeometry args={[0.88, 0.68, 0.14]} /><meshStandardMaterial color="#9b8666" roughness={0.84} /></mesh>
      <mesh position={[1.05, 0.38, 0]} castShadow><boxGeometry args={[0.88, 0.16, 0.82]} /><meshStandardMaterial color="#9b8666" roughness={0.84} /></mesh>
      <mesh position={[1.05, 0.76, -0.33]}><boxGeometry args={[0.88, 0.68, 0.14]} /><meshStandardMaterial color="#9b8666" roughness={0.84} /></mesh>
      <mesh position={[0, 0.32, 0.18]}><cylinderGeometry args={[0.33, 0.33, 0.09, 24]} /><meshStandardMaterial color="#8c7a61" roughness={0.8} /></mesh>
      <mesh position={[0, 0.69, -1.62]}><boxGeometry args={[7.6, 0.72, 0.12]} /><meshStandardMaterial color="#a3a88d" roughness={0.75} transparent opacity={0.7} /></mesh>
    </group>
  );
}

function RoomFurniture({ room }) {
  if (room === "kitchen") return <KitchenFurniture />;
  if (room === "primary-bedroom") return <BedroomFurniture />;
  if (room === "bedroom-2" || room === "bedroom-3") return <BedroomFurniture secondary />;
  if (room === "bathroom") return <BathroomFurniture />;
  if (room === "balcony") return <BalconyFurniture />;
  return <LivingRoomFurniture />;
}

function Room({ room }) {
  const wallColor = useMemo(() => new THREE.Color(room === "bathroom" ? "#d9ded8" : "#e5dfd3"), [room]);
  const floorColor = room === "balcony" ? "#b9c5ad" : room === "bathroom" ? "#c9c9bd" : "#ad9d83";
  return (
    <>
      <color attach="background" args={[room === "balcony" ? "#dce6d8" : "#d5d9d2"]} />
      <ambientLight intensity={1.8} />
      <directionalLight position={[0, 6, 5]} intensity={2.5} castShadow />
      <pointLight position={[-3, 2.8, -1]} color="#f7e6c6" intensity={20} distance={9} />
      <mesh position={[0, 1.65, -2.5]} receiveShadow>
        <boxGeometry args={[8, 3.3, 0.16]} />
        <meshStandardMaterial color={wallColor} roughness={0.95} />
      </mesh>
      <mesh position={[-3.9, 1.65, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[5, 3.3, 0.16]} />
        <meshStandardMaterial color="#d3ccbd" roughness={0.98} />
      </mesh>
      <mesh position={[3.9, 1.65, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[5, 3.3, 0.16]} />
        <meshStandardMaterial color="#d3ccbd" roughness={0.98} />
      </mesh>
      {room !== "balcony" && (
        <>
          <mesh position={[0.55, 1.88, -2.39]}>
            <boxGeometry args={[2.65, 2.3, 0.06]} />
            <meshStandardMaterial color="#82988f" roughness={0.24} metalness={0.12} />
          </mesh>
          <mesh position={[0.55, 1.88, -2.34]}>
            <boxGeometry args={[2.48, 2.12, 0.04]} />
            <meshStandardMaterial color="#bfd0c3" roughness={0.3} />
          </mesh>
          <mesh position={[0.55, 1.88, -2.31]}>
            <boxGeometry args={[0.045, 2.14, 0.04]} />
            <meshStandardMaterial color="#f2eee5" roughness={0.45} />
          </mesh>
          <mesh position={[0.55, 1.88, -2.31]}>
            <boxGeometry args={[2.5, 0.045, 0.04]} />
            <meshStandardMaterial color="#f2eee5" roughness={0.45} />
          </mesh>
        </>
      )}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[8, 0.12, 5]} />
        <meshStandardMaterial color={floorColor} roughness={0.91} />
      </mesh>
      {room !== "balcony" && (
        <mesh position={[0, 3.25, 0]}>
          <boxGeometry args={[8, 0.12, 5]} />
          <meshStandardMaterial color="#f2eee5" roughness={0.95} />
        </mesh>
      )}
      <RoomFurniture room={room} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 2.7}
        maxPolarAngle={Math.PI / 1.8}
        rotateSpeed={0.5}
        target={[0, 1.45, -0.25]}
      />
    </>
  );
}

export function RoomTour({ room }) {
  return (
    <Canvas camera={{ position: [0, 1.7, 5.2], fov: 58 }} dpr={[1, 1.5]} shadows>
      <Room room={room} />
    </Canvas>
  );
}

"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Tower({
  position,
  selectedFloor,
  onSelectFloor,
  width,
  depth,
  levels,
}) {
  const floorHeight = 0.37;
  const height = levels * floorHeight;

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color="#d5c9b2" roughness={0.78} />
      </mesh>
      {Array.from({ length: levels }, (_, index) => {
        const floor = index + 1;
        const isSelected = floor === selectedFloor;
        const y = floor * floorHeight;
        return (
          <group key={floor} position={[0, y, 0]} onClick={(event) => {
            event.stopPropagation();
            onSelectFloor(floor);
          }}>
            <mesh position={[0, 0, depth / 2 + 0.045]} castShadow>
              <boxGeometry args={[width * 0.9, floorHeight * 0.66, 0.055]} />
              <meshStandardMaterial
                color={isSelected ? "#d0ad72" : "#596b67"}
                emissive={isSelected ? "#b18447" : "#263d3c"}
                emissiveIntensity={isSelected ? 0.2 : 0.08}
                roughness={0.28}
                metalness={0.25}
              />
            </mesh>
            <mesh position={[0, -floorHeight * 0.44, 0]}>
              <boxGeometry args={[width + 0.14, 0.035, depth + 0.14]} />
              <meshStandardMaterial color={isSelected ? "#c39a61" : "#b8aa91"} roughness={0.68} />
            </mesh>
            <mesh position={[0, 0, depth / 2 + 0.14]}>
              <boxGeometry args={[width * 0.93, 0.035, 0.28]} />
              <meshStandardMaterial color={isSelected ? "#e5c28c" : "#827b6b"} roughness={0.55} />
            </mesh>
            <mesh position={[0, 0, -depth / 2 - 0.035]}>
              <boxGeometry args={[width * 0.85, floorHeight * 0.62, 0.05]} />
              <meshStandardMaterial color="#778783" roughness={0.3} metalness={0.12} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, height + 0.12, 0]} castShadow>
        <boxGeometry args={[width + 0.3, 0.18, depth + 0.3]} />
        <meshStandardMaterial color="#9b896d" roughness={0.72} />
      </mesh>
      <mesh position={[0, height + 0.48, 0]}>
        <boxGeometry args={[width * 0.72, 0.55, depth * 0.72]} />
        <meshStandardMaterial color="#c5b798" roughness={0.68} />
      </mesh>
    </group>
  );
}

function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 1.1, 6]} />
        <meshStandardMaterial color="#776653" roughness={1} />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial color="#667a60" roughness={0.96} />
      </mesh>
      <mesh position={[0.25, 1.68, -0.02]} castShadow>
        <icosahedronGeometry args={[0.4, 1]} />
        <meshStandardMaterial color="#809071" roughness={0.96} />
      </mesh>
    </group>
  );
}

function Scene({ selectedFloor, onSelectFloor }) {
  return (
    <>
      <color attach="background" args={["#dce4d9"]} />
      <fog attach="fog" args={["#dce4d9", 12, 24]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[7, 12, 7]} intensity={3} castShadow shadow-mapSize={[1024, 1024]} />
      <hemisphereLight args={["#f2e7d0", "#65745e", 1.2]} />
      <group position={[0, -0.03, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
          <planeGeometry args={[24, 24]} />
          <meshStandardMaterial color="#abb49b" roughness={0.98} />
        </mesh>
        <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.5, 10]} />
          <meshStandardMaterial color="#c8c0aa" roughness={1} />
        </mesh>
        <Tower position={[-1.28, 0, 0]} selectedFloor={selectedFloor} onSelectFloor={onSelectFloor} width={1.48} depth={1.15} levels={12} />
        <Tower position={[1.18, 0, -0.55]} selectedFloor={selectedFloor} onSelectFloor={onSelectFloor} width={1.55} depth={1.2} levels={10} />
        <mesh position={[-1.28, 0.28, 0.82]} castShadow>
          <boxGeometry args={[1.2, 0.56, 0.56]} />
          <meshStandardMaterial color="#c3b293" roughness={0.88} />
        </mesh>
        <mesh position={[1.18, 0.26, 0.24]} castShadow>
          <boxGeometry args={[1.25, 0.52, 0.52]} />
          <meshStandardMaterial color="#c3b293" roughness={0.88} />
        </mesh>
        <Tree position={[-3.4, 0, 1.6]} scale={0.85} />
        <Tree position={[-2.8, 0, -2]} scale={0.72} />
        <Tree position={[3.3, 0, 1.3]} scale={0.9} />
        <Tree position={[2.8, 0, -2.3]} scale={0.72} />
        <Tree position={[0.15, 0, 2.65]} scale={0.56} />
        <mesh position={[-3, 0.012, -0.3]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.62, 32]} />
          <meshStandardMaterial color="#bdc3a9" roughness={1} />
        </mesh>
      </group>
      <OrbitControls
        makeDefault
        target={[0, 2.1, 0]}
        minDistance={7}
        maxDistance={15}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.47}
        enablePan={false}
        rotateSpeed={0.55}
      />
    </>
  );
}

export function BuildingScene({ selectedFloor, onSelectFloor }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [7.6, 6.7, 10], fov: 36 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      aria-label="Interactive 3D model of the Aurelia Residences towers"
    >
      <Scene selectedFloor={selectedFloor} onSelectFloor={onSelectFloor} />
    </Canvas>
  );
}

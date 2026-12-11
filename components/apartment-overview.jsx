"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

const rooms = [
  { id: "bedroom-2", label: "Bedroom 02", x: -3.2, z: -2.05, width: 2.35, depth: 2.3 },
  { id: "bathroom", label: "Bathroom", x: -1.05, z: -2.05, width: 1.75, depth: 2.3 },
  { id: "bedroom-3", label: "Bedroom 03", x: 0.82, z: -2.05, width: 1.95, depth: 2.3 },
  { id: "study", label: "Study / flexible room", x: 0.82, z: -2.05, width: 1.95, depth: 2.3 },
  { id: "primary-bedroom", label: "Primary bedroom", x: 3.12, z: -2.05, width: 2.65, depth: 2.3 },
  { id: "living-room", label: "Living room", x: -2.05, z: 0.9, width: 4.55, depth: 3.15 },
  { id: "kitchen", label: "Kitchen & dining", x: 2.25, z: 0.9, width: 4.05, depth: 3.15 },
  { id: "balcony", label: "Balcony", x: 2.25, z: 2.95, width: 4.05, depth: 0.9 },
];

function Floor({ room, selected, onSelect }) {
  return (
    <group position={[room.x, 0, room.z]} onClick={(event) => {
      event.stopPropagation();
      onSelect();
    }}>
      <mesh position={[0, 0.07, 0]} receiveShadow>
        <boxGeometry args={[room.width, 0.12, room.depth]} />
        <meshStandardMaterial color={selected ? "#e4d7b8" : room.id === "balcony" ? "#b9c5ad" : "#e4e0d4"} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.145, 0]}>
        <boxGeometry args={[room.width - 0.08, 0.025, room.depth - 0.08]} />
        <meshStandardMaterial
          color={selected ? "#c5a36d" : "#c9c3b4"}
          emissive={selected ? "#7f5a2a" : "#000000"}
          emissiveIntensity={selected ? 0.1 : 0}
          roughness={0.78}
        />
      </mesh>
      <Wall position={[0, 0.72, -room.depth / 2]} length={room.width} />
      <Wall position={[-room.width / 2, 0.72, 0]} length={room.depth} rotation={[0, Math.PI / 2, 0]} />
    </group>
  );
}

function Wall({ position, length, rotation = [0, 0, 0] }) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <boxGeometry args={[length, 1.15, 0.11]} />
      <meshStandardMaterial color="#d1c9b8" roughness={0.93} />
    </mesh>
  );
}

function Furniture({ room }) {
  const wood = <meshStandardMaterial color="#806849" roughness={0.83} />;
  const fabric = <meshStandardMaterial color="#93846c" roughness={0.94} />;
  const lightFabric = <meshStandardMaterial color="#e5dece" roughness={0.96} />;
  const ceramic = <meshStandardMaterial color="#d6d3c8" roughness={0.52} />;

  if (room.id === "living-room") {
    return (
      <group position={[room.x, 0.2, room.z]}>
        <mesh position={[-0.65, 0.18, 0.05]} castShadow><boxGeometry args={[1.9, 0.4, 0.78]} />{fabric}</mesh>
        <mesh position={[-0.65, 0.48, -0.28]}><boxGeometry args={[1.9, 0.28, 0.16]} />{fabric}</mesh>
        <mesh position={[0.52, 0.2, 0.43]} castShadow><boxGeometry args={[0.95, 0.08, 0.52]} />{wood}</mesh>
        <mesh position={[0.45, 0.28, 0.42]}><boxGeometry args={[0.62, 0.04, 0.36]} />{lightFabric}</mesh>
        <mesh position={[1.35, 0.19, -0.55]}><boxGeometry args={[0.72, 0.38, 0.72]} />{wood}</mesh>
        <mesh position={[1.35, 0.42, -0.55]}><cylinderGeometry args={[0.16, 0.16, 0.025, 20]} /><meshStandardMaterial color="#6e8068" roughness={0.8} /></mesh>
        <mesh position={[-0.66, 0.17, 0.07]}><boxGeometry args={[2.75, 0.018, 1.5]} /><meshStandardMaterial color="#bdb39d" roughness={1} /></mesh>
      </group>
    );
  }

  if (room.id === "kitchen") {
    return (
      <group position={[room.x, 0.2, room.z]}>
        <mesh position={[-1.12, 0.25, -0.88]} castShadow><boxGeometry args={[1.8, 0.48, 0.48]} />{wood}</mesh>
        <mesh position={[-1.12, 0.52, -0.88]}><boxGeometry args={[1.86, 0.08, 0.54]} /><meshStandardMaterial color="#d7d0c0" roughness={0.46} /></mesh>
        <mesh position={[0.28, 0.27, 0.2]} castShadow><boxGeometry args={[1.3, 0.54, 0.76]} />{wood}</mesh>
        <mesh position={[0.28, 0.58, 0.2]}><boxGeometry args={[1.38, 0.08, 0.84]} /><meshStandardMaterial color="#d6cdb9" roughness={0.45} /></mesh>
        <mesh position={[1.3, 0.17, 0.66]}><boxGeometry args={[0.86, 0.08, 0.64]} />{wood}</mesh>
        <mesh position={[1.3, 0.27, 0.66]}><boxGeometry args={[0.76, 0.025, 0.56]} />{lightFabric}</mesh>
        {[-0.1, 0.45].map((x) => (
          <group key={x} position={[1.3 + x, 0, 0.66]}>
            <mesh position={[0, 0.16, 0]}><boxGeometry args={[0.08, 0.32, 0.08]} />{wood}</mesh>
          </group>
        ))}
        <mesh position={[-1.13, 0.57, -0.87]}><boxGeometry args={[0.52, 0.015, 0.29]} />{ceramic}</mesh>
      </group>
    );
  }

  if (room.id === "primary-bedroom" || room.id === "bedroom-2" || room.id === "bedroom-3") {
    const bedWidth = room.id === "primary-bedroom" ? 1.55 : 1.12;
    return (
      <group position={[room.x, 0.2, room.z]}>
        <mesh position={[-0.62, 0.15, -0.1]} castShadow><boxGeometry args={[bedWidth, 0.24, 1.47]} />{wood}</mesh>
        <mesh position={[-0.62, 0.32, -0.1]}><boxGeometry args={[bedWidth - 0.08, 0.12, 1.34]} />{lightFabric}</mesh>
        <mesh position={[-0.62, 0.45, -0.57]}><boxGeometry args={[bedWidth - 0.18, 0.12, 0.38]} /><meshStandardMaterial color="#c7bca9" roughness={0.92} /></mesh>
        <mesh position={[0.78, 0.16, -0.66]}><boxGeometry args={[0.38, 0.3, 0.38]} />{wood}</mesh>
        <mesh position={[0.78, 0.34, -0.66]}><cylinderGeometry args={[0.09, 0.09, 0.025, 18]} /><meshStandardMaterial color="#d4c398" roughness={0.68} /></mesh>
        {room.id !== "primary-bedroom" && (
          <group position={[0.55, 0.18, 0.55]}>
            <mesh><boxGeometry args={[0.82, 0.12, 0.38]} />{wood}</mesh>
            <mesh position={[0, 0.2, -0.08]}><boxGeometry args={[0.08, 0.36, 0.08]} />{wood}</mesh>
          </group>
        )}
      </group>
    );
  }

  if (room.id === "study") {
    return (
      <group position={[room.x, 0.2, room.z]}>
        <mesh position={[0, 0.42, -0.75]} castShadow><boxGeometry args={[1.45, 0.12, 0.66]} />{wood}</mesh>
        <mesh position={[-0.48, 0.2, -0.53]}><boxGeometry args={[0.08, 0.42, 0.08]} />{wood}</mesh>
        <mesh position={[0.48, 0.2, -0.53]}><boxGeometry args={[0.08, 0.42, 0.08]} />{wood}</mesh>
        <mesh position={[0, 0.27, 0.05]} castShadow><boxGeometry args={[0.5, 0.48, 0.48]} />{fabric}</mesh>
        <mesh position={[0, 0.56, 0.05]}><boxGeometry args={[0.5, 0.08, 0.48]} />{lightFabric}</mesh>
        <mesh position={[0.25, 0.76, -1.8]}><boxGeometry args={[1.25, 0.64, 0.07]} /><meshStandardMaterial color="#a8ad9d" roughness={0.75} /></mesh>
      </group>
    );
  }

  if (room.id === "bathroom") {
    return (
      <group position={[room.x, 0.2, room.z]}>
        <mesh position={[-0.48, 0.17, -0.62]} castShadow><boxGeometry args={[0.72, 0.3, 1.22]} />{ceramic}</mesh>
        <mesh position={[0.53, 0.21, -0.64]}><boxGeometry args={[0.58, 0.38, 0.52]} />{ceramic}</mesh>
        <mesh position={[0.53, 0.42, -0.64]}><cylinderGeometry args={[0.13, 0.13, 0.035, 20]} /><meshStandardMaterial color="#f4f1e8" roughness={0.45} /></mesh>
        <mesh position={[-0.43, 0.3, 0.57]}><cylinderGeometry args={[0.22, 0.22, 0.48, 20]} />{ceramic}</mesh>
        <mesh position={[-0.43, 0.55, 0.57]}><cylinderGeometry args={[0.22, 0.22, 0.04, 20]} />{lightFabric}</mesh>
      </group>
    );
  }

  return (
    <group position={[room.x, 0.2, room.z]}>
      <mesh position={[-0.8, 0.16, 0]} castShadow><boxGeometry args={[0.62, 0.1, 0.55]} />{wood}</mesh>
      <mesh position={[0.8, 0.16, 0]} castShadow><boxGeometry args={[0.62, 0.1, 0.55]} />{wood}</mesh>
      <mesh position={[-0.8, 0.08, 0]}><cylinderGeometry args={[0.035, 0.035, 0.16, 8]} />{wood}</mesh>
      <mesh position={[0.8, 0.08, 0]}><cylinderGeometry args={[0.035, 0.035, 0.16, 8]} />{wood}</mesh>
      <mesh position={[0, 0.12, 0.08]}><boxGeometry args={[0.42, 0.22, 0.42]} /><meshStandardMaterial color="#7a8a70" roughness={0.95} /></mesh>
    </group>
  );
}

function FitApartmentCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    if (!(camera instanceof THREE.OrthographicCamera)) return;
    camera.zoom = Math.min(size.width / 13, size.height / 9);
    camera.updateProjectionMatrix();
  }, [camera, size.height, size.width]);

  return null;
}

function ApartmentScene({ selectedRoom, bedroomCount, onSelectRoom }) {
  const visibleRooms = useMemo(
    () => rooms.filter((room) => bedroomCount > 2 ? room.id !== "study" : room.id !== "bedroom-3"),
    [bedroomCount],
  );

  return (
    <>
      <color attach="background" args={["#dfe5dc"]} />
      <fog attach="fog" args={["#dfe5dc", 18, 32]} />
      <ambientLight intensity={1.05} />
      <directionalLight position={[8, 13, 7]} intensity={2} castShadow shadow-mapSize={[1024, 1024]} />
      <hemisphereLight args={["#fff6df", "#758270", 0.65]} />
      <FitApartmentCamera />
      <group>
        <mesh position={[0, -0.04, -0.1]} receiveShadow>
          <boxGeometry args={[9.45, 0.18, 7.1]} />
          <meshStandardMaterial color="#b6ad98" roughness={0.97} />
        </mesh>
        {visibleRooms.map((room) => (
          <group key={room.id}>
            <Floor
              room={room}
              selected={selectedRoom === room.id}
              onSelect={() => onSelectRoom(room.id)}
            />
            <Furniture room={room} />
          </group>
        ))}
        <Wall position={[-1.95, 0.72, -0.89]} length={2.3} rotation={[0, Math.PI / 2, 0]} />
        <Wall position={[-0.18, 0.72, -0.89]} length={2.3} rotation={[0, Math.PI / 2, 0]} />
        <Wall position={[1.8, 0.72, -0.89]} length={2.3} rotation={[0, Math.PI / 2, 0]} />
        <Wall position={[0.15, 0.72, 0.88]} length={3.12} rotation={[0, Math.PI / 2, 0]} />
        <Wall position={[-4.38, 0.72, -0.1]} length={6.15} rotation={[0, Math.PI / 2, 0]} />
        <Wall position={[4.28, 0.72, -0.1]} length={6.15} rotation={[0, Math.PI / 2, 0]} />
        <Wall position={[0, 0.72, -3.2]} length={8.65} />
        <Wall position={[-4.38, 0.72, 1.15]} length={3.05} rotation={[0, Math.PI / 2, 0]} />
        <Wall position={[0.1, 0.72, 2.48]} length={0.9} />
        <Wall position={[4.28, 0.72, 1.15]} length={2.65} rotation={[0, Math.PI / 2, 0]} />
        <mesh position={[2.25, 0.34, 3.35]} castShadow>
          <boxGeometry args={[4.3, 0.08, 0.08]} />
          <meshStandardMaterial color="#968b76" roughness={0.82} />
        </mesh>
        <mesh position={[2.25, 0.34, 2.55]} castShadow>
          <boxGeometry args={[4.3, 0.08, 0.08]} />
          <meshStandardMaterial color="#968b76" roughness={0.82} />
        </mesh>
      </group>
      <OrbitControls
        makeDefault
        target={[0, 0.35, 0]}
        minDistance={9}
        maxDistance={18}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.25}
        enablePan={false}
        rotateSpeed={0.6}
      />
    </>
  );
}

export function ApartmentOverview({ selectedRoom, bedroomCount, onSelectRoom }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      orthographic
      camera={{ position: [10, 12, 13], zoom: 60 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      aria-label="Interactive cutaway 3D view of the complete apartment, including bedrooms, bathroom, living room, kitchen, dining and balcony"
    >
      <ApartmentScene selectedRoom={selectedRoom} bedroomCount={bedroomCount} onSelectRoom={onSelectRoom} />
    </Canvas>
  );
}

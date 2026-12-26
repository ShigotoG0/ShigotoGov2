import React from "react";
import type { Vec3 } from "../storyboard";
import { Box, Cyl } from "./primitives";

export const Mobil: React.FC<{ position: Vec3; rotationY?: number }> = ({
  position,
  rotationY = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <Box position={[0, 0.55, 0]} size={[3, 0.5, 1.4]} color="#0c0d12" />
    <Box position={[-0.15, 1.0, 0]} size={[1.6, 0.45, 1.3]} color="#14161e" />
    <Box position={[-0.15, 1.02, 0]} size={[1.45, 0.3, 1.32]} color="#5d7896" />
    <Box position={[1.51, 0.6, 0]} size={[0.03, 0.14, 1.1]} color="#fff3c4" />
    {[-1, 1].flatMap((x) =>
      [-0.7, 0.7].map((z) => (
        <Cyl
          key={`${x}${z}`}
          position={[x, 0.32, z]}
          rotation={[Math.PI / 2, 0, 0]}
          top={0.32}
          bottom={0.32}
          h={0.2}
          color="#222222"
        />
      )),
    )}
  </group>
);

const Gedung: React.FC<{ x: number; z: number; h: number; color: string; faceZ: 1 | -1 }> = ({
  x,
  z,
  h,
  color,
  faceZ,
}) => (
  <group position={[x, 0, z]}>
    <Box position={[0, h / 2, 0]} size={[3.2, h, 3]} color={color} />
    {Array.from({ length: Math.floor(h / 1.1) - 1 }, (_, i) => (
      <Box
        key={i}
        position={[0, 1.6 + i * 1.1, faceZ * 1.51]}
        size={[2.7, 0.5, 0.03]}
        color="#b9d4ea"
      />
    ))}
  </group>
);

const TINGGI = [11, 16, 9, 19, 13, 17, 10];
const BIRU = ["#5b6b82", "#6d7f99", "#4f5f78"];

const Warung: React.FC = () => (
  <group>
    {/* dinding belakang */}
    <Box position={[0, 1.4, -3.2]} size={[4.2, 2.8, 0.15]} color="#a86f3d" />
    {[-1.95, 1.95].flatMap((x) =>
      [-3.1, -0.4].map((z) => (
        <Box key={`${x}${z}`} position={[x, 1.45, z]} size={[0.14, 2.9, 0.14]} color="#6f4526" />
      )),
    )}
    <Box position={[0, 3.0, -1.7]} size={[4.5, 0.14, 3.3]} color="#8c3f2b" />
    <Box position={[0, 2.72, -0.3]} size={[4.3, 0.38, 0.08]} color="#e0a942" />
    {/* rak dan toples */}
    <Box position={[0, 1.55, -3.0]} size={[3.4, 0.08, 0.35]} color="#6f4526" />
    {[-1.3, -0.65, 0, 0.65, 1.3].map((x, i) => (
      <Cyl
        key={x}
        position={[x, 1.77, -3.0]}
        top={0.14}
        bottom={0.14}
        h={0.36}
        color={i % 2 ? "#e8c15a" : "#d97b3f"}
      />
    ))}
    {/* bangku nenek */}
    <Box position={[0, 0.45, -0.05]} size={[1.9, 0.1, 0.45]} color="#8a5a30" />
    {[-0.85, 0.85].map((x) => (
      <Box key={x} position={[x, 0.2, -0.05]} size={[0.1, 0.4, 0.4]} color="#6f4526" />
    ))}
    {/* meja + cangkir teh plastik */}
    <Box position={[0.82, 0.72, 0.38]} size={[0.6, 0.07, 0.55]} color="#9b6736" />
    <Cyl position={[0.82, 0.36, 0.38]} top={0.05} bottom={0.07} h={0.68} color="#6f4526" />
    <Cyl position={[0.8, 0.84, 0.35]} top={0.08} bottom={0.06} h={0.17} color="#3fb6c9" />
    <Cyl position={[0.8, 0.928, 0.35]} top={0.068} bottom={0.068} h={0.008} color="#a0521f" />
  </group>
);

export const CityEnvironment: React.FC<{ mobil?: boolean }> = ({ mobil = true }) => (
  <group>
    {/* trotoar, jalan, marka */}
    <Box position={[0, -0.11, 0]} size={[60, 0.2, 60]} color="#b8a990" />
    <Box position={[0, -0.02, 7]} size={[60, 0.04, 5]} color="#3a3d44" />
    {Array.from({ length: 16 }, (_, i) => (
      <Box key={i} position={[-30 + i * 4, 0.005, 7]} size={[1.8, 0.01, 0.14]} color="#f1e3a0" />
    ))}
    <Warung />
    {TINGGI.map((h, i) => (
      <React.Fragment key={i}>
        <Gedung x={(i - 3) * 3.8} z={-13} h={h} color={BIRU[i % 3]} faceZ={1} />
        <Gedung x={(i - 3) * 3.8} z={15} h={TINGGI[6 - i]} color={BIRU[(i + 1) % 3]} faceZ={-1} />
      </React.Fragment>
    ))}
    {mobil && <Mobil position={[-2.2, 0, 8]} />}
  </group>
);

import React from "react";
import type { Vec3 } from "../storyboard";

type Props = { position?: Vec3; rotation?: Vec3; color: string };

export const Box: React.FC<Props & { size: Vec3 }> = ({ size, color, ...rest }) => (
  <mesh {...rest}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} flatShading />
  </mesh>
);

export const Ball: React.FC<Props & { r: number }> = ({ r, color, ...rest }) => (
  <mesh {...rest}>
    <icosahedronGeometry args={[r, 1]} />
    <meshStandardMaterial color={color} flatShading />
  </mesh>
);

export const Cyl: React.FC<Props & { top: number; bottom: number; h: number }> = ({
  top,
  bottom,
  h,
  color,
  ...rest
}) => (
  <mesh {...rest}>
    <cylinderGeometry args={[top, bottom, h, 10]} />
    <meshStandardMaterial color={color} flatShading />
  </mesh>
);

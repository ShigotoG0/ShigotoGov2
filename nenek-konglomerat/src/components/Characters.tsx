import React from "react";
import type { Vec3 } from "../storyboard";
import { Ball, Box, Cyl } from "./primitives";

type Base = { position?: Vec3; rotationY?: number };

const KULIT = "#d9a47a";

/** Lengan dengan pivot di bahu. angle negatif = terangkat ke depan. */
const Lengan: React.FC<{ x: number; y: number; angle: number; sleeve: string }> = ({
  x,
  y,
  angle,
  sleeve,
}) => (
  <group position={[x, y, 0]} rotation={[angle, 0, 0]}>
    <Cyl position={[0, -0.16, 0]} top={0.08} bottom={0.065} h={0.32} color={sleeve} />
    <Cyl position={[0, -0.42, 0]} top={0.05} bottom={0.045} h={0.24} color={KULIT} />
    <Ball position={[0, -0.58, 0]} r={0.06} color={KULIT} />
  </group>
);

const Wajah: React.FC = () => (
  <>
    <Ball r={0.2} color={KULIT} />
    <Ball position={[-0.07, 0.02, 0.18]} r={0.022} color="#222222" />
    <Ball position={[0.07, 0.02, 0.18]} r={0.022} color="#222222" />
  </>
);

const BUNGA: Vec3[] = [
  [-0.14, 0.14, 0.24],
  [0.1, 0.22, 0.22],
  [0.02, 0.38, 0.19],
  [0.17, 0.08, 0.21],
  [-0.1, 0.33, -0.2],
  [0.12, 0.18, -0.23],
  [-0.15, 0.1, -0.23],
];

/** Nenek dalam posisi duduk. angguk dan angkatTangan bernilai 0..1 */
export const Nenek: React.FC<Base & { angguk?: number; angkatTangan?: number }> = ({
  position,
  rotationY = 0,
  angguk = 0,
  angkatTangan = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* torso daster */}
    <group position={[0, 0.57, 0]}>
      <Cyl position={[0, 0.27, 0]} top={0.18} bottom={0.3} h={0.56} color="#c2556b" />
      {BUNGA.map((p, i) => (
        <group key={i} position={p}>
          <Ball r={0.035} color="#f6e7c1" />
          <Ball position={[0, 0, p[2] > 0 ? 0.03 : -0.03]} r={0.015} color="#e8a33d" />
        </group>
      ))}
      <Lengan x={-0.27} y={0.46} angle={-0.45} sleeve="#c2556b" />
      <Lengan x={0.27} y={0.46} angle={-0.45 - angkatTangan * 1.9} sleeve="#c2556b" />
      {/* kepala + konde */}
      <group position={[0, 0.76, 0]} rotation={[angguk * 0.3, 0, 0]}>
        <Wajah />
        <Ball position={[0, 0.07, -0.05]} r={0.2} color="#e9e9e9" />
        <Ball position={[0, 0.08, -0.25]} r={0.11} color="#f4f4f4" />
      </group>
    </group>
    {/* rok, betis, sandal jepit */}
    <Box position={[0, 0.58, 0.22]} size={[0.46, 0.2, 0.5]} color="#c2556b" />
    {[-0.13, 0.13].map((x) => (
      <group key={x}>
        <Cyl position={[x, 0.32, 0.45]} top={0.065} bottom={0.05} h={0.5} color={KULIT} />
        <Box position={[x, 0.035, 0.5]} size={[0.15, 0.05, 0.28]} color="#2e8b57" />
        <Box position={[x, 0.075, 0.55]} size={[0.11, 0.015, 0.025]} color="#f2c230" />
      </group>
    ))}
  </group>
);

type BerjasProps = Base & {
  /** 0..1 */
  tunjuk?: number;
  /** 0..1 */
  berlutut?: number;
  /** 0..1, 1 = membungkuk 90 derajat */
  bungkuk?: number;
  kacamata?: boolean;
  dasi?: string;
};

const Berjas: React.FC<BerjasProps> = ({
  position,
  rotationY = 0,
  tunjuk = 0,
  berlutut = 0,
  bungkuk = 0,
  kacamata = false,
  dasi = "#b3202a",
}) => {
  const jas = "#181a22";
  const hipY = 0.97 - 0.45 * berlutut;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {[-0.13, 0.13].map((x) => (
        <group key={x} position={[x, hipY, 0]}>
          <Cyl position={[0, -0.22, 0]} top={0.1} bottom={0.08} h={0.45} color={jas} />
          {/* lutut */}
          <group position={[0, -0.45, 0]} rotation={[(Math.PI / 2) * berlutut, 0, 0]}>
            <Cyl position={[0, -0.22, 0]} top={0.08} bottom={0.065} h={0.45} color={jas} />
            <Box position={[0, -0.47, 0.06]} size={[0.14, 0.09, 0.28]} color="#0b0b0d" />
          </group>
        </group>
      ))}
      <group position={[0, hipY, 0]} rotation={[(Math.PI / 2) * bungkuk, 0, 0]}>
        <Box position={[0, 0.34, 0]} size={[0.5, 0.68, 0.28]} color={jas} />
        <Box position={[0, 0.48, 0.145]} size={[0.17, 0.38, 0.015]} color="#f5f5f5" />
        <Box position={[0, 0.45, 0.16]} size={[0.06, 0.34, 0.015]} color={dasi} />
        <Lengan x={-0.32} y={0.62} angle={0} sleeve={jas} />
        <Lengan x={0.32} y={0.62} angle={-1.5 * tunjuk} sleeve={jas} />
        <group position={[0, 0.9, 0]}>
          <Wajah />
          <Ball position={[0, 0.08, -0.04]} r={0.19} color="#15110f" />
          {kacamata && (
            <Box position={[0, 0.025, 0.205]} size={[0.26, 0.065, 0.02]} color="#050505" />
          )}
        </group>
      </group>
    </group>
  );
};

export const PriaSombong: React.FC<
  Base & { tunjuk?: number; berlutut?: number }
> = (props) => <Berjas {...props} kacamata />;

export const Pengawal: React.FC<Base & { bungkuk?: number }> = (props) => (
  <Berjas {...props} dasi="#22252e" />
);

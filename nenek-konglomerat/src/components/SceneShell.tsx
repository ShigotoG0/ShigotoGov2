import React, { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { CameraMove, SceneData, Vec3 } from "../storyboard";

const CameraRig: React.FC<{ move: CameraMove; moveFrames: number }> = ({ move, moveFrames }) => {
  const frame = useCurrentFrame();
  const camera = useThree((s) => s.camera);
  const t = interpolate(frame, [30, moveFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const mix = (a: Vec3, b: Vec3): Vec3 => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];

  useLayoutEffect(() => {
    camera.position.set(...mix(move.from, move.to));
    camera.lookAt(...mix(move.lookFrom, move.lookTo));
  });
  return null;
};

const Subtitle: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    // jarak bawah 320px agar tidak tertutup tombol TikTok/Reels
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 320 }}>
      <div
        style={{
          opacity,
          width: 900,
          textAlign: "center",
          fontFamily: "Arial, sans-serif",
          fontWeight: 800,
          fontSize: 50,
          lineHeight: 1.3,
          color: "white",
          background: "rgba(0,0,0,0.6)",
          borderRadius: 24,
          padding: "24px 32px",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const SceneShell: React.FC<{
  scene: SceneData;
  moveFrames?: number;
  children: React.ReactNode;
}> = ({ scene, moveFrames = 240, children }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#bfe0f5" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 40, near: 0.05, far: 200, position: scene.camera.from }}
      >
        <ambientLight intensity={1.1} />
        <hemisphereLight args={["#dcefff", "#a57c52", 0.7]} />
        <directionalLight position={[5, 10, 6]} intensity={1.6} color="#ffe2b0" />
        <CameraRig move={scene.camera} moveFrames={moveFrames} />
        {children}
      </ThreeCanvas>
      <Subtitle text={scene.subtitle} />
    </AbsoluteFill>
  );
};

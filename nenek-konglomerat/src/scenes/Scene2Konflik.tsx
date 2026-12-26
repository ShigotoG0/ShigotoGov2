import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Nenek, PriaSombong } from "../components/Characters";
import { CityEnvironment } from "../components/CityEnvironment";
import { SceneShell } from "../components/SceneShell";
import { STORYBOARD } from "../storyboard";

export const Scene2Konflik: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // pria berjalan masuk, lalu menunjuk dan "membentak"
  const z = interpolate(frame, [0, 60], [3.6, 1.9], { extrapolateRight: "clamp" });
  const tunjuk = spring({ frame: frame - 65, fps, config: { damping: 12 } });
  const sentak = frame > 90 ? Math.abs(Math.sin(frame / 6)) * 0.15 : 0;

  return (
    <SceneShell scene={STORYBOARD[1]}>
      <CityEnvironment />
      <Nenek />
      <PriaSombong position={[0.25, 0, z]} rotationY={Math.PI} tunjuk={tunjuk - sentak} />
    </SceneShell>
  );
};

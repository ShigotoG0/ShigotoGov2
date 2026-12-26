import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Nenek } from "../components/Characters";
import { CityEnvironment } from "../components/CityEnvironment";
import { SceneShell } from "../components/SceneShell";
import { STORYBOARD } from "../storyboard";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  // mengangguk pelan setelah kamera selesai mundur
  const angguk = interpolate(frame, [240, 255, 270, 285], [0, 1, 0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell scene={STORYBOARD[0]}>
      <CityEnvironment mobil={false} />
      <Nenek angguk={angguk} />
    </SceneShell>
  );
};

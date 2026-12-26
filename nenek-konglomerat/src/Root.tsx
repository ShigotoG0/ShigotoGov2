import React from "react";
import { Composition, Series } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Konflik } from "./scenes/Scene2Konflik";
import { FPS, SCENE_FRAMES } from "./storyboard";

// Tambahkan Adegan 3-6 di sini; durasi total otomatis menyesuaikan (6 adegan = 1800 frame)
const SCENES: React.FC[] = [Scene1Hook, Scene2Konflik];

const Video: React.FC = () => (
  <Series>
    {SCENES.map((Scene, i) => (
      <Series.Sequence key={i} durationInFrames={SCENE_FRAMES}>
        <Scene />
      </Series.Sequence>
    ))}
  </Series>
);

export const Root: React.FC = () => (
  <Composition
    id="NenekKonglomerat"
    component={Video}
    durationInFrames={SCENES.length * SCENE_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
);

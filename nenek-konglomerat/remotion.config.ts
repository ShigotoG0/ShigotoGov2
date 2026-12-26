import { Config } from "@remotion/cli/config";

// Diperlukan agar WebGL (Three.js) bisa dirender ke video
Config.setChromiumOpenGlRenderer("angle");

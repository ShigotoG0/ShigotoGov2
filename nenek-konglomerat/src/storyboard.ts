export const FPS = 30;
export const SCENE_FRAMES = 300;

export type Vec3 = [number, number, number];

export type CameraMove = {
  from: Vec3;
  to: Vec3;
  lookFrom: Vec3;
  lookTo: Vec3;
};

export type SceneData = {
  id: number;
  name: string;
  subtitle: string;
  camera: CameraMove;
};

export const STORYBOARD: SceneData[] = [
  {
    id: 1,
    name: "Hook",
    subtitle:
      "Jangan pernah meremehkan nenek-nenek berdaster yang lagi minum teh di pinggir jalan...",
    camera: {
      from: [0.95, 1.15, 1.4],
      to: [0.3, 1.8, 6.8],
      lookFrom: [0.8, 0.85, 0.35],
      lookTo: [0.15, 1.0, 0],
    },
  },
  {
    id: 2,
    name: "Konflik",
    subtitle:
      "Suatu siang, seorang pria berjas mahal datang dan membentak si nenek karena dianggap merusak pemandangan kafe barunya.",
    camera: {
      from: [-1.15, 1.95, -2.4],
      to: [-1.0, 1.85, -1.95],
      lookFrom: [0.15, 1.25, 1.9],
      lookTo: [0.2, 1.35, 1.9],
    },
  },
  {
    id: 3,
    name: "Reaksi",
    subtitle:
      "Bukannya marah, nenek ini cuma tersenyum tipis, menyeruput tehnya, lalu menelepon seseorang.",
    // Orbit: titik awal dan akhir; busur dihitung saat adegan dibuat
    camera: { from: [-3, 1.7, 3], to: [3, 1.7, 3], lookFrom: [0, 1.1, 0], lookTo: [0, 1.1, 0] },
  },
  {
    id: 4,
    name: "Plot Twist",
    subtitle:
      "Sepuluh menit kemudian, tiga mobil mewah berhenti mendadak, dan puluhan pengawal berjas rapi langsung membungkuk hormat.",
    camera: { from: [6, 3, 12], to: [3, 2.2, 10], lookFrom: [0, 1, 4], lookTo: [0, 1, 2] },
  },
  {
    id: 5,
    name: "Klimaks",
    subtitle:
      "Ternyata, seluruh ruko dan gedung pencakar langit di jalan itu adalah milik pribadi si nenek.",
    camera: { from: [0, 2, 9], to: [0, 16, 20], lookFrom: [0, 1.5, 0], lookTo: [0, 7, -12] },
  },
  {
    id: 6,
    name: "Penutup",
    subtitle:
      "Pria sombong tadi langsung pucat pasih saat sadar kontrak sewa kafenya baru saja dibatalkan detik itu juga.",
    camera: { from: [3, 1.8, 7], to: [2, 1.6, 8], lookFrom: [0, 1, 2], lookTo: [-1, 1, 5] },
  },
];

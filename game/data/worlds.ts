export type WorldId =
  | "spawn-village"
  | "crafting-forest"
  | "project-mines"
  | "achievement-mountain"
  | "guild-hall"
  | "contact-portal";

export interface WorldZone {
  id: WorldId;
  code: string;
  name: string;
  subtitle: string;
  purpose: string;
  startX: number;
  endX: number;
  spawnX: number;
  spawnY: number;
  themeColor: string;
  skyTop: number;
  skyBottom: number;
  isUnderground?: boolean;
}

export const WORLD_WIDTH = 9600;
export const WORLD_HEIGHT = 544;
export const TILE_SIZE = 32;
export const GROUND_Y = 448; // 14 * 32

export const WORLD_ZONES: WorldZone[] = [
  {
    id: "spawn-village",
    code: "WORLD 01",
    name: "SPAWN VILLAGE",
    subtitle: "About Me & Origin",
    purpose: "ABOUT ME",
    startX: 0,
    endX: 1600,
    spawnX: 220,
    spawnY: 390,
    themeColor: "#788C50",
    skyTop: 0x6fa6bc,
    skyBottom: 0xcfe4e6,
  },
  {
    id: "crafting-forest",
    code: "WORLD 02",
    name: "CRAFTING FOREST",
    subtitle: "Skills & Technologies",
    purpose: "SKILLS",
    startX: 1600,
    endX: 3200,
    spawnX: 1740,
    spawnY: 390,
    themeColor: "#344B35",
    skyTop: 0x5c8b78,
    skyBottom: 0xbcd4bd,
  },
  {
    id: "project-mines",
    code: "WORLD 03",
    name: "PROJECT MINES",
    subtitle: "Featured Builds",
    purpose: "PROJECTS",
    startX: 3200,
    endX: 4900,
    spawnX: 3340,
    spawnY: 390,
    themeColor: "#D99B26",
    skyTop: 0x202524,
    skyBottom: 0x333a38,
    isUnderground: true,
  },
  {
    id: "achievement-mountain",
    code: "WORLD 04",
    name: "ACHIEVEMENT MOUNTAIN",
    subtitle: "Education & Milestones",
    purpose: "ACHIEVEMENTS",
    startX: 4900,
    endX: 6500,
    spawnX: 5040,
    spawnY: 390,
    themeColor: "#B58B5B",
    skyTop: 0x6995af,
    skyBottom: 0xd8d3bc,
  },
  {
    id: "guild-hall",
    code: "WORLD 05",
    name: "THE GUILD HALL",
    subtitle: "Leadership & EvoDoc",
    purpose: "EXPERIENCE",
    startX: 6500,
    endX: 8100,
    spawnX: 6640,
    spawnY: 390,
    themeColor: "#B58B5B",
    skyTop: 0x62857b,
    skyBottom: 0xd8c49a,
  },
  {
    id: "contact-portal",
    code: "WORLD 06",
    name: "CONTACT PORTAL",
    subtitle: "Connect & Collaborate",
    purpose: "CONTACT",
    startX: 8100,
    endX: 9600,
    spawnX: 8260,
    spawnY: 390,
    themeColor: "#4BA39D",
    skyTop: 0x456e75,
    skyBottom: 0xbad5cb,
  },
];

export function getWorldAtX(x: number): WorldZone {
  for (const zone of WORLD_ZONES) {
    if (x >= zone.startX && x < zone.endX) {
      return zone;
    }
  }
  return x < 0 ? WORLD_ZONES[0] : WORLD_ZONES[WORLD_ZONES.length - 1];
}

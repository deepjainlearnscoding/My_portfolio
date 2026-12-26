import * as Phaser from "phaser";
import { Player } from "@/game/entities/Player";
import { PORTFOLIO_DATA } from "@/game/data/portfolio";
import {
  GROUND_Y,
  TILE_SIZE,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  WORLD_ZONES,
  getWorldAtX,
  type WorldId,
} from "@/game/data/worlds";
import {
  consumePendingTeleportWorld,
  gameEvents,
  setPendingTeleportWorld,
  type InteractionTarget,
  type MobileInputState,
} from "@/game/events";
import { audioManager } from "@/game/systems/AudioManager";
import { CheckpointSystem } from "@/game/systems/Checkpoints";
import { InteractionSystem } from "@/game/systems/Interaction";

interface CollectibleRuntime {
  id: string;
  title: string;
  fact: string;
  sprite: Phaser.Physics.Arcade.Sprite;
  collected: boolean;
}

interface CheckpointRuntime {
  worldId: WorldId;
  worldName: string;
  x: number;
  y: number;
  sprite: Phaser.GameObjects.Sprite;
}

export class WorldScene extends Phaser.Scene {
  private player!: Player;
  private groundColliders!: Phaser.Physics.Arcade.StaticGroup;
  private interaction = new InteractionSystem();
  private checkpoints = new CheckpointSystem();

  private started = false;
  private paused = false;
  private modalOpen = false;
  private dayNightEnabled = true;
  private reducedMotion = false;
  private dayNightPhase = 0;

  private skyOverlay!: Phaser.GameObjects.Rectangle;
  private nightTintOverlay!: Phaser.GameObjects.Rectangle;
  private clouds: { sprite: Phaser.GameObjects.Image; speed: number }[] = [];
  private fireflies: { rect: Phaser.GameObjects.Rectangle; baseX: number; baseY: number; phase: number }[] = [];
  private extraMineLanterns: Phaser.GameObjects.Image[] = [];

  private collectibles: CollectibleRuntime[] = [];
  private collectedIds = new Set<string>();
  private checkpointNodes: CheckpointRuntime[] = [];
  private visitedWorlds = new Set<WorldId>(["spawn-village"]);
  private unlockedAchievements = new Set<string>([
    "ach-first-project",
    "ach-web-explorer",
    "ach-ai-enthusiast",
    "ach-beyond-code",
  ]);
  private duckFound = false;
  private leverFlipped = false;

  private promptBadge!: Phaser.GameObjects.Container;
  private promptBadgeBg!: Phaser.GameObjects.Rectangle;
  private promptBadgeText!: Phaser.GameObjects.Text;

  private keyE: Phaser.Input.Keyboard.Key | null = null;
  private interactLatch = false;
  private mobileInput: MobileInputState = {
    left: false,
    right: false,
    jump: false,
    interact: false,
  };
  private mobileInteractLatch = false;

  private lastWorldId: WorldId = "spawn-village";
  private lastPromptId: string | null = null;
  private snapshotTimer = 0;
  private unsubscribers: (() => void)[] = [];

  constructor() {
    super({ key: "WorldScene" });
  }

  create() {
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.groundColliders = this.physics.add.staticGroup();

    this.createAnimations();
    this.buildSkyAndParallax();
    this.buildTerrainAndPlatforms();
    this.buildWorldDecorationsAndInteractables();
    this.buildCheckpoints();
    this.buildCollectibles();
    this.buildPromptBadge();

    // Restore session checkpoint or pending fast-travel target, otherwise start in Spawn Village
    const pendingWorldId = consumePendingTeleportWorld();
    const pendingZone = pendingWorldId
      ? WORLD_ZONES.find((z) => z.id === pendingWorldId)
      : undefined;
    const saved = this.checkpoints.getLatest();
    const spawnX = pendingZone ? pendingZone.spawnX : saved ? saved.x : 240;
    const spawnY = pendingZone ? pendingZone.spawnY : saved ? saved.y - 24 : GROUND_Y - 40;
    if (pendingZone) {
      this.started = true;
      this.visitedWorlds.add(pendingZone.id);
    }
    this.player = new Player(this, spawnX, spawnY);
    this.physics.add.collider(this.player.sprite, this.groundColliders);

    // Camera setup
    const cam = this.cameras.main;
    cam.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    cam.startFollow(this.player.sprite, true, 0.12, 0.14);
    cam.setRoundPixels(true);
    this.updateCameraZoom(this.scale.width, this.scale.height);

    this.scale.on("resize", (gameSize: Phaser.Structs.Size) => {
      this.updateCameraZoom(gameSize.width, gameSize.height);
    });

    if (this.input.keyboard) {
      this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E, false);
      this.input.keyboard.on("keydown-E", () => {
        const tag = (document.activeElement as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        this.interactLatch = true;
      });
    }

    // Check reduced motion preference
    if (typeof window !== "undefined" && window.matchMedia) {
      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    this.registerEventListeners();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.cleanup, this);
    this.events.once(Phaser.Scenes.Events.DESTROY, this.cleanup, this);
    this.emitSnapshot(null);
    gameEvents.emit("scene:world-ready", { world: getWorldAtX(this.player.sprite.x) });
  }

  private updateCameraZoom(width: number, height: number) {
    const cam = this.cameras.main;
    if (!cam) return;
    const baseZoom = height / WORLD_HEIGHT;
    if (width < 640) {
      const mobileZoom = Math.max(1.05, Math.min(1.42, (height * 0.86) / WORLD_HEIGHT));
      cam.setZoom(mobileZoom);
      cam.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT + 110);
    } else {
      const zoom = Math.max(0.85, Math.min(1.65, baseZoom));
      cam.setZoom(zoom);
      cam.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    }
  }

  private createAnimations() {
    if (!this.anims.exists("portal-swirl")) {
      this.anims.create({
        key: "portal-swirl",
        frames: this.anims.generateFrameNumbers("portal", { start: 0, end: 3 }),
        frameRate: 7,
        repeat: -1,
      });
    }
    if (!this.anims.exists("gem-spin")) {
      this.anims.create({
        key: "gem-spin",
        frames: this.anims.generateFrameNumbers("collectible", { start: 0, end: 3 }),
        frameRate: 6,
        repeat: -1,
      });
    }
    if (!this.anims.exists("guild-npc-idle")) {
      this.anims.create({
        key: "guild-npc-idle",
        frames: this.anims.generateFrameNumbers("guild-npc", { start: 0, end: 1 }),
        frameRate: 2.5,
        repeat: -1,
      });
    }
  }

  private buildSkyAndParallax() {
    // Base sky backdrop pinned to camera (oversized to cover any zoom/aspect ratio)
    this.skyOverlay = this.add.rectangle(640, 320, 4200, 2600, 0x76abc0, 1);
    this.skyOverlay.setOrigin(0.5, 0.5).setScrollFactor(0).setDepth(-50);

    // Subtle day/night atmospheric tint overlay (kept mild so content stays bright & clear)
    this.nightTintOverlay = this.add.rectangle(640, 320, 4200, 2600, 0x162235, 0);
    this.nightTintOverlay.setOrigin(0.5, 0.5).setScrollFactor(0).setDepth(35);

    // Distant mountains (scrollFactor 0.16)
    const farMtns = this.add.graphics().setScrollFactor(0.16).setDepth(-35);
    const mtnColors = [0x516e5a, 0x3f5946];
    for (let layer = 0; layer < 2; layer++) {
      farMtns.fillStyle(mtnColors[layer], 1);
      const step = 120 + layer * 40;
      for (let x = -200; x < 3400; x += step) {
        const peakH = 120 + ((Math.abs(Math.sin(x * 0.017 + layer * 2)) * 110) | 0);
        const baseY = GROUND_Y + 20;
        // Stepped pixel-art mountain silhouette
        const cols = 6;
        const colW = step / cols;
        for (let c = 0; c < cols; c++) {
          const dist = Math.abs(c - (cols - 1) / 2) / (cols / 2);
          const h = Math.max(24, Math.floor(peakH * (1 - dist * 0.72)));
          farMtns.fillRect(x + c * colW, baseY - h, colW + 1, h + 120);
        }
      }
    }

    // Mid-ground rolling forest hills (scrollFactor 0.34)
    const hills = this.add.graphics().setScrollFactor(0.34).setDepth(-25);
    hills.fillStyle(0x557343, 1);
    for (let x = -100; x < 4200; x += 96) {
      const h = 42 + ((Math.abs(Math.cos(x * 0.03)) * 38) | 0);
      hills.fillRect(x, GROUND_Y - h, 98, h + 120);
    }

    // Pixel Clouds in sky (scrollFactor 0.22)
    for (let i = 0; i < 16; i++) {
      const cx = 120 + i * 260 + (i % 3) * 45;
      const cy = 54 + (i % 4) * 34;
      const cloud = this.add.image(cx, cy, "cloud").setScrollFactor(0.22).setDepth(-30);
      cloud.setAlpha(0.92);
      this.clouds.push({ sprite: cloud, speed: 6 + (i % 3) * 3 });
    }

    // Underground Mine Backdrop (World 03: x = 3200..4900)
    const mineBg = this.add.graphics().setDepth(-15);
    mineBg.fillStyle(0x232625, 1);
    mineBg.fillRect(3200, 0, 1700, WORLD_HEIGHT);
    // Subtle cavern wall stone stripes
    mineBg.fillStyle(0x2c302f, 1);
    for (let x = 3200; x < 4900; x += 64) {
      mineBg.fillRect(x, 64, 32, GROUND_Y - 64);
    }
  }

  private addSolidRect(x: number, y: number, w: number, h: number) {
    const rect = this.add.rectangle(x + w / 2, y + h / 2, w, h, 0x000000, 0);
    this.physics.add.existing(rect, true);
    this.groundColliders.add(rect);
  }

  private drawBlockStrip(startX: number, endX: number, y: number, tileFrame: number, depth = 0) {
    for (let x = startX; x < endX; x += TILE_SIZE) {
      this.add.image(x, y, "blocks", tileFrame).setOrigin(0, 0).setDepth(depth);
    }
  }

  private addPlatform(x: number, y: number, blocksWide: number, tileFrame: number) {
    const width = blocksWide * TILE_SIZE;
    this.drawBlockStrip(x, x + width, y, tileFrame, 2);
    this.addSolidRect(x, y, width, TILE_SIZE);
  }

  private addPixelTree(x: number, groundY: number, heightBlocks = 4, forestStyle = false) {
    const leafFrame = 6;
    const logFrame = 5;
    for (let i = 1; i <= heightBlocks; i++) {
      this.add.image(x, groundY - i * TILE_SIZE, "blocks", logFrame).setOrigin(0, 0).setDepth(-4);
    }
    const topY = groundY - heightBlocks * TILE_SIZE;
    const canopyRows = forestStyle ? 3 : 2;
    for (let row = 0; row < canopyRows; row++) {
      const span = row === canopyRows - 1 ? 1 : 2;
      for (let dx = -span; dx <= span; dx++) {
        this.add
          .image(x + dx * TILE_SIZE, topY - (row + 1) * TILE_SIZE, "blocks", leafFrame)
          .setOrigin(0, 0)
          .setDepth(-3);
      }
    }
  }

  private buildTerrainAndPlatforms() {
    // Deep bedrock fill below the ground rows so tall mobile screens never show sky under terrain
    const bedrock = this.add.graphics().setDepth(0);
    bedrock.fillStyle(0x272a29, 1);
    bedrock.fillRect(0, GROUND_Y + 64, WORLD_WIDTH, 420);

    // 1. Continuous Ground Collision across all 6 worlds (zero seam-snags!)
    this.addSolidRect(0, GROUND_Y, WORLD_WIDTH, 96);

    // Ground Visuals per World Zone
    // World 01: Spawn Village (0..1600)
    this.drawBlockStrip(0, 1600, GROUND_Y, 0, 1);
    this.drawBlockStrip(0, 1600, GROUND_Y + 32, 1, 1);
    this.drawBlockStrip(0, 1600, GROUND_Y + 64, 1, 1);
    // Cobblestone village path segment
    this.drawBlockStrip(288, 1280, GROUND_Y, 2, 1);

    // World 02: Crafting Forest (1600..3200)
    this.drawBlockStrip(1600, 3200, GROUND_Y, 3, 1);
    this.drawBlockStrip(1600, 3200, GROUND_Y + 32, 1, 1);
    this.drawBlockStrip(1600, 3200, GROUND_Y + 64, 8, 1);

    // World 03: Project Mines (3200..4900)
    this.drawBlockStrip(3200, 4900, GROUND_Y, 7, 1);
    this.drawBlockStrip(3200, 4900, GROUND_Y + 32, 8, 1);
    this.drawBlockStrip(3200, 4900, GROUND_Y + 64, 8, 1);
    // Cavern stone ceiling
    this.drawBlockStrip(3200, 4900, 0, 8, 3);
    this.drawBlockStrip(3200, 4900, 32, 7, 3);
    this.drawBlockStrip(3200, 4900, 64, 8, 3);

    // World 04: Achievement Mountain (4900..6500)
    this.drawBlockStrip(4900, 6500, GROUND_Y, 13, 1);
    this.drawBlockStrip(4900, 6500, GROUND_Y + 32, 7, 1);
    this.drawBlockStrip(4900, 6500, GROUND_Y + 64, 8, 1);

    // World 05: The Guild Hall (6500..8100)
    this.drawBlockStrip(6500, 8100, GROUND_Y, 3, 1);
    this.drawBlockStrip(6500, 8100, GROUND_Y + 32, 1, 1);
    this.drawBlockStrip(6500, 8100, GROUND_Y + 64, 8, 1);
    // Warm cobblestone courtyard around Guild Hall
    this.drawBlockStrip(6688, 7968, GROUND_Y, 2, 1);

    // World 06: Contact Portal (8100..9600)
    this.drawBlockStrip(8100, 9600, GROUND_Y, 3, 1);
    this.drawBlockStrip(8100, 9600, GROUND_Y + 32, 1, 1);
    this.drawBlockStrip(8100, 9600, GROUND_Y + 64, 8, 1);
    // Stone altar under portal
    this.drawBlockStrip(8896, 9184, GROUND_Y, 2, 1);

    // 2. Elevated Platforms (y <= 376 leaves >= 40px headroom so 34px player walks freely underneath!)
    // World 01 Village scaffold up to rooftop gem
    this.addPlatform(832, 376, 3, 4);
    this.addPlatform(896, 308, 3, 4);

    // World 02 Crafting Forest wooden platforms & canopy ledges
    this.addPlatform(1984, 376, 4, 4);
    this.addPlatform(2048, 308, 3, 4);
    this.addPlatform(2192, 376, 4, 4); // Enchanting table deck
    this.addPlatform(2384, 316, 4, 4);
    this.addPlatform(2416, 248, 3, 4); // Canopy gem platform

    // World 03 Project Mines timber scaffoldings
    this.addPlatform(3936, 376, 3, 4);
    this.addPlatform(4064, 308, 4, 4); // Mines gem platform

    // World 04 Achievement Mountain stepped terraces & wooden bridges
    this.addPlatform(5248, 376, 4, 13);
    this.addPlatform(5376, 376, 4, 12); // Wooden bridge
    this.addPlatform(5504, 344, 4, 13);
    this.addPlatform(5632, 312, 4, 12); // Upper bridge
    this.addPlatform(5760, 252, 4, 13); // Summit gem platform

    // World 05 Guild Hall wooden loft platforms
    this.addPlatform(7392, 376, 3, 4);
    this.addPlatform(7504, 308, 4, 4);

    // World 06 Clearing stone plinth
    this.addPlatform(8640, 376, 3, 7);
    this.addPlatform(8640, 308, 3, 7);
  }

  private addWorldBanner(x: number, y: number, code: string, name: string) {
    const label = this.add
      .text(x, y, `${code}\n${name}`, {
        fontFamily: '"Press Start 2P", monospace',
        fontSize: "10px",
        color: "#E9E0C8",
        align: "center",
        stroke: "#1B1917",
        strokeThickness: 4,
        lineSpacing: 6,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(5);
    return label;
  }

  private buildWorldDecorationsAndInteractables() {
    // ---------------------------------------------------------
    // WORLD 01 — SPAWN VILLAGE
    // ---------------------------------------------------------
    this.addPixelTree(80, GROUND_Y, 3);
    this.addPixelTree(520, GROUND_Y, 4);
    this.addPixelTree(1120, GROUND_Y, 3);
    this.addPixelTree(1410, GROUND_Y, 4);

    this.addWorldBanner(240, 230, "WORLD 01", "SPAWN VILLAGE");

    const welcomeSign = this.add.image(400, GROUND_Y, "sign").setOrigin(0.5, 1).setDepth(4);
    this.interaction.register({
      id: "village-sign-welcome",
      kind: "sign",
      title: "Village Signpost",
      promptText: "[E] READ SIGN",
      payloadId: "sign-welcome",
      x: welcomeSign.x,
      y: GROUND_Y - 24,
      radius: 68,
      sprite: welcomeSign,
    });

    const house = this.add.image(720, GROUND_Y, "house").setOrigin(0.5, 1).setDepth(4);
    this.interaction.register({
      id: "village-house",
      kind: "house",
      title: "Deep's Cottage",
      promptText: "[E] ENTER HOUSE",
      payloadId: "about-deep",
      x: house.x,
      y: GROUND_Y - 36,
      radius: 86,
      sprite: house,
    });

    const forestSign = this.add.image(1480, GROUND_Y, "sign").setOrigin(0.5, 1).setDepth(4);
    this.interaction.register({
      id: "village-sign-east",
      kind: "sign",
      title: "Trail Marker",
      promptText: "[E] READ SIGN",
      payloadId: "sign-east",
      x: forestSign.x,
      y: GROUND_Y - 24,
      radius: 68,
      sprite: forestSign,
    });

    // ---------------------------------------------------------
    // WORLD 02 — CRAFTING FOREST
    // ---------------------------------------------------------
    this.addWorldBanner(1800, 195, "WORLD 02", "CRAFTING FOREST");
    this.addPixelTree(1660, GROUND_Y, 5, true);
    this.addPixelTree(2120, GROUND_Y, 5, true);
    this.addPixelTree(2490, GROUND_Y, 4, true);
    this.addPixelTree(2750, GROUND_Y, 5, true);
    this.addPixelTree(3060, GROUND_Y, 5, true);

    // Redstone Machinery Pillars
    for (const rx of [2030, 2810]) {
      this.add.image(rx, GROUND_Y - 32, "blocks", 15).setOrigin(0, 0).setDepth(3);
      this.add.image(rx, GROUND_Y - 64, "blocks", 5).setOrigin(0, 0).setDepth(3);
    }

    // Station 01: Crafting Table (Programming)
    const craft = this.add.image(1920, GROUND_Y, "crafting-table").setOrigin(0.5, 1).setDepth(5);
    this.interaction.register({
      id: "station-programming",
      kind: "station",
      title: "Crafting Table — Programming",
      promptText: "[E] INSPECT CRAFTING TABLE",
      payloadId: "station-programming",
      x: craft.x,
      y: GROUND_Y - 24,
      radius: 72,
      sprite: craft,
    });

    // Station 02: Enchanting Table (AI & ML)
    const enchant = this.add.image(2256, 376, "enchanting-table").setOrigin(0.5, 1).setDepth(5);
    this.tweens.add({
      targets: enchant,
      y: 373,
      duration: 1400,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });
    this.interaction.register({
      id: "station-ai-ml",
      kind: "station",
      title: "Enchanting Table — AI & ML",
      promptText: "[E] INSPECT ENCHANTING TABLE",
      payloadId: "station-ai-ml",
      x: enchant.x,
      y: 376 - 24,
      radius: 76,
      sprite: enchant,
    });

    // Station 03: Bookshelf (Web Development)
    const shelf = this.add.image(2610, GROUND_Y, "bookshelf").setOrigin(0.5, 1).setDepth(5);
    this.interaction.register({
      id: "station-web-dev",
      kind: "station",
      title: "Bookshelf — Web Development",
      promptText: "[E] INSPECT BOOKSHELF",
      payloadId: "station-web-dev",
      x: shelf.x,
      y: GROUND_Y - 24,
      radius: 72,
      sprite: shelf,
    });

    // Station 04: Furnace (Tools & Technologies)
    const furnace = this.add.image(2930, GROUND_Y, "furnace").setOrigin(0.5, 1).setDepth(5);
    this.interaction.register({
      id: "station-tools",
      kind: "station",
      title: "Redstone Furnace — Tools",
      promptText: "[E] INSPECT FURNACE",
      payloadId: "station-tools",
      x: furnace.x,
      y: GROUND_Y - 24,
      radius: 72,
      sprite: furnace,
    });

    // Easter Egg 1: Hidden Rubber Duck on elevated forest platform
    const duck = this.add.image(2096, 308, "duck").setOrigin(0.5, 1).setDepth(6);
    this.interaction.register({
      id: "easter-duck",
      kind: "duck",
      title: "Golden Rubber Duck",
      promptText: "[E] SQUEAK DUCK",
      payloadId: "easter-duck",
      x: duck.x,
      y: 308 - 12,
      radius: 62,
      sprite: duck,
    });

    // ---------------------------------------------------------
    // WORLD 03 — PROJECT MINES
    // ---------------------------------------------------------
    this.addWorldBanner(3430, 175, "WORLD 03", "PROJECT MINES");

    // Wooden support beams & glowing ores along cavern
    for (let bx = 3264; bx <= 4800; bx += 224) {
      for (let by = 96; by < GROUND_Y; by += 32) {
        this.add.image(bx, by, "blocks", 14).setOrigin(0, 0).setDepth(-2);
      }
      const lantern = this.add.image(bx + 16, 114, "lantern").setOrigin(0.5, 0).setDepth(3);
      this.tweens.add({
        targets: lantern,
        alpha: 0.8,
        duration: 900 + (bx % 300),
        yoyo: true,
        repeat: -1,
      });
    }

    // Glowing ore clusters on cavern back wall
    const oreSpots = [
      { x: 3420, y: 310, frame: 9 },
      { x: 3810, y: 260, frame: 10 },
      { x: 4320, y: 280, frame: 11 },
      { x: 4720, y: 320, frame: 10 },
    ];
    for (const o of oreSpots) {
      this.add.image(o.x, o.y, "blocks", o.frame).setOrigin(0, 0).setDepth(-4);
      this.add.image(o.x + 32, o.y + 32, "blocks", o.frame).setOrigin(0, 0).setDepth(-4);
    }

    // Minecart decoration
    this.add.image(3490, GROUND_Y, "minecart").setOrigin(0.5, 1).setDepth(4);

    // 3 Project Mine Entrances
    const projects = [
      { id: "project-crowd-pulse", x: 3680, label: "CROWD PULSE" },
      { id: "project-grind", x: 4160, label: "GRIND" },
      { id: "project-future-builds", x: 4600, label: "FUTURE BUILDS" },
    ];
    for (const p of projects) {
      const arch = this.add.image(p.x, GROUND_Y, "mine-entrance").setOrigin(0.5, 1).setDepth(4);
      this.add
        .text(p.x, GROUND_Y - 108, p.label, {
          fontFamily: '"Silkscreen", monospace',
          fontSize: "11px",
          color: "#F5CE6C",
          stroke: "#1B1917",
          strokeThickness: 3,
        })
        .setOrigin(0.5, 0.5)
        .setDepth(5);

      this.interaction.register({
        id: p.id,
        kind: "project",
        title: p.label,
        promptText: `[E] ENTER ${p.label}`,
        payloadId: p.id,
        x: arch.x,
        y: GROUND_Y - 32,
        radius: 78,
        sprite: arch,
      });
    }

    // Easter Egg 2: Redstone Lever in Mines
    const lever = this.add.sprite(3900, GROUND_Y, "lever", 0).setOrigin(0.5, 1).setDepth(5);
    for (const lx of [3600, 4040, 4440]) {
      const extra = this.add.image(lx, 114, "lantern").setOrigin(0.5, 0).setDepth(3).setAlpha(0.2);
      this.extraMineLanterns.push(extra);
    }
    this.interaction.register({
      id: "easter-lever",
      kind: "lever",
      title: "Redstone Lever",
      promptText: "[E] FLIP REDSTONE LEVER",
      payloadId: "easter-lever",
      x: lever.x,
      y: GROUND_Y - 16,
      radius: 64,
      sprite: lever,
    });

    // ---------------------------------------------------------
    // WORLD 04 — ACHIEVEMENT MOUNTAIN
    // ---------------------------------------------------------
    this.addWorldBanner(5160, 185, "WORLD 04", "ACHIEVEMENT MOUNTAIN");

    const chest = this.add.image(5440, GROUND_Y, "chest").setOrigin(0.5, 1).setDepth(5);
    this.interaction.register({
      id: "mountain-chest",
      kind: "chest",
      title: "Education & Journey Chest",
      promptText: "[E] OPEN JOURNEY CHEST",
      payloadId: "journey",
      x: chest.x,
      y: GROUND_Y - 18,
      radius: 72,
      sprite: chest,
    });

    const trophy = this.add.image(5980, GROUND_Y, "trophy").setOrigin(0.5, 1).setDepth(5);
    this.interaction.register({
      id: "mountain-trophy",
      kind: "trophy",
      title: "Achievement Trophy",
      promptText: "[E] VIEW ACHIEVEMENTS",
      payloadId: "achievements",
      x: trophy.x,
      y: GROUND_Y - 28,
      radius: 76,
      sprite: trophy,
    });

    // ---------------------------------------------------------
    // WORLD 05 — THE GUILD HALL
    // ---------------------------------------------------------
    this.addWorldBanner(6780, 185, "WORLD 05", "THE GUILD HALL");
    this.addPixelTree(6560, GROUND_Y, 4, true);
    this.addPixelTree(7960, GROUND_Y, 4, true);

    const guildSign = this.add.image(6740, GROUND_Y, "sign").setOrigin(0.5, 1).setDepth(4);
    this.add
      .text(6740, GROUND_Y - 52, "WHERE IDEAS MEET PEOPLE", {
        fontFamily: '"Silkscreen", monospace',
        fontSize: "9px",
        color: "#E9E0C8",
        stroke: "#1B1917",
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(5);
    this.interaction.register({
      id: "guild-sign",
      kind: "sign",
      title: "Guild Hall Sign",
      promptText: "[E] READ GUILD SIGN",
      payloadId: "sign-guild",
      x: guildSign.x,
      y: GROUND_Y - 24,
      radius: 68,
      sprite: guildSign,
    });

    const guildHall = this.add.image(7040, GROUND_Y, "guild-hall").setOrigin(0.5, 1).setDepth(4);
    this.interaction.register({
      id: "guild-hall-building",
      kind: "guild",
      title: "The Guild Hall — EvoDoc",
      promptText: "[E] ENTER GUILD HALL",
      payloadId: "overview",
      x: guildHall.x,
      y: GROUND_Y - 40,
      radius: 100,
      sprite: guildHall,
    });

    // Courtyard Bookshelves, Guild Tables & Lanterns
    this.add.image(7256, GROUND_Y, "bookshelf").setOrigin(0.5, 1).setDepth(4);
    this.add.image(7368, GROUND_Y, "guild-table").setOrigin(0.5, 1).setDepth(4);
    this.add.image(7784, GROUND_Y, "guild-table").setOrigin(0.5, 1).setDepth(4);
    this.add.image(7880, GROUND_Y, "bookshelf").setOrigin(0.5, 1).setDepth(4);

    // Timber posts with warm lanterns
    for (const lx of [6870, 7450, 7710]) {
      this.add.image(lx - 16, GROUND_Y - 32, "blocks", 5).setOrigin(0, 0).setDepth(2);
      this.add.image(lx - 16, GROUND_Y - 64, "blocks", 5).setOrigin(0, 0).setDepth(2);
      this.add.image(lx, GROUND_Y - 64, "lantern").setOrigin(0.5, 0).setDepth(4);
    }

    // Central Mission Board
    const missionBoard = this.add
      .image(7560, GROUND_Y, "mission-board")
      .setOrigin(0.5, 1)
      .setDepth(5);
    this.interaction.register({
      id: "guild-mission-board",
      kind: "mission-board",
      title: "Guild Mission Board",
      promptText: "[E] INSPECT MISSION BOARD",
      payloadId: "missions",
      x: missionBoard.x,
      y: GROUND_Y - 32,
      radius: 78,
      sprite: missionBoard,
    });

    // Visually distinct Outreach Colleague NPC near Mission Board
    const guildNpc = this.add
      .sprite(7664, GROUND_Y, "guild-npc", 0)
      .setOrigin(0.5, 1)
      .setDepth(6);
    guildNpc.play("guild-npc-idle");
    this.interaction.register({
      id: "guild-npc-colleague",
      kind: "npc",
      title: "Guild Coordinator",
      promptText: "[E] TALK TO COLLEAGUE",
      payloadId: "npc-guild",
      x: guildNpc.x,
      y: GROUND_Y - 24,
      radius: 72,
      sprite: guildNpc,
    });

    // ---------------------------------------------------------
    // WORLD 06 — CONTACT PORTAL
    // ---------------------------------------------------------
    this.addWorldBanner(8380, 185, "WORLD 06", "CONTACT PORTAL");
    this.addPixelTree(8200, GROUND_Y, 4, true);
    this.addPixelTree(8520, GROUND_Y, 5, true);
    this.addPixelTree(9340, GROUND_Y, 4, true);

    const portal = this.add.sprite(9040, GROUND_Y, "portal", 0).setOrigin(0.5, 1).setDepth(5);
    portal.play("portal-swirl");
    this.interaction.register({
      id: "contact-portal",
      kind: "portal",
      title: "Contact Portal",
      promptText: "[E] ENTER PORTAL",
      payloadId: "contact",
      x: portal.x,
      y: GROUND_Y - 48,
      radius: 86,
      sprite: portal,
    });

    // Ambient fireflies around clearing & forest
    for (let i = 0; i < 24; i++) {
      const fx = i < 10 ? 1750 + i * 130 : 8250 + (i - 10) * 90;
      const fy = 260 + (i % 5) * 32;
      const fly = this.add.rectangle(fx, fy, 4, 4, i < 10 ? 0xf5ce6c : 0x8ee8e1, 0.85).setDepth(8);
      this.fireflies.push({ rect: fly, baseX: fx, baseY: fy, phase: i * 0.9 });
    }
  }

  private buildCheckpoints() {
    const spots: { worldId: WorldId; worldName: string; x: number }[] = [
      { worldId: "spawn-village", worldName: "Spawn Village", x: 140 },
      { worldId: "crafting-forest", worldName: "Crafting Forest", x: 1690 },
      { worldId: "project-mines", worldName: "Project Mines", x: 3320 },
      { worldId: "achievement-mountain", worldName: "Achievement Mountain", x: 5020 },
      { worldId: "guild-hall", worldName: "The Guild Hall", x: 6620 },
      { worldId: "contact-portal", worldName: "Contact Portal", x: 8240 },
    ];

    for (const s of spots) {
      const active = this.checkpoints.isActivated(s.worldId) ? 1 : 0;
      const sprite = this.add.sprite(s.x, GROUND_Y, "checkpoint", active).setOrigin(0.5, 1).setDepth(4);
      this.checkpointNodes.push({
        worldId: s.worldId,
        worldName: s.worldName,
        x: s.x,
        y: GROUND_Y,
        sprite,
      });
    }
  }

  private buildCollectibles() {
    for (const c of PORTFOLIO_DATA.collectibles) {
      const sprite = this.physics.add.sprite(c.x, c.y, "collectible", 0);
      sprite.setDepth(10);
      (sprite.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
      sprite.play("gem-spin");
      this.collectibles.push({
        id: c.id,
        title: c.title,
        fact: c.fact,
        sprite,
        collected: false,
      });
    }
  }

  private buildPromptBadge() {
    this.promptBadgeBg = this.add.rectangle(0, 0, 180, 26, 0x1b1917, 0.92);
    this.promptBadgeBg.setStrokeStyle(2, 0xd8c49a);
    this.promptBadgeText = this.add
      .text(0, 0, "[E] INTERACT", {
        fontFamily: '"Silkscreen", monospace',
        fontSize: "10px",
        color: "#E9E0C8",
      })
      .setOrigin(0.5, 0.5);

    this.promptBadge = this.add.container(0, 0, [this.promptBadgeBg, this.promptBadgeText]);
    this.promptBadge.setDepth(30).setVisible(false);
  }

  private isSceneUsable(): boolean {
    return Boolean(
      this.sys &&
        this.sys.settings.status !== Phaser.Scenes.DESTROYED &&
        this.player?.sprite?.scene &&
        this.player?.sprite?.body
    );
  }

  private unsubscribeEvents() {
    for (const unsub of this.unsubscribers) unsub();
    this.unsubscribers = [];
  }

  private registerEventListeners() {
    this.unsubscribeEvents();
    this.unsubscribers.push(
      gameEvents.on("game:start-adventure", () => {
        if (!this.isSceneUsable()) return;
        this.started = true;
        this.paused = false;
        this.emitSnapshot(this.getPromptPayload());
      }),
      gameEvents.on("game:pause", () => {
        if (!this.isSceneUsable()) return;
        this.paused = true;
        this.emitSnapshot(this.getPromptPayload());
      }),
      gameEvents.on("game:resume", () => {
        if (!this.isSceneUsable()) return;
        this.paused = false;
        this.modalOpen = false;
        this.emitSnapshot(this.getPromptPayload());
      }),
      gameEvents.on("game:modal-closed", () => {
        if (!this.isSceneUsable()) return;
        this.modalOpen = false;
      }),
      gameEvents.on<{ worldId: WorldId }>("game:teleport-world", ({ worldId }) => {
        if (!this.isSceneUsable()) {
          setPendingTeleportWorld(worldId);
          return;
        }
        setPendingTeleportWorld(null);
        const zone = WORLD_ZONES.find((z) => z.id === worldId);
        if (!zone) return;
        this.started = true;
        this.paused = false;
        this.modalOpen = false;
        this.player.teleport(zone.spawnX, zone.spawnY);
        this.cameras.main.centerOn(zone.spawnX, zone.spawnY);
        this.visitedWorlds.add(zone.id);
        this.checkWorldTravelerAchievement();
        audioManager.playCheckpoint();
        this.emitSnapshot(this.getPromptPayload());
      }),
      gameEvents.on<MobileInputState>("game:mobile-input", (state) => {
        if (!this.isSceneUsable()) return;
        this.mobileInput = state;
      }),
      gameEvents.on<{ enabled: boolean }>("game:set-day-night", ({ enabled }) => {
        if (!this.isSceneUsable()) return;
        this.dayNightEnabled = enabled;
        if (!enabled && this.nightTintOverlay) {
          this.nightTintOverlay.setAlpha(0);
        }
      }),
      gameEvents.on<{ enabled: boolean }>("game:set-reduced-motion", ({ enabled }) => {
        if (!this.isSceneUsable()) return;
        this.reducedMotion = enabled;
      })
    );
  }

  private checkWorldTravelerAchievement() {
    if (this.visitedWorlds.size >= WORLD_ZONES.length && !this.unlockedAchievements.has("ach-world-traveler")) {
      this.unlockedAchievements.add("ach-world-traveler");
      audioManager.playAchievement();
      gameEvents.emit("achievement:unlocked", {
        id: "ach-world-traveler",
        title: "World Traveler",
      });
    }
  }

  private getPromptPayload(): InteractionTarget | null {
    return this.interaction.update(this.player.sprite.x, this.player.sprite.y);
  }

  private handleTriggerInteraction(target: InteractionTarget) {
    this.player.triggerInteract();
    audioManager.playInteract();

    if (target.kind === "duck") {
      this.duckFound = true;
      if (!this.unlockedAchievements.has("ach-duck-debugger")) {
        this.unlockedAchievements.add("ach-duck-debugger");
        audioManager.playAchievement();
        gameEvents.emit("achievement:unlocked", {
          id: "ach-duck-debugger",
          title: "Rubber Duck Debugger",
        });
      }
      this.modalOpen = true;
      gameEvents.emit("interaction:trigger", target);
      this.emitSnapshot(target);
      return;
    }

    if (target.kind === "lever") {
      this.leverFlipped = !this.leverFlipped;
      const obj = this.interaction.getCurrentTarget();
      if (obj?.sprite && "setFrame" in obj.sprite) {
        (obj.sprite as Phaser.GameObjects.Sprite).setFrame(this.leverFlipped ? 1 : 0);
      }
      for (const l of this.extraMineLanterns) {
        l.setAlpha(this.leverFlipped ? 1 : 0.2);
      }
      audioManager.playCheckpoint();
      gameEvents.emit("easter:lever-toggled", { flipped: this.leverFlipped });
      this.emitSnapshot(target);
      return;
    }

    this.modalOpen = true;
    gameEvents.emit("interaction:trigger", target);
  }

  private emitSnapshot(activePrompt: InteractionTarget | null) {
    const px = this.player.sprite.x;
    const zone = getWorldAtX(px);
    const progressPercent = Math.min(100, Math.max(0, Math.round((px / (WORLD_WIDTH - 520)) * 100)));

    gameEvents.emit("game:snapshot", {
      started: this.started,
      paused: this.paused,
      currentWorld: zone,
      visitedWorlds: Array.from(this.visitedWorlds),
      progressPercent,
      playerX: Math.round(px),
      latestCheckpoint: this.checkpoints.getLatest(),
      collectedIds: Array.from(this.collectedIds),
      unlockedAchievements: Array.from(this.unlockedAchievements),
      activePrompt,
      easterEggs: {
        duckFound: this.duckFound,
        leverFlipped: this.leverFlipped,
      },
    });
  }

  update(_time: number, delta: number) {
    const dt = delta / 1000;

    // Gentle cloud drift (even on Spawn opening screen!)
    if (!this.reducedMotion) {
      for (const c of this.clouds) {
        c.sprite.x += c.speed * dt;
        if (c.sprite.x > 4400) c.sprite.x = -120;
      }
      for (const f of this.fireflies) {
        f.phase += dt * 1.8;
        f.rect.x = f.baseX + Math.sin(f.phase) * 10;
        f.rect.y = f.baseY + Math.cos(f.phase * 1.3) * 6;
      }
    }

    const controlsEnabled = this.started && !this.paused && !this.modalOpen;
    this.player.update(delta, controlsEnabled, this.mobileInput);

    // Subtle sky transition by current world + gentle day/night shift
    const currentZone = getWorldAtX(this.player.sprite.x);
    this.skyOverlay.setFillStyle(currentZone.skyTop, 1);

    if (this.dayNightEnabled && !currentZone.isUnderground && !this.reducedMotion) {
      this.dayNightPhase += dt * 0.045;
      // Keep tint <= 0.24 so environment & contrast remain crisp and readable
      const nightAmount = Math.max(0, Math.sin(this.dayNightPhase)) * 0.24;
      this.nightTintOverlay.setAlpha(nightAmount);
    } else if (currentZone.isUnderground) {
      this.nightTintOverlay.setAlpha(0.08);
    } else {
      this.nightTintOverlay.setAlpha(0);
    }

    // Track visited worlds
    if (currentZone.id !== this.lastWorldId) {
      this.lastWorldId = currentZone.id;
      this.visitedWorlds.add(currentZone.id);
      this.checkWorldTravelerAchievement();
    }

    // Checkpoints activation
    for (const cp of this.checkpointNodes) {
      if (Math.abs(this.player.sprite.x - cp.x) < 44 && !this.checkpoints.isActivated(cp.worldId)) {
        const isNew = this.checkpoints.activate({
          worldId: cp.worldId,
          worldName: cp.worldName,
          x: cp.x,
          y: cp.y,
        });
        cp.sprite.setFrame(1);
        if (isNew && this.started) {
          audioManager.playCheckpoint();
          gameEvents.emit("checkpoint:activated", {
            worldId: cp.worldId,
            title: cp.worldName,
          });
        }
      }
    }

    // Collectibles pickup
    for (const col of this.collectibles) {
      if (col.collected) continue;
      const dist = Phaser.Math.Distance.Between(
        this.player.sprite.x,
        this.player.sprite.y,
        col.sprite.x,
        col.sprite.y
      );
      if (dist < 34) {
        col.collected = true;
        col.sprite.setVisible(false);
        this.collectedIds.add(col.id);
        audioManager.playCollectible();
        if (
          this.collectedIds.size >= PORTFOLIO_DATA.collectibles.length &&
          !this.unlockedAchievements.has("ach-gem-collector")
        ) {
          this.unlockedAchievements.add("ach-gem-collector");
          audioManager.playAchievement();
          gameEvents.emit("achievement:unlocked", {
            id: "ach-gem-collector",
            title: "Gem Collector",
          });
        }
        gameEvents.emit("collectible:found", {
          id: col.id,
          title: col.title,
          fact: col.fact,
          collectedCount: this.collectedIds.size,
          totalCount: PORTFOLIO_DATA.collectibles.length,
        });
      }
    }

    // Interaction proximity prompt & E / mobile trigger
    const target = controlsEnabled
      ? this.interaction.update(this.player.sprite.x, this.player.sprite.y)
      : null;

    if (target) {
      const obj = this.interaction.getCurrentTarget();
      this.promptBadge.setVisible(true);
      this.promptBadge.setPosition(
        obj ? obj.x : this.player.sprite.x,
        (obj ? obj.y : this.player.sprite.y) - 56
      );
      this.promptBadgeText.setText(target.promptText);
      const boxW = Math.max(140, this.promptBadgeText.width + 22);
      this.promptBadgeBg.setSize(boxW, 24);

      const keyTriggered =
        this.interactLatch ||
        Boolean(this.keyE && Phaser.Input.Keyboard.JustDown(this.keyE));
      this.interactLatch = false;
      const mobileTriggered = this.mobileInput.interact && !this.mobileInteractLatch;
      if (keyTriggered || mobileTriggered) {
        this.handleTriggerInteraction(target);
      }
    } else {
      this.interactLatch = false;
      this.promptBadge.setVisible(false);
    }
    this.mobileInteractLatch = this.mobileInput.interact;

    // Emit periodic snapshot or immediate update on prompt/world change
    this.snapshotTimer += delta;
    const promptId = target?.id ?? null;
    if (promptId !== this.lastPromptId || this.snapshotTimer >= 180) {
      this.lastPromptId = promptId;
      this.snapshotTimer = 0;
      this.emitSnapshot(target);
    }
  }

  private cleanup() {
    this.unsubscribeEvents();
    this.interaction.clear();
  }
}

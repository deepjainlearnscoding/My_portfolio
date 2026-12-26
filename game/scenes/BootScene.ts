import * as Phaser from "phaser";

export class BootScene extends Phaser.Scene {
  private failedAssets = new Set<string>();

  constructor() {
    super({ key: "BootScene" });
  }

  preload() {
    this.load.on(Phaser.Loader.Events.FILE_LOAD_ERROR, (file: Phaser.Loader.File) => {
      this.failedAssets.add(file.key);
    });

    this.load.spritesheet("deep", "/assets/characters/deep.png", {
      frameWidth: 32,
      frameHeight: 40,
    });
    this.load.spritesheet("blocks", "/assets/environments/blocks.png", {
      frameWidth: 32,
      frameHeight: 32,
    });
    this.load.spritesheet("checkpoint", "/assets/objects/checkpoint.png", {
      frameWidth: 32,
      frameHeight: 64,
    });
    this.load.spritesheet("portal", "/assets/objects/portal.png", {
      frameWidth: 80,
      frameHeight: 112,
    });
    this.load.spritesheet("collectible", "/assets/objects/collectible.png", {
      frameWidth: 24,
      frameHeight: 24,
    });
    this.load.spritesheet("lever", "/assets/objects/lever.png", {
      frameWidth: 32,
      frameHeight: 32,
    });
    this.load.spritesheet("guild-npc", "/assets/characters/guild-npc.png", {
      frameWidth: 32,
      frameHeight: 40,
    });

    this.load.image("house", "/assets/objects/house.png");
    this.load.image("sign", "/assets/objects/sign.png");
    this.load.image("crafting-table", "/assets/objects/crafting-table.png");
    this.load.image("enchanting-table", "/assets/objects/enchanting-table.png");
    this.load.image("bookshelf", "/assets/objects/bookshelf.png");
    this.load.image("furnace", "/assets/objects/furnace.png");
    this.load.image("mine-entrance", "/assets/objects/mine-entrance.png");
    this.load.image("minecart", "/assets/objects/minecart.png");
    this.load.image("chest", "/assets/objects/chest.png");
    this.load.image("trophy", "/assets/objects/trophy.png");
    this.load.image("duck", "/assets/objects/duck.png");
    this.load.image("cloud", "/assets/objects/cloud.png");
    this.load.image("lantern", "/assets/objects/lantern.png");
    this.load.image("guild-hall", "/assets/objects/guild-hall.png");
    this.load.image("mission-board", "/assets/objects/mission-board.png");
    this.load.image("guild-table", "/assets/objects/guild-table.png");
  }

  create() {
    // Graceful fallback texture generation if any asset failed to load
    const ensureFallback = (key: string, w: number, h: number, color: number) => {
      if (this.failedAssets.has(key) || !this.textures.exists(key)) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(color, 1);
        g.fillRect(0, 0, w, h);
        g.lineStyle(2, 0xe9e0c8, 1);
        g.strokeRect(1, 1, w - 2, h - 2);
        g.generateTexture(key, w, h);
        g.destroy();
      }
    };

    ensureFallback("deep", 32, 40, 0x344b35);
    ensureFallback("blocks", 32, 32, 0xb58b5b);
    ensureFallback("house", 160, 144, 0x788c50);
    ensureFallback("portal", 80, 112, 0x4ba39d);

    this.scene.start("WorldScene");
  }
}

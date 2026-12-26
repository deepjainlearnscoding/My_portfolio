import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, "public", "assets");

// Minimal pure-Node RGBA PNG encoder
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  const crcVal = crc32(Buffer.concat([typeBuf, data]));
  crcBuf.writeUInt32BE(crcVal, 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter none
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", compressed),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

function hexToRgba(hex, alpha = 255) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b, alpha];
}

class PixelCanvas {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.buf = Buffer.alloc(width * height * 4, 0);
  }

  set(x, y, hex, alpha = 255) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    if (ix < 0 || iy < 0 || ix >= this.width || iy >= this.height) return;
    const [r, g, b, a] = typeof hex === "string" ? hexToRgba(hex, alpha) : hex;
    const idx = (iy * this.width + ix) * 4;
    if (a === 255) {
      this.buf[idx] = r;
      this.buf[idx + 1] = g;
      this.buf[idx + 2] = b;
      this.buf[idx + 3] = 255;
    } else if (a > 0) {
      const srcA = a / 255;
      const dstA = this.buf[idx + 3] / 255;
      const outA = srcA + dstA * (1 - srcA);
      if (outA > 0) {
        this.buf[idx] = Math.round((r * srcA + this.buf[idx] * dstA * (1 - srcA)) / outA);
        this.buf[idx + 1] = Math.round((g * srcA + this.buf[idx + 1] * dstA * (1 - srcA)) / outA);
        this.buf[idx + 2] = Math.round((b * srcA + this.buf[idx + 2] * dstA * (1 - srcA)) / outA);
        this.buf[idx + 3] = Math.round(outA * 255);
      }
    }
  }

  rect(x, y, w, h, hex, alpha = 255) {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        this.set(x + dx, y + dy, hex, alpha);
      }
    }
  }

  blit(src, destX, destY) {
    for (let y = 0; y < src.height; y++) {
      for (let x = 0; x < src.width; x++) {
        const idx = (y * src.width + x) * 4;
        const a = src.buf[idx + 3];
        if (a > 0) {
          this.set(
            destX + x,
            destY + y,
            [src.buf[idx], src.buf[idx + 1], src.buf[idx + 2], a]
          );
        }
      }
    }
  }

  save(relPath) {
    const outPath = path.join(ASSETS_DIR, relPath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, encodePNG(this.width, this.height, this.buf));
    console.log("Generated:", relPath);
  }
}

// Deterministic pseudo-random helper for pixel textures
function hash2d(x, y, seed = 1) {
  let n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

// Color Palette
const PAL = {
  forest: "#344B35",
  forestDark: "#243525",
  moss: "#788C50",
  mossLight: "#96AC68",
  dirt: "#B58B5B",
  dirtDark: "#8A633C",
  dirtLight: "#CAA475",
  sand: "#D8C49A",
  cream: "#E9E0C8",
  ink: "#1B1917",
  bark: "#593E28",
  barkDark: "#3D2919",
  stone: "#6F7470",
  stoneDark: "#4B504C",
  stoneLight: "#929792",
  cavern: "#333736",
  cavernDark: "#222524",
  amber: "#D99B26",
  amberLight: "#F5CE6C",
  portal: "#4BA39D",
  portalLight: "#8EE8E1",
  redstone: "#B84A39",
  redstoneLight: "#E8715E",
  hair: "#231B17",
  hairHi: "#3B2E28",
  skin: "#E5B88B",
  skinShadow: "#C69367",
  pants: "#272C30",
  pantsDark: "#1B1F22",
};

// =========================================================================
// 1. PLAYER CHARACTER MASTER DESIGN & 26-FRAME SPRITESHEET (32x40 per frame)
// =========================================================================
function drawCharacterFrame(pose) {
  const c = new PixelCanvas(32, 40);
  // Master proportions (facing right by default; Phaser flipX handles left):
  // Head: 12x12, Torso/Hoodie: 10x12, Legs: 9px tall, Backpack: on left side (back)
  const {
    bodyY = 0,
    headY = 0,
    leanX = 0,
    armFront = { dx: 0, dy: 0, reach: 0 },
    armBack = { dx: 0, dy: 0 },
    legLeft = { dx: 0, dy: 0, h: 7 },
    legRight = { dx: 0, dy: 0, h: 7 },
    squash = 0,
    interactGlow = false,
  } = pose;

  const cx = 16 + leanX;
  const baseTop = 4 + bodyY + squash;

  // Backpack (behind torso on the left side)
  const bpX = cx - 8;
  const bpY = baseTop + 13;
  c.rect(bpX, bpY, 5, 9, PAL.ink);
  c.rect(bpX + 1, bpY + 1, 3, 7, PAL.dirtDark);
  c.rect(bpX + 1, bpY + 1, 3, 3, PAL.dirt);
  c.set(bpX + 2, bpY + 4, PAL.sand); // brass buckle

  // Back arm
  const baX = cx - 5 + armBack.dx;
  const baY = baseTop + 13 + armBack.dy;
  c.rect(baX, baY, 3, 7, PAL.forestDark);
  c.rect(baX, baY + 6, 3, 2, PAL.skinShadow);

  // Legs & Sneakers
  // Back leg
  const llX = cx - 4 + legLeft.dx;
  const llY = baseTop + 23 + legLeft.dy;
  c.rect(llX, llY, 4, legLeft.h, PAL.pantsDark);
  c.rect(llX, llY + legLeft.h, 5, 3, PAL.ink);
  c.rect(llX + 1, llY + legLeft.h, 3, 2, PAL.dirtDark);
  c.rect(llX, llY + legLeft.h + 2, 5, 1, PAL.sand);

  // Front leg
  const rlX = cx + 1 + legRight.dx;
  const rlY = baseTop + 23 + legRight.dy;
  c.rect(rlX, rlY, 4, legRight.h, PAL.pants);
  c.rect(rlX, rlY + legRight.h, 5, 3, PAL.ink);
  c.rect(rlX + 1, rlY + legRight.h, 3, 2, PAL.moss);
  c.rect(rlX, rlY + legRight.h + 2, 5, 1, PAL.cream);

  // Torso (Forest Green Hoodie + Moss Pocket + Cream Drawstrings)
  const tx = cx - 5;
  const ty = baseTop + 12;
  c.rect(tx - 1, ty, 12, 12, PAL.ink); // outline
  c.rect(tx, ty + 1, 10, 10, PAL.forest);
  c.rect(tx, ty + 1, 3, 10, PAL.forestDark); // shading on back
  c.rect(tx + 3, ty + 7, 6, 3, PAL.moss); // front hoodie pocket
  c.rect(tx + 4, ty + 1, 5, 2, PAL.moss); // hood collar
  // Cream drawstrings
  c.rect(tx + 6, ty + 3, 1, 3, PAL.cream);
  c.rect(tx + 8, ty + 3, 1, 3, PAL.cream);

  // Head (Consistent master design)
  const hx = cx - 6;
  const hy = baseTop + headY;
  // Outline
  c.rect(hx - 1, hy, 14, 13, PAL.ink);
  // Hair base + bangs
  c.rect(hx, hy + 1, 12, 5, PAL.hair);
  c.rect(hx + 2, hy + 1, 6, 2, PAL.hairHi);
  c.rect(hx, hy + 5, 3, 5, PAL.hair); // back hair / sideburn
  c.set(hx + 10, hy + 5, PAL.hair); // front bang tuft
  c.set(hx + 6, hy + 5, PAL.hair);
  // Face
  c.rect(hx + 3, hy + 5, 9, 7, PAL.skin);
  c.rect(hx + 3, hy + 10, 9, 2, PAL.skinShadow);
  // Ear
  c.rect(hx + 2, hy + 7, 2, 2, PAL.skinShadow);
  // Eyes (facing right)
  c.rect(hx + 7, hy + 7, 2, 2, PAL.ink);
  c.set(hx + 7, hy + 7, PAL.cream); // subtle eye shine
  c.rect(hx + 11, hy + 7, 1, 2, PAL.ink);
  // Subtle smile / expression pixel
  c.rect(hx + 9, hy + 10, 2, 1, "#9B6847");

  // Front arm (with reach for interact)
  const faX = cx + 1 + armFront.dx;
  const faY = baseTop + 13 + armFront.dy;
  if (armFront.reach > 0) {
    c.rect(faX, faY, 6 + armFront.reach, 3, PAL.forest);
    c.rect(faX + 5 + armFront.reach, faY, 3, 3, PAL.skin);
    if (interactGlow) {
      c.rect(faX + 8 + armFront.reach, faY - 1, 3, 4, PAL.amberLight, 200);
      c.set(faX + 9 + armFront.reach, faY, PAL.cream);
    }
  } else {
    c.rect(faX, faY, 4, 7, PAL.forest);
    c.rect(faX + 1, faY + 1, 2, 5, PAL.moss);
    c.rect(faX, faY + 7, 3, 2, PAL.skin);
  }

  return c;
}

function generatePlayerAssets() {
  const frames = [
    // 0..3: Idle
    drawCharacterFrame({ bodyY: 0, headY: 0 }),
    drawCharacterFrame({ bodyY: 0, headY: 0, armFront: { dx: 0, dy: 1, reach: 0 } }),
    drawCharacterFrame({ bodyY: 1, headY: 1, legLeft: { dx: 0, dy: -1, h: 7 }, legRight: { dx: 0, dy: -1, h: 7 } }),
    drawCharacterFrame({ bodyY: 0, headY: 0 }),

    // 4..9: Walk
    drawCharacterFrame({
      legLeft: { dx: -2, dy: 0, h: 7 },
      legRight: { dx: 2, dy: -1, h: 6 },
      armFront: { dx: -2, dy: 0, reach: 0 },
      armBack: { dx: 2, dy: 0 },
    }),
    drawCharacterFrame({
      bodyY: -1,
      headY: -1,
      legLeft: { dx: -1, dy: 0, h: 7 },
      legRight: { dx: 1, dy: 0, h: 7 },
      armFront: { dx: -1, dy: 0, reach: 0 },
      armBack: { dx: 1, dy: 0 },
    }),
    drawCharacterFrame({
      legLeft: { dx: 0, dy: 0, h: 7 },
      legRight: { dx: 0, dy: 0, h: 7 },
    }),
    drawCharacterFrame({
      legLeft: { dx: 2, dy: -1, h: 6 },
      legRight: { dx: -2, dy: 0, h: 7 },
      armFront: { dx: 2, dy: 0, reach: 0 },
      armBack: { dx: -2, dy: 0 },
    }),
    drawCharacterFrame({
      bodyY: -1,
      headY: -1,
      legLeft: { dx: 1, dy: 0, h: 7 },
      legRight: { dx: -1, dy: 0, h: 7 },
      armFront: { dx: 1, dy: 0, reach: 0 },
      armBack: { dx: -1, dy: 0 },
    }),
    drawCharacterFrame({
      legLeft: { dx: 0, dy: 0, h: 7 },
      legRight: { dx: 0, dy: 0, h: 7 },
    }),

    // 10..15: Run
    drawCharacterFrame({
      leanX: 1,
      bodyY: 1,
      headY: 1,
      legLeft: { dx: -4, dy: -1, h: 6 },
      legRight: { dx: 3, dy: -2, h: 6 },
      armFront: { dx: -3, dy: -1, reach: 0 },
      armBack: { dx: 3, dy: -1 },
    }),
    drawCharacterFrame({
      leanX: 1,
      bodyY: -1,
      headY: -1,
      legLeft: { dx: -2, dy: 0, h: 7 },
      legRight: { dx: 2, dy: -1, h: 6 },
      armFront: { dx: -1, dy: 0, reach: 0 },
      armBack: { dx: 2, dy: 0 },
    }),
    drawCharacterFrame({
      leanX: 1,
      legLeft: { dx: 0, dy: -1, h: 6 },
      legRight: { dx: 0, dy: 0, h: 7 },
      armFront: { dx: 2, dy: -1, reach: 0 },
      armBack: { dx: -2, dy: 0 },
    }),
    drawCharacterFrame({
      leanX: 1,
      bodyY: 1,
      headY: 1,
      legLeft: { dx: 3, dy: -2, h: 6 },
      legRight: { dx: -4, dy: -1, h: 6 },
      armFront: { dx: 3, dy: -1, reach: 0 },
      armBack: { dx: -3, dy: -1 },
    }),
    drawCharacterFrame({
      leanX: 1,
      bodyY: -1,
      headY: -1,
      legLeft: { dx: 2, dy: -1, h: 6 },
      legRight: { dx: -2, dy: 0, h: 7 },
      armFront: { dx: 1, dy: 0, reach: 0 },
      armBack: { dx: -2, dy: 0 },
    }),
    drawCharacterFrame({
      leanX: 1,
      legLeft: { dx: 0, dy: 0, h: 7 },
      legRight: { dx: 0, dy: -1, h: 6 },
      armFront: { dx: -2, dy: 0, reach: 0 },
      armBack: { dx: 2, dy: -1 },
    }),

    // 16..17: Jump
    drawCharacterFrame({
      bodyY: 2,
      headY: 2,
      squash: 1,
      legLeft: { dx: -1, dy: -2, h: 5 },
      legRight: { dx: 1, dy: -2, h: 5 },
      armFront: { dx: 1, dy: -2, reach: 0 },
      armBack: { dx: -1, dy: -2 },
    }),
    drawCharacterFrame({
      bodyY: -2,
      headY: -2,
      legLeft: { dx: -2, dy: -2, h: 6 },
      legRight: { dx: 2, dy: -3, h: 5 },
      armFront: { dx: 2, dy: -4, reach: 0 },
      armBack: { dx: -2, dy: -3 },
    }),

    // 18..19: Fall
    drawCharacterFrame({
      bodyY: -1,
      headY: -1,
      legLeft: { dx: -1, dy: -1, h: 6 },
      legRight: { dx: 2, dy: -2, h: 6 },
      armFront: { dx: 2, dy: -5, reach: 0 },
      armBack: { dx: -2, dy: -4 },
    }),
    drawCharacterFrame({
      bodyY: 0,
      headY: 0,
      legLeft: { dx: -2, dy: 0, h: 6 },
      legRight: { dx: 1, dy: -1, h: 6 },
      armFront: { dx: 3, dy: -4, reach: 0 },
      armBack: { dx: -2, dy: -5 },
    }),

    // 20..21: Land
    drawCharacterFrame({
      bodyY: 3,
      headY: 3,
      squash: 2,
      legLeft: { dx: -2, dy: -3, h: 5 },
      legRight: { dx: 2, dy: -3, h: 5 },
      armFront: { dx: 2, dy: 0, reach: 0 },
      armBack: { dx: -2, dy: 0 },
    }),
    drawCharacterFrame({
      bodyY: 1,
      headY: 1,
      legLeft: { dx: -1, dy: -1, h: 6 },
      legRight: { dx: 1, dy: -1, h: 6 },
    }),

    // 22..25: Interact
    drawCharacterFrame({
      leanX: 1,
      armFront: { dx: 1, dy: -1, reach: 2 },
    }),
    drawCharacterFrame({
      leanX: 1,
      armFront: { dx: 2, dy: -2, reach: 4 },
      interactGlow: true,
    }),
    drawCharacterFrame({
      leanX: 1,
      armFront: { dx: 2, dy: -2, reach: 4 },
      interactGlow: true,
    }),
    drawCharacterFrame({
      leanX: 0,
      armFront: { dx: 1, dy: -1, reach: 1 },
    }),
  ];

  const sheet = new PixelCanvas(32 * frames.length, 40);
  frames.forEach((frame, idx) => sheet.blit(frame, idx * 32, 0));
  sheet.save("characters/deep.png");

  // 32x32 portrait cropped & framed for UI Dialogue Box
  const portrait = new PixelCanvas(32, 32);
  portrait.rect(0, 0, 32, 32, PAL.forestDark);
  portrait.rect(1, 1, 30, 30, PAL.forest);
  const idle = drawCharacterFrame({ bodyY: 0, headY: 0 });
  for (let y = 2; y < 28; y++) {
    for (let x = 4; x < 28; x++) {
      const idx = (y * 32 + x) * 4;
      if (idle.buf[idx + 3] > 0) {
        portrait.set(x + 2, y + 3, [
          idle.buf[idx],
          idle.buf[idx + 1],
          idle.buf[idx + 2],
          idle.buf[idx + 3],
        ]);
      }
    }
  }
  portrait.save("characters/deep-portrait.png");
}

// =========================================================================
// 2. WORLD TILESET (16 tiles x 32x32px -> 512x32px)
// =========================================================================
function drawBlock(type) {
  const c = new PixelCanvas(32, 32);
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const n = hash2d(x, y, type + 1);
      if (type === 0 || type === 3 || type === 13) {
        // Grass top + Dirt or Stone base
        const isForest = type === 3;
        const isMtn = type === 13;
        const grassEdge = 7 + (Math.floor(hash2d(Math.floor(x / 2), 0, type + 9) * 3));
        if (y < grassEdge) {
          const topCol = isForest
            ? n > 0.6 ? PAL.moss : PAL.forest
            : n > 0.65 ? PAL.mossLight : n > 0.25 ? PAL.moss : PAL.forest;
          c.set(x, y, topCol);
          if (y === 0) c.set(x, y, isForest ? PAL.moss : PAL.mossLight);
        } else if (isMtn) {
          c.set(x, y, n > 0.7 ? PAL.stoneLight : n > 0.3 ? PAL.stone : PAL.stoneDark);
        } else {
          c.set(x, y, n > 0.72 ? PAL.dirtLight : n > 0.28 ? PAL.dirt : PAL.dirtDark);
        }
      } else if (type === 1) {
        // Pure Dirt
        c.set(x, y, n > 0.74 ? PAL.dirtLight : n > 0.26 ? PAL.dirt : PAL.dirtDark);
      } else if (type === 2) {
        // Cobblestone Path
        const bx = Math.floor((x + (Math.floor(y / 8) % 2) * 4) / 8);
        const by = Math.floor(y / 8);
        const isJoint = x % 8 === 0 || y % 8 === 0;
        const bn = hash2d(bx, by, 33);
        c.set(x, y, isJoint ? PAL.stoneDark : bn > 0.5 ? PAL.stoneLight : PAL.stone);
      } else if (type === 4) {
        // Wooden Plank Platform
        const isPlankLine = y % 8 === 0 || y === 31;
        const plankTone = hash2d(Math.floor(x / 16), Math.floor(y / 8), 44);
        if (y < 3) {
          c.set(x, y, PAL.sand);
        } else if (isPlankLine) {
          c.set(x, y, PAL.barkDark);
        } else {
          c.set(x, y, plankTone > 0.5 ? PAL.dirt : PAL.dirtDark);
        }
      } else if (type === 5) {
        // Tree Log
        const barkStripe = (x + Math.floor(n * 2)) % 5 === 0;
        c.set(x, y, barkStripe ? PAL.barkDark : PAL.bark);
      } else if (type === 6) {
        // Tree Canopy Leaves
        const edge = x === 0 || x === 31 || y === 0 || y === 31;
        if (edge && n < 0.35) continue;
        c.set(x, y, n > 0.72 ? PAL.mossLight : n > 0.32 ? PAL.moss : PAL.forest);
      } else if (type === 7) {
        // Mine Stone Brick
        const mortar = y % 16 === 0 || (x + (Math.floor(y / 16) % 2) * 8) % 16 === 0;
        c.set(x, y, mortar ? PAL.cavernDark : n > 0.6 ? PAL.stone : PAL.stoneDark);
      } else if (type === 8 || type === 9 || type === 10 || type === 11) {
        // Cavern Stone & Ores
        c.set(x, y, n > 0.65 ? PAL.stoneDark : n > 0.25 ? PAL.cavern : PAL.cavernDark);
        const oreMask =
          (x >= 6 && x <= 11 && y >= 6 && y <= 11) ||
          (x >= 18 && x <= 24 && y >= 15 && y <= 21) ||
          (x >= 9 && x <= 14 && y >= 21 && y <= 26);
        if (type > 8 && oreMask && n > 0.35) {
          const oreHi = type === 9 ? PAL.mossLight : type === 10 ? PAL.amberLight : PAL.portalLight;
          const oreLo = type === 9 ? PAL.moss : type === 10 ? PAL.amber : PAL.portal;
          c.set(x, y, n > 0.65 ? oreHi : oreLo);
        }
      } else if (type === 12) {
        // Wooden Bridge Deck
        if (y < 10) {
          if (y === 0 || y === 1) c.set(x, y, PAL.dirtDark);
          else if (x === 0 || x === 15 || x === 31) c.set(x, y, PAL.bark);
        } else if (y < 22) {
          c.set(x, y, y === 10 ? PAL.sand : x % 8 === 0 ? PAL.barkDark : PAL.dirt);
        }
      } else if (type === 14) {
        // Mine Support Beam
        if (x < 6 || x >= 26 || y < 6) {
          c.set(x, y, (x + y) % 4 === 0 ? PAL.barkDark : PAL.bark);
        }
      } else if (type === 15) {
        // Redstone Machinery Block
        const border = x < 2 || x >= 30 || y < 2 || y >= 30;
        const core = x >= 10 && x <= 21 && y >= 10 && y <= 21;
        if (border) c.set(x, y, PAL.cavernDark);
        else if (core) c.set(x, y, n > 0.5 ? PAL.redstoneLight : PAL.redstone);
        else c.set(x, y, PAL.stoneDark);
      }
    }
  }
  return c;
}

function generateTileset() {
  const count = 16;
  const sheet = new PixelCanvas(32 * count, 32);
  for (let i = 0; i < count; i++) {
    sheet.blit(drawBlock(i), i * 32, 0);
  }
  sheet.save("environments/blocks.png");
}

// =========================================================================
// 3. INTERACTIVE OBJECTS & PROPS
// =========================================================================
function generateObjects() {
  // Wooden House (160x144)
  {
    const c = new PixelCanvas(160, 144);
    // Roof (pitched mossy/wood shingles)
    for (let row = 0; row < 48; row++) {
      const margin = Math.max(0, 44 - row);
      const y = 8 + row;
      for (let x = margin; x < 160 - margin; x++) {
        const shingle = (x + row) % 8 === 0 || row % 6 === 0;
        c.set(x, y, shingle ? PAL.forestDark : row < 6 ? PAL.moss : PAL.forest);
      }
    }
    // Chimney
    c.rect(112, 6, 18, 34, PAL.stoneDark);
    c.rect(114, 8, 14, 30, PAL.stone);
    c.rect(110, 4, 22, 4, PAL.stoneLight);
    // Walls
    c.rect(18, 56, 124, 88, PAL.barkDark);
    c.rect(22, 56, 116, 84, PAL.sand);
    // Timber framing
    c.rect(22, 56, 8, 84, PAL.bark);
    c.rect(130, 56, 8, 84, PAL.bark);
    c.rect(22, 56, 116, 8, PAL.bark);
    c.rect(22, 134, 116, 10, PAL.stoneDark);
    // Door
    c.rect(64, 86, 32, 54, PAL.barkDark);
    c.rect(67, 89, 26, 51, PAL.dirtDark);
    c.rect(70, 93, 20, 16, PAL.dirt);
    c.rect(88, 114, 4, 4, PAL.amberLight); // doorknob
    // Warm lit windows
    for (const wx of [34, 104]) {
      c.rect(wx, 78, 22, 24, PAL.barkDark);
      c.rect(wx + 2, 80, 18, 20, PAL.amber);
      c.rect(wx + 4, 82, 14, 16, PAL.amberLight);
      c.rect(wx + 10, 80, 2, 20, PAL.bark);
      c.rect(wx + 2, 89, 18, 2, PAL.bark);
      // Flower box
      c.rect(wx - 1, 102, 24, 5, PAL.bark);
      c.rect(wx + 2, 99, 4, 3, PAL.mossLight);
      c.rect(wx + 9, 98, 4, 4, PAL.redstoneLight);
      c.rect(wx + 16, 99, 4, 3, PAL.mossLight);
    }
    c.save("objects/house.png");
  }

  // Wooden Sign (32x36)
  {
    const c = new PixelCanvas(32, 36);
    c.rect(14, 18, 4, 18, PAL.barkDark);
    c.rect(15, 18, 2, 18, PAL.bark);
    c.rect(2, 4, 28, 16, PAL.barkDark);
    c.rect(3, 5, 26, 14, PAL.dirt);
    c.rect(6, 8, 20, 2, PAL.barkDark);
    c.rect(6, 12, 16, 2, PAL.barkDark);
    c.rect(6, 15, 12, 2, PAL.barkDark);
    c.save("objects/sign.png");
  }

  // Crafting Table (48x48)
  {
    const c = new PixelCanvas(48, 48);
    c.rect(4, 12, 40, 36, PAL.barkDark);
    c.rect(6, 14, 36, 8, PAL.sand);
    // 3x3 crafting grid hint on top bevel
    for (let gx = 0; gx < 3; gx++) {
      c.rect(10 + gx * 10, 15, 8, 5, PAL.dirt);
    }
    c.rect(6, 24, 36, 22, PAL.dirtDark);
    // Legs & tools
    c.rect(10, 26, 12, 18, PAL.bark);
    c.rect(26, 26, 12, 18, PAL.bark);
    c.rect(12, 28, 4, 10, PAL.stoneLight); // saw blade
    c.rect(30, 28, 6, 4, PAL.amber); // hammer head
    c.rect(32, 32, 2, 9, PAL.sand);
    c.save("objects/crafting-table.png");
  }

  // Enchanting Table (48x52)
  {
    const c = new PixelCanvas(48, 52);
    // Floating book
    c.rect(15, 4, 18, 12, PAL.ink);
    c.rect(16, 5, 7, 10, PAL.cream);
    c.rect(25, 5, 7, 10, PAL.sand);
    c.rect(23, 5, 2, 10, PAL.amber);
    // Obsidian-like dark slate base
    c.rect(6, 24, 36, 28, PAL.cavernDark);
    c.rect(8, 26, 32, 24, PAL.cavern);
    // Crimson/Moss cloth runner
    c.rect(8, 24, 32, 6, PAL.redstone);
    c.rect(14, 24, 20, 12, PAL.redstoneLight);
    c.rect(10, 22, 4, 4, PAL.portalLight);
    c.rect(34, 22, 4, 4, PAL.portalLight);
    c.save("objects/enchanting-table.png");
  }

  // Bookshelf (48x56)
  {
    const c = new PixelCanvas(48, 56);
    c.rect(2, 2, 44, 54, PAL.barkDark);
    c.rect(5, 5, 38, 48, PAL.bark);
    const colors = [PAL.moss, PAL.cream, PAL.redstone, PAL.portal, PAL.amber, PAL.dirtLight];
    for (let shelf = 0; shelf < 3; shelf++) {
      const sy = 7 + shelf * 16;
      c.rect(6, sy, 36, 12, PAL.cavernDark);
      for (let b = 0; b < 7; b++) {
        const bh = 9 + ((b + shelf) % 3);
        c.rect(7 + b * 5, sy + (12 - bh), 4, bh, colors[(b + shelf * 2) % colors.length]);
      }
    }
    c.save("objects/bookshelf.png");
  }

  // Furnace / Redstone Station (48x48)
  {
    const c = new PixelCanvas(48, 48);
    c.rect(4, 6, 40, 42, PAL.stoneDark);
    c.rect(6, 8, 36, 38, PAL.stone);
    c.rect(10, 12, 28, 10, PAL.cavernDark);
    c.rect(12, 14, 24, 6, PAL.redstone); // redstone meter
    c.rect(14, 15, 8, 4, PAL.redstoneLight);
    // Ember hearth
    c.rect(12, 26, 24, 16, PAL.cavernDark);
    c.rect(15, 30, 18, 10, PAL.amber);
    c.rect(18, 32, 12, 8, PAL.amberLight);
    c.save("objects/furnace.png");
  }

  // Mine Entrance Archway (96x96)
  {
    const c = new PixelCanvas(96, 96);
    // Timber arch
    c.rect(8, 12, 80, 84, PAL.barkDark);
    c.rect(12, 16, 72, 80, PAL.bark);
    // Dark tunnel interior
    c.rect(22, 28, 52, 68, PAL.ink);
    c.rect(26, 32, 44, 64, PAL.cavernDark);
    // Rails inside
    c.rect(32, 92, 32, 4, PAL.stoneLight);
    // Hanging lantern
    c.rect(45, 22, 6, 4, PAL.cavern);
    c.rect(44, 26, 8, 10, PAL.amber);
    c.rect(46, 28, 4, 6, PAL.amberLight);
    // Nameplate wood beam
    c.rect(18, 6, 60, 14, PAL.sand);
    c.rect(20, 8, 56, 10, PAL.dirtDark);
    c.save("objects/mine-entrance.png");
  }

  // Minecart (56x40)
  {
    const c = new PixelCanvas(56, 40);
    c.rect(6, 10, 44, 20, PAL.stoneDark);
    c.rect(8, 12, 40, 16, PAL.stone);
    c.rect(6, 10, 44, 4, PAL.stoneLight);
    // Glowing gems inside
    c.rect(14, 5, 10, 6, PAL.portal);
    c.rect(16, 4, 6, 4, PAL.portalLight);
    c.rect(28, 6, 12, 5, PAL.amber);
    c.rect(30, 5, 6, 3, PAL.amberLight);
    // Wheels
    c.rect(12, 30, 8, 8, PAL.cavernDark);
    c.rect(14, 32, 4, 4, PAL.stoneLight);
    c.rect(36, 30, 8, 8, PAL.cavernDark);
    c.rect(38, 32, 4, 4, PAL.stoneLight);
    c.save("objects/minecart.png");
  }

  // Treasure Chest (40x36)
  {
    const c = new PixelCanvas(40, 36);
    c.rect(4, 8, 32, 26, PAL.barkDark);
    c.rect(6, 10, 28, 22, PAL.dirt);
    c.rect(6, 18, 28, 3, PAL.cavernDark);
    c.rect(17, 15, 6, 8, PAL.amberLight); // brass lock
    c.rect(6, 10, 28, 2, PAL.sand);
    c.save("objects/chest.png");
  }

  // Trophy Pedestal (48x64)
  {
    const c = new PixelCanvas(48, 64);
    // Pedestal
    c.rect(10, 34, 28, 30, PAL.stoneDark);
    c.rect(12, 36, 24, 26, PAL.stone);
    c.rect(8, 32, 32, 6, PAL.stoneLight);
    c.rect(8, 58, 32, 6, PAL.stoneDark);
    // Golden Trophy
    c.rect(14, 8, 20, 14, PAL.amber);
    c.rect(16, 10, 16, 10, PAL.amberLight);
    c.rect(10, 10, 4, 8, PAL.amber);
    c.rect(34, 10, 4, 8, PAL.amber);
    c.rect(21, 22, 6, 6, PAL.amber);
    c.rect(16, 28, 16, 4, PAL.amberLight);
    c.save("objects/trophy.png");
  }

  // Checkpoint Flag (2 frames x 32x64 -> 64x64)
  {
    const sheet = new PixelCanvas(64, 64);
    for (let f = 0; f < 2; f++) {
      const c = new PixelCanvas(32, 64);
      c.rect(6, 6, 4, 58, PAL.barkDark);
      c.rect(7, 6, 2, 58, PAL.sand);
      c.rect(5, 4, 6, 4, f === 1 ? PAL.amberLight : PAL.stoneLight);
      // Flag
      const flagCol = f === 1 ? PAL.mossLight : PAL.stone;
      const flagShade = f === 1 ? PAL.forest : PAL.stoneDark;
      c.rect(10, 10, 18, 12, flagShade);
      c.rect(10, 11, 16, 9, flagCol);
      if (f === 1) {
        c.rect(15, 13, 6, 5, PAL.amberLight);
      }
      sheet.blit(c, f * 32, 0);
    }
    sheet.save("objects/checkpoint.png");
  }

  // Contact Portal (4 frames x 80x112 -> 320x112)
  {
    const sheet = new PixelCanvas(320, 112);
    for (let f = 0; f < 4; f++) {
      const c = new PixelCanvas(80, 112);
      // Mossy stone pillar arch
      c.rect(8, 12, 64, 100, PAL.stoneDark);
      c.rect(12, 16, 56, 96, PAL.stone);
      c.rect(10, 14, 14, 10, PAL.moss);
      c.rect(54, 18, 14, 12, PAL.moss);
      // Portal swirl interior
      for (let y = 24; y < 104; y++) {
        for (let x = 20; x < 60; x++) {
          const dx = (x - 40) / 20;
          const dy = (y - 64) / 40;
          const r = Math.sqrt(dx * dx + dy * dy);
          const wave = Math.sin(r * 10 - f * 1.57 + Math.atan2(dy, dx) * 2);
          if (wave > 0.35) c.set(x, y, PAL.cream);
          else if (wave > -0.15) c.set(x, y, PAL.portalLight);
          else c.set(x, y, PAL.portal);
        }
      }
      // Runes on frame
      c.rect(13, 36, 4, 6, f % 2 === 0 ? PAL.portalLight : PAL.mossLight);
      c.rect(63, 36, 4, 6, f % 2 === 1 ? PAL.portalLight : PAL.mossLight);
      c.rect(13, 66, 4, 6, f % 2 === 1 ? PAL.portalLight : PAL.mossLight);
      c.rect(63, 66, 4, 6, f % 2 === 0 ? PAL.portalLight : PAL.mossLight);
      sheet.blit(c, f * 80, 0);
    }
    sheet.save("objects/portal.png");
  }

  // Collectible Gem (4 frames x 24x24 -> 96x24)
  {
    const sheet = new PixelCanvas(96, 24);
    for (let f = 0; f < 4; f++) {
      const c = new PixelCanvas(24, 24);
      const bob = f === 1 ? -1 : f === 3 ? 1 : 0;
      const w = f === 2 ? 6 : 10;
      const x0 = 12 - Math.floor(w / 2);
      c.rect(x0 - 1, 5 + bob, w + 2, 14, PAL.ink);
      c.rect(x0, 6 + bob, w, 12, PAL.amber);
      c.rect(x0 + 2, 8 + bob, Math.max(2, w - 4), 8, PAL.amberLight);
      c.set(x0 + 2, 8 + bob, PAL.cream);
      sheet.blit(c, f * 24, 0);
    }
    sheet.save("objects/collectible.png");
  }

  // Easter Egg: Rubber Duck (24x24)
  {
    const c = new PixelCanvas(24, 24);
    c.rect(6, 11, 12, 8, PAL.amber);
    c.rect(7, 10, 10, 8, PAL.amberLight);
    c.rect(11, 5, 7, 6, PAL.amberLight);
    c.rect(17, 7, 4, 2, PAL.redstoneLight); // beak
    c.set(14, 7, PAL.ink); // eye
    c.save("objects/duck.png");
  }

  // Easter Egg: Redstone Lever (2 frames x 32x32 -> 64x32)
  {
    const sheet = new PixelCanvas(64, 32);
    for (let f = 0; f < 2; f++) {
      const c = new PixelCanvas(32, 32);
      c.rect(8, 22, 16, 10, PAL.stoneDark);
      c.rect(10, 24, 12, 6, PAL.stone);
      if (f === 0) {
        c.rect(10, 12, 4, 12, PAL.bark);
        c.rect(8, 8, 6, 5, PAL.redstone);
      } else {
        c.rect(18, 12, 4, 12, PAL.bark);
        c.rect(18, 8, 6, 5, PAL.redstoneLight);
      }
      sheet.blit(c, f * 32, 0);
    }
    sheet.save("objects/lever.png");
  }

  // Cloud (96x40)
  {
    const c = new PixelCanvas(96, 40);
    c.rect(16, 16, 64, 18, PAL.cream);
    c.rect(28, 8, 40, 14, PAL.cream);
    c.rect(10, 22, 76, 12, PAL.cream);
    c.rect(16, 30, 64, 4, PAL.sand);
    c.save("objects/cloud.png");
  }

  // Lantern (24x36)
  {
    const c = new PixelCanvas(24, 36);
    c.rect(11, 0, 2, 10, PAL.cavernDark);
    c.rect(6, 10, 12, 4, PAL.cavernDark);
    c.rect(7, 14, 10, 14, PAL.amber);
    c.rect(9, 16, 6, 10, PAL.amberLight);
    c.rect(6, 28, 12, 4, PAL.cavernDark);
    c.save("objects/lantern.png");
  }

  // Guild Hall Building (224x160)
  {
    const c = new PixelCanvas(224, 160);
    // Pitched warm-timber & moss-slate roof
    for (let row = 0; row < 54; row++) {
      const margin = Math.max(4, 52 - row);
      const y = 8 + row;
      for (let x = margin; x < 224 - margin; x++) {
        const shingle = (x + row) % 10 === 0 || row % 7 === 0;
        c.set(x, y, shingle ? PAL.forestDark : row < 8 ? PAL.moss : PAL.forest);
      }
    }
    // Roof ridge beam & dormer banner
    c.rect(86, 18, 52, 24, PAL.barkDark);
    c.rect(89, 21, 46, 18, PAL.amber);
    c.rect(93, 24, 38, 12, PAL.cream);
    c.rect(108, 26, 8, 8, PAL.forest);

    // Timber & cream plaster guild walls
    c.rect(18, 62, 188, 98, PAL.barkDark);
    c.rect(22, 62, 180, 90, PAL.sand);
    // Timber posts & crossbeams
    for (const px of [22, 68, 150, 194]) {
      c.rect(px, 62, 8, 90, PAL.bark);
    }
    c.rect(22, 62, 180, 8, PAL.bark);
    c.rect(22, 102, 180, 6, PAL.barkDark);
    // Stone base
    c.rect(18, 146, 188, 14, PAL.stoneDark);
    c.rect(20, 148, 184, 10, PAL.stone);

    // Grand Double Oak Doors
    c.rect(88, 94, 48, 58, PAL.barkDark);
    c.rect(92, 98, 19, 54, PAL.dirtDark);
    c.rect(113, 98, 19, 54, PAL.dirtDark);
    c.rect(95, 104, 13, 18, PAL.dirt);
    c.rect(116, 104, 13, 18, PAL.dirt);
    c.rect(107, 124, 3, 4, PAL.amberLight);
    c.rect(114, 124, 3, 4, PAL.amberLight);

    // Warm lit guild windows
    for (const wx of [38, 162]) {
      c.rect(wx, 74, 24, 24, PAL.barkDark);
      c.rect(wx + 2, 76, 20, 20, PAL.amber);
      c.rect(wx + 4, 78, 16, 16, PAL.amberLight);
      c.rect(wx + 11, 76, 2, 20, PAL.bark);
      c.rect(wx + 2, 85, 20, 2, PAL.bark);
    }

    // Hanging Guild Banners beside doors
    for (const bx of [76, 140]) {
      c.rect(bx, 76, 10, 24, PAL.redstone);
      c.rect(bx + 2, 78, 6, 18, PAL.redstoneLight);
      c.rect(bx + 3, 82, 4, 6, PAL.amberLight);
    }
    c.save("objects/guild-hall.png");
  }

  // Guild Mission Board (96x72)
  {
    const c = new PixelCanvas(96, 72);
    // Wooden posts
    c.rect(10, 14, 6, 58, PAL.barkDark);
    c.rect(80, 14, 6, 58, PAL.barkDark);
    // Board frame & cork/plank backing
    c.rect(4, 10, 88, 44, PAL.barkDark);
    c.rect(7, 13, 82, 38, PAL.dirtDark);
    c.rect(9, 15, 78, 34, PAL.dirt);
    // 4 Pinned Mission Parchment Cards
    const cardXs = [13, 31, 49, 67];
    for (let i = 0; i < cardXs.length; i++) {
      const cx = cardXs[i];
      c.rect(cx, 19, 14, 20, PAL.cream);
      c.rect(cx + 5, 18, 4, 3, i % 2 === 0 ? PAL.redstone : PAL.portal); // pin
      c.rect(cx + 2, 24, 10, 2, PAL.barkDark);
      c.rect(cx + 2, 28, 8, 2, PAL.stone);
      c.rect(cx + 2, 32, 9, 2, PAL.stone);
    }
    // Top roof trim & small lantern
    c.rect(2, 6, 92, 6, PAL.forestDark);
    c.rect(44, 0, 8, 6, PAL.amberLight);
    c.save("objects/mission-board.png");
  }

  // Guild Table & Chairs with Maps/Documents (80x44)
  {
    const c = new PixelCanvas(80, 44);
    // Left & Right wooden chairs
    c.rect(4, 20, 4, 24, PAL.barkDark);
    c.rect(4, 30, 14, 4, PAL.bark);
    c.rect(14, 32, 4, 12, PAL.barkDark);
    c.rect(72, 20, 4, 24, PAL.barkDark);
    c.rect(62, 30, 14, 4, PAL.bark);
    c.rect(62, 32, 4, 12, PAL.barkDark);

    // Table top & legs
    c.rect(18, 24, 44, 6, PAL.barkDark);
    c.rect(20, 25, 40, 4, PAL.sand);
    c.rect(22, 30, 5, 14, PAL.barkDark);
    c.rect(53, 30, 5, 14, PAL.barkDark);
    // Map parchment, pinned scroll & warm lantern on table
    c.rect(24, 20, 16, 5, PAL.cream);
    c.rect(27, 21, 8, 2, PAL.moss);
    c.rect(44, 21, 8, 4, PAL.cream);
    c.rect(54, 15, 6, 9, PAL.amber);
    c.rect(55, 17, 4, 5, PAL.amberLight);
    c.save("objects/guild-table.png");
  }

  // Distinct Outreach Colleague NPC (2 frames x 32x40 -> 64x40)
  {
    const sheet = new PixelCanvas(64, 40);
    for (let f = 0; f < 2; f++) {
      const c = new PixelCanvas(32, 40);
      const bob = f === 1 ? 1 : 0;
      const top = 4 + bob;
      // Distinct warm auburn hair + bun/style & terracotta/amber guild tunic
      c.rect(9, top, 14, 13, PAL.ink);
      c.rect(10, top + 1, 12, 5, "#6E3B26");
      c.rect(18, top - 1, 5, 4, "#8C4D32");
      // Face
      c.rect(10, top + 5, 9, 7, PAL.skin);
      c.rect(10, top + 10, 9, 2, PAL.skinShadow);
      c.rect(12, top + 7, 2, 2, PAL.ink);
      c.set(12, top + 7, PAL.cream);
      c.rect(16, top + 7, 1, 2, PAL.ink);
      // Warm Amber/Terracotta Guild Vest + Cream Collar
      c.rect(10, top + 12, 12, 12, PAL.ink);
      c.rect(11, top + 13, 10, 10, PAL.redstone);
      c.rect(13, top + 13, 6, 10, PAL.cream);
      c.rect(14, top + 15, 4, 6, PAL.amber);
      // Clipboard / Scroll held in hand
      c.rect(6, top + 15 - bob, 5, 8, PAL.bark);
      c.rect(7, top + 16 - bob, 3, 6, PAL.cream);
      // Trousers & boots
      c.rect(11, top + 24, 4, 8, PAL.barkDark);
      c.rect(17, top + 24, 4, 8, PAL.barkDark);
      c.rect(10, top + 31, 5, 3, PAL.ink);
      c.rect(17, top + 31, 5, 3, PAL.ink);
      sheet.blit(c, f * 32, 0);
    }
    sheet.save("characters/guild-npc.png");

    // 32x32 portrait for NPC Dialogue
    const portrait = new PixelCanvas(32, 32);
    portrait.rect(0, 0, 32, 32, PAL.barkDark);
    portrait.rect(1, 1, 30, 30, PAL.dirtDark);
    for (let y = 2; y < 28; y++) {
      for (let x = 4; x < 28; x++) {
        const idx = (y * 32 + x) * 4;
        if (sheet.buf[idx + 3] > 0) {
          portrait.set(x + 2, y + 3, [
            sheet.buf[idx],
            sheet.buf[idx + 1],
            sheet.buf[idx + 2],
            sheet.buf[idx + 3],
          ]);
        }
      }
    }
    portrait.save("characters/guild-npc-portrait.png");
  }
}

generatePlayerAssets();
generateTileset();
generateObjects();
console.log("All pixel-art assets generated successfully.");

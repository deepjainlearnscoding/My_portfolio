import * as Phaser from "phaser";
import type { MobileInputState } from "@/game/events";
import { audioManager } from "@/game/systems/AudioManager";

export class Player {
  public sprite: Phaser.Physics.Arcade.Sprite;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys | null = null;
  private keyA: Phaser.Input.Keyboard.Key | null = null;
  private keyD: Phaser.Input.Keyboard.Key | null = null;
  private keySpace: Phaser.Input.Keyboard.Key | null = null;
  private keyW: Phaser.Input.Keyboard.Key | null = null;
  private keyUp: Phaser.Input.Keyboard.Key | null = null;
  private keyShift: Phaser.Input.Keyboard.Key | null = null;

  private wasOnGround = false;
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private landAnimTimer = 0;
  private interactAnimTimer = 0;
  private moveHoldTime = 0;
  private stepTimer = 0;
  private mobileJumpLatch = false;
  private jumpLatch = false;
  private keydownHandler: ((ev: KeyboardEvent) => void) | null = null;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    this.sprite = scene.physics.add.sprite(x, y, "deep", 0);
    this.sprite.setDepth(20);
    this.sprite.setCollideWorldBounds(true);

    const body = this.sprite.body as Phaser.Physics.Arcade.Body;
    body.setSize(18, 34);
    body.setOffset(7, 6);
    body.setMaxVelocity(320, 720);

    if (scene.input.keyboard) {
      this.cursors = scene.input.keyboard.createCursorKeys();
      this.keyA = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A, false);
      this.keyD = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D, false);
      this.keyW = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W, false);
      this.keyUp = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP, false);
      this.keySpace = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE, false);
      this.keyShift = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT, false);

      this.keydownHandler = (ev: KeyboardEvent) => {
        if (ev.repeat) return;
        const tag = (ev.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (ev.code === "Space" || ev.code === "ArrowUp" || ev.code === "KeyW") {
          this.jumpLatch = true;
        }
      };
      scene.input.keyboard.on("keydown", this.keydownHandler);
      scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        if (this.keydownHandler && scene.input.keyboard) {
          scene.input.keyboard.off("keydown", this.keydownHandler);
        }
      });
    }

    Player.createAnimations(scene);
    this.sprite.play("deep-idle");
  }

  public static createAnimations(scene: Phaser.Scene) {
    if (scene.anims.exists("deep-idle")) return;

    scene.anims.create({
      key: "deep-idle",
      frames: scene.anims.generateFrameNumbers("deep", { start: 0, end: 3 }),
      frameRate: 5,
      repeat: -1,
    });
    scene.anims.create({
      key: "deep-walk",
      frames: scene.anims.generateFrameNumbers("deep", { start: 4, end: 9 }),
      frameRate: 10,
      repeat: -1,
    });
    scene.anims.create({
      key: "deep-run",
      frames: scene.anims.generateFrameNumbers("deep", { start: 10, end: 15 }),
      frameRate: 14,
      repeat: -1,
    });
    scene.anims.create({
      key: "deep-jump",
      frames: scene.anims.generateFrameNumbers("deep", { start: 16, end: 17 }),
      frameRate: 10,
      repeat: 0,
    });
    scene.anims.create({
      key: "deep-fall",
      frames: scene.anims.generateFrameNumbers("deep", { start: 18, end: 19 }),
      frameRate: 8,
      repeat: -1,
    });
    scene.anims.create({
      key: "deep-land",
      frames: scene.anims.generateFrameNumbers("deep", { start: 20, end: 21 }),
      frameRate: 14,
      repeat: 0,
    });
    scene.anims.create({
      key: "deep-interact",
      frames: scene.anims.generateFrameNumbers("deep", { start: 22, end: 25 }),
      frameRate: 12,
      repeat: 0,
    });
  }

  public triggerInteract() {
    if (!this.sprite || !this.sprite.active || !this.sprite.anims) return;
    this.interactAnimTimer = 320;
    this.sprite.play("deep-interact", true);
  }

  public teleport(x: number, y: number) {
    if (!this.sprite || !this.sprite.scene) return;
    this.sprite.setPosition(x, y);
    const body = this.sprite.body as Phaser.Physics.Arcade.Body | null | undefined;
    if (body) {
      body.setVelocity(0, 0);
    }
  }

  public update(delta: number, controlsEnabled: boolean, mobile: MobileInputState) {
    if (!this.sprite || !this.sprite.scene) return;
    const body = this.sprite.body as Phaser.Physics.Arcade.Body | null | undefined;
    if (!body) return;
    const onGround = body.blocked.down || body.touching.down;

    if (onGround) {
      if (!this.wasOnGround && body.velocity.y >= 0) {
        this.landAnimTimer = 140;
        audioManager.playLand();
      }
      this.coyoteTimer = 95;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - delta);
    }

    if (this.landAnimTimer > 0) this.landAnimTimer = Math.max(0, this.landAnimTimer - delta);
    if (this.interactAnimTimer > 0) {
      this.interactAnimTimer = Math.max(0, this.interactAnimTimer - delta);
    }

    if (!controlsEnabled) {
      body.setVelocityX(0);
      if (this.interactAnimTimer <= 0 && this.sprite.anims.currentAnim?.key !== "deep-idle") {
        this.sprite.play("deep-idle", true);
      }
      this.wasOnGround = onGround;
      return;
    }

    const moveLeft = Boolean(this.cursors?.left.isDown || this.keyA?.isDown || mobile.left);
    const moveRight = Boolean(this.cursors?.right.isDown || this.keyD?.isDown || mobile.right);

    const keyJumpHeld =
      Boolean(this.keySpace?.isDown) ||
      Boolean(this.keyW?.isDown) ||
      Boolean(this.keyUp?.isDown);

    const keyJumpJustPressed =
      this.jumpLatch ||
      Boolean(this.keySpace && Phaser.Input.Keyboard.JustDown(this.keySpace)) ||
      Boolean(this.keyW && Phaser.Input.Keyboard.JustDown(this.keyW)) ||
      Boolean(this.keyUp && Phaser.Input.Keyboard.JustDown(this.keyUp));
    this.jumpLatch = false;

    const mobileJumpEdge = mobile.jump && !this.mobileJumpLatch;
    this.mobileJumpLatch = mobile.jump;

    if (keyJumpJustPressed || mobileJumpEdge || (onGround && keyJumpHeld)) {
      this.jumpBufferTimer = 120;
    } else {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - delta);
    }

    const dir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);
    if (dir !== 0) {
      this.moveHoldTime += delta;
      this.sprite.setFlipX(dir < 0);
    } else {
      this.moveHoldTime = 0;
    }

    const isSprinting = Boolean(this.keyShift?.isDown) || this.moveHoldTime > 420;
    const targetSpeed = dir * (isSprinting ? 275 : 205);

    if (dir !== 0) {
      const accel = onGround ? 0.28 : 0.18;
      body.setVelocityX(Phaser.Math.Linear(body.velocity.x, targetSpeed, accel));
    } else {
      const friction = onGround ? 0.34 : 0.12;
      const nextVx = Phaser.Math.Linear(body.velocity.x, 0, friction);
      body.setVelocityX(Math.abs(nextVx) < 6 ? 0 : nextVx);
    }

    // Jump execution with coyote time + jump buffer
    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      body.setVelocityY(-495);
      this.jumpBufferTimer = 0;
      this.coyoteTimer = 0;
      this.landAnimTimer = 0;
      audioManager.playJump();
    }

    // Footstep sound cadence
    if (onGround && dir !== 0) {
      this.stepTimer += delta;
      const interval = isSprinting ? 230 : 320;
      if (this.stepTimer >= interval) {
        this.stepTimer = 0;
        audioManager.playStep();
      }
    } else {
      this.stepTimer = 150;
    }

    // Animation state machine (all 7 required animations)
    if (this.interactAnimTimer > 0) {
      if (this.sprite.anims.currentAnim?.key !== "deep-interact") {
        this.sprite.play("deep-interact", true);
      }
    } else if (!onGround) {
      if (body.velocity.y < -20) {
        if (this.sprite.anims.currentAnim?.key !== "deep-jump") {
          this.sprite.play("deep-jump", true);
        }
      } else {
        if (this.sprite.anims.currentAnim?.key !== "deep-fall") {
          this.sprite.play("deep-fall", true);
        }
      }
    } else if (this.landAnimTimer > 0 && Math.abs(body.velocity.x) < 60) {
      if (this.sprite.anims.currentAnim?.key !== "deep-land") {
        this.sprite.play("deep-land", true);
      }
    } else if (Math.abs(body.velocity.x) > 220) {
      if (this.sprite.anims.currentAnim?.key !== "deep-run") {
        this.sprite.play("deep-run", true);
      }
    } else if (Math.abs(body.velocity.x) > 18) {
      if (this.sprite.anims.currentAnim?.key !== "deep-walk") {
        this.sprite.play("deep-walk", true);
      }
    } else {
      if (this.sprite.anims.currentAnim?.key !== "deep-idle") {
        this.sprite.play("deep-idle", true);
      }
    }

    this.wasOnGround = onGround;
  }
}

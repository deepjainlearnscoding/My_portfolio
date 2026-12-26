import type * as Phaser from "phaser";
import type { InteractableKind, InteractionTarget } from "@/game/events";

export interface RegisteredInteractable {
  id: string;
  kind: InteractableKind;
  title: string;
  promptText: string;
  payloadId?: string;
  x: number;
  y: number;
  radius: number;
  sprite?: Phaser.GameObjects.Image | Phaser.GameObjects.Sprite;
}

export class InteractionSystem {
  private items: RegisteredInteractable[] = [];
  private currentTarget: RegisteredInteractable | null = null;

  public register(item: RegisteredInteractable) {
    this.items.push(item);
  }

  public clear() {
    this.items = [];
    this.currentTarget = null;
  }

  public update(playerX: number, playerY: number): InteractionTarget | null {
    let best: RegisteredInteractable | null = null;
    let bestDist = Infinity;

    for (const item of this.items) {
      const dx = Math.abs(playerX - item.x);
      const dy = Math.abs(playerY - item.y);
      const dist = Math.hypot(dx, dy * 0.75);
      if (dist <= item.radius && dist < bestDist) {
        bestDist = dist;
        best = item;
      }
    }

    this.currentTarget = best;
    if (!best) return null;

    return {
      id: best.id,
      kind: best.kind,
      promptText: best.promptText,
      title: best.title,
      payloadId: best.payloadId,
    };
  }

  public getCurrentTarget(): RegisteredInteractable | null {
    return this.currentTarget;
  }
}

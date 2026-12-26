import type { WorldId } from "@/game/data/worlds";

export interface CheckpointState {
  worldId: WorldId;
  worldName: string;
  x: number;
  y: number;
}

const SESSION_KEY = "deeps_world_checkpoint_v1";

export class CheckpointSystem {
  private activated = new Set<WorldId>();
  private latest: CheckpointState | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      try {
        const raw = window.sessionStorage.getItem(SESSION_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CheckpointState;
          if (parsed && typeof parsed.x === "number" && typeof parsed.y === "number") {
            this.latest = parsed;
            this.activated.add(parsed.worldId);
          }
        }
      } catch {
        // Ignore storage access errors
      }
    }
  }

  public activate(state: CheckpointState): boolean {
    const isNew = !this.activated.has(state.worldId);
    this.activated.add(state.worldId);
    this.latest = state;
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
      } catch {
        // Ignore storage access errors
      }
    }
    return isNew;
  }

  public isActivated(worldId: WorldId): boolean {
    return this.activated.has(worldId);
  }

  public getLatest(): CheckpointState | null {
    return this.latest;
  }
}

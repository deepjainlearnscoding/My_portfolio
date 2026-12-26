import type { WorldId, WorldZone } from "@/game/data/worlds";

export type InteractableKind =
  | "house"
  | "sign"
  | "station"
  | "project"
  | "chest"
  | "trophy"
  | "guild"
  | "mission-board"
  | "npc"
  | "portal"
  | "duck"
  | "lever";

export interface InteractionTarget {
  id: string;
  kind: InteractableKind;
  promptText: string;
  title: string;
  payloadId?: string;
}

export interface MobileInputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  interact: boolean;
}

export interface CollectibleNotification {
  id: string;
  title: string;
  fact: string;
  collectedCount: number;
  totalCount: number;
}

export interface GameStateSnapshot {
  started: boolean;
  paused: boolean;
  currentWorld: WorldZone;
  visitedWorlds: WorldId[];
  progressPercent: number;
  playerX: number;
  latestCheckpoint: { worldId: WorldId; worldName: string; x: number; y: number } | null;
  collectedIds: string[];
  unlockedAchievements: string[];
  activePrompt: InteractionTarget | null;
  easterEggs: {
    duckFound: boolean;
    leverFlipped: boolean;
  };
}

type Listener<T = unknown> = (payload: T) => void;

class TypedEventBus {
  private listeners = new Map<string, Set<Listener>>();

  on<T = unknown>(event: string, fn: Listener<T>): () => void {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(fn as Listener);
    return () => {
      set?.delete(fn as Listener);
    };
  }

  emit<T = unknown>(event: string, payload?: T) {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const fn of set) {
      fn(payload as T);
    }
  }

  clearAll() {
    this.listeners.clear();
  }
}

export const gameEvents = new TypedEventBus();

// Stores a warp target if the user selects a world before WorldScene finishes booting
let pendingTeleportWorld: WorldId | null = null;

export function setPendingTeleportWorld(worldId: WorldId | null) {
  pendingTeleportWorld = worldId;
}

export function consumePendingTeleportWorld(): WorldId | null {
  const next = pendingTeleportWorld;
  pendingTeleportWorld = null;
  return next;
}

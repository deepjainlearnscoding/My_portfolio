"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Flag, Gem, Sparkles, X } from "lucide-react";
import { GameCanvas } from "@/components/GameCanvas";
import { IntroOverlay } from "@/components/IntroOverlay";
import { GameHUD } from "@/components/GameHUD";
import { MobileControls } from "@/components/MobileControls";
import { DialogueBox } from "@/components/DialogueBox";
import { InventoryPanel } from "@/components/InventoryPanel";
import { ProjectModal } from "@/components/ProjectModal";
import { AchievementModal } from "@/components/AchievementModal";
import { GuildHallModal } from "@/components/GuildHallModal";
import { ContactPortalModal } from "@/components/ContactPortalModal";
import { WorldMap } from "@/components/WorldMap";
import { PauseMenu } from "@/components/PauseMenu";
import { PortfolioFallbackView } from "@/components/PortfolioFallbackView";
import { WORLD_ZONES, type WorldId } from "@/game/data/worlds";
import {
  gameEvents,
  setPendingTeleportWorld,
  type CollectibleNotification,
  type GameStateSnapshot,
  type InteractionTarget,
} from "@/game/events";
import { audioManager } from "@/game/systems/AudioManager";

type ActiveModal =
  | {
      type: "dialogue";
      mode: "about" | "sign-welcome" | "sign-east" | "sign-guild" | "npc-guild" | "duck";
    }
  | { type: "inventory"; stationId: string }
  | { type: "project"; projectId: string }
  | { type: "achievements"; tab: "achievements" | "journey" }
  | { type: "guild"; tab: "overview" | "missions" | "leadership" }
  | { type: "contact" }
  | { type: "map" }
  | { type: "pause" }
  | null;

interface ToastItem {
  id: number;
  kind: "gem" | "checkpoint" | "achievement" | "info";
  title: string;
  subtitle?: string;
}

const INITIAL_SNAPSHOT: GameStateSnapshot = {
  started: false,
  paused: false,
  currentWorld: WORLD_ZONES[0],
  visitedWorlds: ["spawn-village"],
  progressPercent: 0,
  playerX: 240,
  latestCheckpoint: null,
  collectedIds: [],
  unlockedAchievements: [
    "ach-first-project",
    "ach-web-explorer",
    "ach-ai-enthusiast",
    "ach-beyond-code",
  ],
  activePrompt: null,
  easterEggs: {
    duckFound: false,
    leverFlipped: false,
  },
};

export function DeepsWorldApp() {
  const [snapshot, setSnapshot] = useState<GameStateSnapshot>(INITIAL_SNAPSHOT);
  const [showIntro, setShowIntro] = useState(true);
  const [portfolioMode, setPortfolioMode] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [showTutorial, setShowTutorial] = useState(false);
  const [muted, setMuted] = useState(true);
  const [dayNightEnabled, setDayNightEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4800);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    if (typeof document !== "undefined") {
      (document.activeElement as HTMLElement | null)?.blur?.();
    }
    gameEvents.emit("game:modal-closed");
    gameEvents.emit("game:resume");
  }, []);

  const openTargetModal = useCallback((target: InteractionTarget) => {
    if (target.kind === "house") {
      setActiveModal({ type: "dialogue", mode: "about" });
    } else if (target.kind === "sign") {
      const signMode =
        target.payloadId === "sign-east"
          ? "sign-east"
          : target.payloadId === "sign-guild"
          ? "sign-guild"
          : "sign-welcome";
      setActiveModal({ type: "dialogue", mode: signMode });
    } else if (target.kind === "npc") {
      setActiveModal({ type: "dialogue", mode: "npc-guild" });
    } else if (target.kind === "guild") {
      setActiveModal({ type: "guild", tab: "overview" });
    } else if (target.kind === "mission-board") {
      setActiveModal({ type: "guild", tab: "missions" });
    } else if (target.kind === "duck") {
      setActiveModal({ type: "dialogue", mode: "duck" });
    } else if (target.kind === "station") {
      setActiveModal({
        type: "inventory",
        stationId: target.payloadId || "station-programming",
      });
    } else if (target.kind === "project") {
      setActiveModal({
        type: "project",
        projectId: target.payloadId || "project-crowd-pulse",
      });
    } else if (target.kind === "chest") {
      setActiveModal({ type: "achievements", tab: "journey" });
    } else if (target.kind === "trophy") {
      setActiveModal({ type: "achievements", tab: "achievements" });
    } else if (target.kind === "portal") {
      setActiveModal({ type: "contact" });
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (portfolioMode || showIntro) {
        if (activeModal) {
          setActiveModal(null);
        }
        return;
      }
      if (activeModal) {
        closeModal();
      } else {
        gameEvents.emit("game:pause");
        setActiveModal({ type: "pause" });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModal, closeModal, portfolioMode, showIntro]);

  useEffect(() => {
    const unsubs = [
      gameEvents.on<GameStateSnapshot>("game:snapshot", (snap) => {
        setSnapshot(snap);
      }),
      gameEvents.on<InteractionTarget>("interaction:trigger", (target) => {
        openTargetModal(target);
      }),
      gameEvents.on<CollectibleNotification>("collectible:found", (info) => {
        pushToast({
          kind: "gem",
          title: `Collected ${info.title} (${info.collectedCount}/${info.totalCount})`,
          subtitle: info.fact,
        });
      }),
      gameEvents.on<{ title: string }>("checkpoint:activated", ({ title }) => {
        pushToast({
          kind: "checkpoint",
          title: `Checkpoint Activated: ${title}`,
          subtitle: "Progress saved for this session.",
        });
      }),
      gameEvents.on<{ title: string }>("achievement:unlocked", ({ title }) => {
        pushToast({
          kind: "achievement",
          title: `Achievement Unlocked: ${title}`,
          subtitle: "Inspect the Trophy on Achievement Mountain.",
        });
      }),
      gameEvents.on<{ flipped: boolean }>("easter:lever-toggled", ({ flipped }) => {
        pushToast({
          kind: "info",
          title: flipped ? "Redstone Circuit Activated!" : "Redstone Circuit Powered Down",
          subtitle: flipped
            ? "Extra mine lanterns illuminated across Project Mines."
            : "Mine lanterns dimmed.",
        });
      }),
      gameEvents.on<{ paused: boolean }>("game:pause-toggled", ({ paused }) => {
        setActiveModal(paused ? { type: "pause" } : null);
      }),
      gameEvents.on("game:close-modals", () => {
        setActiveModal(null);
      }),
    ];

    return () => {
      for (const u of unsubs) u();
    };
  }, [openTargetModal, pushToast]);

  const handleToggleMute = () => {
    const nextMuted = audioManager.toggleMute();
    setMuted(nextMuted);
  };

  const handleStartAdventure = () => {
    setShowIntro(false);
    setPortfolioMode(false);
    setShowTutorial(true);
    if (typeof document !== "undefined") {
      (document.activeElement as HTMLElement | null)?.blur?.();
    }
    setPendingTeleportWorld("spawn-village");
    gameEvents.emit("game:teleport-world", { worldId: "spawn-village" });
    setTimeout(() => setShowTutorial(false), 6500);
  };

  const handleResumeCheckpoint = () => {
    setShowIntro(false);
    setPortfolioMode(false);
    if (typeof document !== "undefined") {
      (document.activeElement as HTMLElement | null)?.blur?.();
    }
    gameEvents.emit("game:start-adventure");
  };

  const handleSkipIntro = () => {
    setShowIntro(false);
    setPortfolioMode(true);
    gameEvents.emit("game:pause");
  };

  const handleFastTravel = (worldId: WorldId) => {
    setShowIntro(false);
    setPortfolioMode(false);
    setActiveModal(null);
    setPendingTeleportWorld(worldId);
    gameEvents.emit("game:teleport-world", { worldId });
  };

  const handleToggleDayNight = () => {
    const next = !dayNightEnabled;
    setDayNightEnabled(next);
    gameEvents.emit("game:set-day-night", { enabled: next });
  };

  const handleToggleReducedMotion = () => {
    const next = !reducedMotion;
    setReducedMotion(next);
    gameEvents.emit("game:set-reduced-motion", { enabled: next });
  };

  const handleTriggerMobileInteract = () => {
    if (!snapshot.activePrompt) return;
    audioManager.playInteract();
    if (snapshot.activePrompt.kind === "lever") {
      gameEvents.emit("game:mobile-input", {
        left: false,
        right: false,
        jump: false,
        interact: true,
      });
      setTimeout(() => {
        gameEvents.emit("game:mobile-input", {
          left: false,
          right: false,
          jump: false,
          interact: false,
        });
      }, 80);
      return;
    }
    openTargetModal(snapshot.activePrompt);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none">
      {/* Layer 01: Playable Phaser 3 World */}
      <GameCanvas />

      {/* Game HUD when adventure is active */}
      {!showIntro && !portfolioMode && (
        <GameHUD
          snapshot={snapshot}
          muted={muted}
          onToggleMute={handleToggleMute}
          onOpenPause={() => {
            gameEvents.emit("game:pause");
            setActiveModal({ type: "pause" });
          }}
          onOpenMap={() => {
            gameEvents.emit("game:pause");
            setActiveModal({ type: "map" });
          }}
          onOpenPortfolioView={() => {
            gameEvents.emit("game:pause");
            setPortfolioMode(true);
          }}
          onTriggerPrompt={(target) => {
            if (target.kind === "lever") {
              handleTriggerMobileInteract();
            } else {
              openTargetModal(target);
            }
          }}
        />
      )}

      {/* Touch Controls for Mobile / Tablet */}
      {!showIntro && !portfolioMode && !activeModal && (
        <MobileControls
          hasActivePrompt={Boolean(snapshot.activePrompt)}
          onTriggerInteract={handleTriggerMobileInteract}
        />
      )}

      {/* Compact Control Tutorial Toast after Start Adventure */}
      <AnimatePresence>
        {showTutorial && !portfolioMode && !activeModal && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-36 sm:top-20 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-lg bg-[#E9E0C8] text-[#1B1917] pixel-panel px-4 py-3 flex items-center justify-between gap-3"
          >
            <div className="text-xs sm:text-sm">
              <p className="font-pixel-label text-[11px] text-[#344B35]">
                ADVENTURE STARTED — SPAWN VILLAGE
              </p>
              <p className="mt-0.5">
                Walk east with <strong>D / →</strong>, jump with <strong>SPACE</strong>, and press{" "}
                <strong>E</strong> at Deep&apos;s Cottage!
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTutorial(false)}
              aria-label="Dismiss tutorial"
              className="p-1 hover:bg-[#D8C49A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collectible / Checkpoint / Achievement Notifications */}
      <div className="pointer-events-none fixed top-32 sm:top-20 right-3 sm:right-5 z-30 flex flex-col gap-2 w-72 sm:w-80">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              className="bg-[#1B1917]/95 text-[#E9E0C8] border-2 border-[#D8C49A] p-3 shadow-[0_4px_0_#1B1917]"
            >
              <div className="flex items-start gap-2.5">
                {toast.kind === "gem" && <Gem className="w-4 h-4 text-[#F5CE6C] shrink-0 mt-0.5" />}
                {toast.kind === "checkpoint" && (
                  <Flag className="w-4 h-4 text-[#96AC68] shrink-0 mt-0.5" />
                )}
                {toast.kind === "achievement" && (
                  <Award className="w-4 h-4 text-[#F5CE6C] shrink-0 mt-0.5" />
                )}
                {toast.kind === "info" && (
                  <Sparkles className="w-4 h-4 text-[#8EE8E1] shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-pixel-label text-[11px] text-[#F5CE6C]">{toast.title}</p>
                  {toast.subtitle && (
                    <p className="text-xs text-[#E9E0C8]/90 mt-1 leading-snug">{toast.subtitle}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Spawn Point Opening Screen */}
      <AnimatePresence>
        {showIntro && !portfolioMode && activeModal?.type !== "map" && (
          <IntroOverlay
            muted={muted}
            resumeCheckpointName={
              snapshot.latestCheckpoint && snapshot.latestCheckpoint.worldId !== "spawn-village"
                ? snapshot.latestCheckpoint.worldName
                : null
            }
            onToggleMute={handleToggleMute}
            onStartAdventure={handleStartAdventure}
            onResumeCheckpoint={handleResumeCheckpoint}
            onSkipIntro={handleSkipIntro}
            onOpenMap={() => setActiveModal({ type: "map" })}
          />
        )}
      </AnimatePresence>

      {/* Non-Game Accessible Portfolio Fallback View */}
      <AnimatePresence>
        {portfolioMode && (
          <PortfolioFallbackView
            unlockedIds={snapshot.unlockedAchievements}
            onEnterGame={(worldId) => {
              setPortfolioMode(false);
              setShowIntro(false);
              if (worldId) {
                handleFastTravel(worldId);
              } else {
                gameEvents.emit("game:start-adventure");
              }
            }}
          />
        )}
      </AnimatePresence>

      {/* Layer 02 Modals & Game Menus */}
      <AnimatePresence>
        {activeModal?.type === "dialogue" && (
          <DialogueBox
            mode={activeModal.mode}
            onClose={closeModal}
            onOpenGuildHall={() => setActiveModal({ type: "guild", tab: "overview" })}
          />
        )}
        {activeModal?.type === "inventory" && (
          <InventoryPanel initialStationId={activeModal.stationId} onClose={closeModal} />
        )}
        {activeModal?.type === "project" && (
          <ProjectModal initialProjectId={activeModal.projectId} onClose={closeModal} />
        )}
        {activeModal?.type === "achievements" && (
          <AchievementModal
            initialTab={activeModal.tab}
            unlockedIds={snapshot.unlockedAchievements}
            onClose={closeModal}
          />
        )}
        {activeModal?.type === "guild" && (
          <GuildHallModal initialTab={activeModal.tab} onClose={closeModal} />
        )}
        {activeModal?.type === "contact" && <ContactPortalModal onClose={closeModal} />}
        {activeModal?.type === "map" && (
          <WorldMap
            currentWorldId={snapshot.currentWorld.id}
            visitedWorlds={snapshot.visitedWorlds}
            onFastTravel={handleFastTravel}
            onClose={() => {
              setActiveModal(null);
              if (!showIntro) {
                gameEvents.emit("game:resume");
              }
            }}
          />
        )}
        {activeModal?.type === "pause" && (
          <PauseMenu
            muted={muted}
            dayNightEnabled={dayNightEnabled}
            reducedMotion={reducedMotion}
            onToggleMute={handleToggleMute}
            onToggleDayNight={handleToggleDayNight}
            onToggleReducedMotion={handleToggleReducedMotion}
            onResume={closeModal}
            onOpenMap={() => setActiveModal({ type: "map" })}
            onOpenAllProjects={() =>
              setActiveModal({ type: "project", projectId: "project-crowd-pulse" })
            }
            onExitToPortfolio={() => {
              setActiveModal(null);
              setPortfolioMode(true);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

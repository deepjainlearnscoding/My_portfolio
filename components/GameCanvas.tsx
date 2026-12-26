"use client";

import { useEffect, useRef } from "react";
import { audioManager } from "@/game/systems/AudioManager";

export function GameCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef<import("phaser").Game | null>(null);

  useEffect(() => {
    let mounted = true;
    const container = containerRef.current;
    if (!container || gameRef.current) return;

    (async () => {
      const Phaser = await import("phaser");
      const { createPhaserConfig } = await import("@/game/config");
      if (!mounted || !containerRef.current || gameRef.current) return;

      const config = createPhaserConfig(containerRef.current);
      gameRef.current = new Phaser.Game(config);
    })();

    return () => {
      mounted = false;
      audioManager.stopMusic();
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full overflow-hidden bg-[#6fa6bc]"
      aria-label="Deep's World playable 2D platformer canvas"
    />
  );
}

"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUp, Hand } from "lucide-react";
import { gameEvents, type MobileInputState } from "@/game/events";

interface MobileControlsProps {
  hasActivePrompt: boolean;
  onTriggerInteract: () => void;
}

export function MobileControls({ hasActivePrompt, onTriggerInteract }: MobileControlsProps) {
  const stateRef = useRef<MobileInputState>({
    left: false,
    right: false,
    jump: false,
    interact: false,
  });

  const updateKey = (key: keyof MobileInputState, value: boolean) => {
    stateRef.current = { ...stateRef.current, [key]: value };
    gameEvents.emit("game:mobile-input", stateRef.current);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-14 z-30 flex items-end justify-between px-4 lg:hidden select-none touch-none">
      {/* Left / Right D-Pad */}
      <div className="pointer-events-auto flex items-center gap-3">
        <button
          type="button"
          aria-label="Move left"
          onPointerDown={() => updateKey("left", true)}
          onPointerUp={() => updateKey("left", false)}
          onPointerCancel={() => updateKey("left", false)}
          onPointerLeave={() => updateKey("left", false)}
          className="pixel-btn w-14 h-14 rounded-sm bg-[#E9E0C8]/90 active:bg-[#D8C49A] text-[#1B1917] flex items-center justify-center touch-none"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          aria-label="Move right"
          onPointerDown={() => updateKey("right", true)}
          onPointerUp={() => updateKey("right", false)}
          onPointerCancel={() => updateKey("right", false)}
          onPointerLeave={() => updateKey("right", false)}
          className="pixel-btn w-14 h-14 rounded-sm bg-[#E9E0C8]/90 active:bg-[#D8C49A] text-[#1B1917] flex items-center justify-center touch-none"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>

      {/* Interact & Jump */}
      <div className="pointer-events-auto flex items-center gap-3">
        {hasActivePrompt && (
          <button
            type="button"
            aria-label="Interact with nearby object"
            onPointerDown={onTriggerInteract}
            className="pixel-btn w-14 h-14 rounded-sm bg-[#D99B26] text-[#1B1917] flex flex-col items-center justify-center touch-none"
          >
            <Hand className="w-5 h-5" />
            <span className="font-pixel-label text-[9px] mt-0.5">E</span>
          </button>
        )}

        <button
          type="button"
          aria-label="Jump"
          onPointerDown={() => updateKey("jump", true)}
          onPointerUp={() => updateKey("jump", false)}
          onPointerCancel={() => updateKey("jump", false)}
          onPointerLeave={() => updateKey("jump", false)}
          className="pixel-btn w-16 h-16 rounded-sm bg-[#344B35]/95 text-[#E9E0C8] flex flex-col items-center justify-center touch-none"
        >
          <ArrowUp className="w-6 h-6" />
          <span className="font-pixel-label text-[9px]">JUMP</span>
        </button>
      </div>
    </div>
  );
}

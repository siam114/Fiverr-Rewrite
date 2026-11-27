"use client";

import { TONE_OPTIONS } from "@/data/rewriter-data";
import { cn } from "@/lib/utils";
import type { ToneOption } from "@/types/rewriter";

interface ToneSelectorProps {
  value: ToneOption;
  onChange: (tone: ToneOption) => void;
  label?: string;
  compact?: boolean;
}

export function ToneSelector({
  value,
  onChange,
  label = "Tone",
  compact = false,
}: ToneSelectorProps) {
  return (
    <div>
      {label && (
        <span className="mb-2 block text-xs font-medium text-zinc-400">
          {label}
        </span>
      )}
      <div className="flex flex-wrap gap-1.5">
        {TONE_OPTIONS.map((tone) => {
          const active = value === tone;
          return (
            <button
              key={tone}
              type="button"
              onClick={() => onChange(tone)}
              aria-pressed={active}
              className={cn(
                "rounded-lg border font-medium transition",
                compact ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs",
                active
                  ? "border-[#FFD000]/60 bg-[#FFD000]/15 text-[#FFD000] shadow-xs"
                  : "border-white/[0.08] bg-[#161820] text-zinc-300 hover:border-white/20 hover:text-white",
              )}
            >
              {tone}
            </button>
          );
        })}
      </div>
    </div>
  );
}

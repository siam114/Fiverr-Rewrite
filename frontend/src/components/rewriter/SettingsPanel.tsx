"use client";

import { ShieldAlert, SlidersHorizontal } from "lucide-react";
import { ToneSelector } from "@/components/rewriter/ToneSelector";
import { MESSAGE_PURPOSES, WRITING_STYLES } from "@/data/rewriter-data";
import { cn } from "@/lib/utils";
import type {
  AdditionalSettings,
  MessagePurposeOption,
  RestrictedMaskStyle,
  ToneOption,
  WritingStyleOption,
} from "@/types/rewriter";

interface SettingsPanelProps {
  tone: ToneOption;
  onToneChange: (tone: ToneOption) => void;
  style: WritingStyleOption;
  onStyleChange: (style: WritingStyleOption) => void;
  purpose: MessagePurposeOption;
  onPurposeChange: (purpose: MessagePurposeOption) => void;
  customPurpose: string;
  onCustomPurposeChange: (value: string) => void;
  settings: AdditionalSettings;
  onSettingsChange: (next: AdditionalSettings) => void;
}

const SETTING_ITEMS: Array<{
  key:
    | "preserveMeaning"
    | "fixGrammar"
    | "improveStructure"
    | "soundNatural"
    | "avoidRobotic";
  label: string;
}> = [
  { key: "preserveMeaning", label: "Preserve original meaning" },
  { key: "fixGrammar", label: "Fix grammar and spelling" },
  { key: "improveStructure", label: "Improve sentence structure" },
  { key: "soundNatural", label: "Make it sound natural" },
  { key: "avoidRobotic", label: "Avoid robotic or AI-sounding language" },
];

const MASK_OPTIONS: Array<{ value: RestrictedMaskStyle; label: string }> = [
  { value: "apostrophe", label: "pay'ment" },
  { value: "hyphen", label: "pay-ment" },
  { value: "dot", label: "pay.ment" },
];

export function SettingsPanel({
  tone,
  onToneChange,
  style,
  onStyleChange,
  purpose,
  onPurposeChange,
  customPurpose,
  onCustomPurposeChange,
  settings,
  onSettingsChange,
}: SettingsPanelProps) {
  function toggleSetting(
    key:
      | "convertRestrictedWords"
      | "onlyConvertRestrictedWords"
      | "preserveMeaning"
      | "fixGrammar"
      | "improveStructure"
      | "soundNatural"
      | "avoidRobotic",
  ) {
    onSettingsChange({ ...settings, [key]: !settings[key] });
  }

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#111318] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-purple-400" />
          <h2 className="text-sm font-semibold text-white">
            Rewriting & Restricted Word Controls
          </h2>
        </div>
        <span className="text-[11px] text-zinc-500">
          Tailor tone, clarity & Fiverr word masking
        </span>
      </div>

      {/* Fiverr Restricted Word Converter Controls */}
      <div className="mb-5 flex flex-col justify-between gap-3 rounded-xl border border-[#FFD000]/20 bg-[#FFD000]/[0.04] p-3.5 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FFD000]">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Fiverr Restricted Word Protection</span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-200">
              <input
                type="checkbox"
                checked={settings.convertRestrictedWords}
                onChange={() => toggleSetting("convertRestrictedWords")}
                className="h-3.5 w-3.5 accent-[#FFD000]"
              />
              <span>Convert restricted words (payment → pay&apos;ment)</span>
            </label>

            <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
              <input
                type="checkbox"
                checked={settings.onlyConvertRestrictedWords}
                onChange={() => toggleSetting("onlyConvertRestrictedWords")}
                className="h-3.5 w-3.5 accent-[#FFD000]"
              />
              <span>Only convert restricted words (keep exact wording)</span>
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-zinc-400">Format:</span>
          {MASK_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() =>
                onSettingsChange({ ...settings, maskStyle: opt.value })
              }
              className={cn(
                "rounded-lg border px-2.5 py-1 text-xs font-medium transition",
                settings.maskStyle === opt.value
                  ? "border-[#FFD000]/60 bg-[#FFD000]/15 text-[#FFD000]"
                  : "border-white/[0.08] bg-[#161820] text-zinc-300 hover:border-white/20",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Tone & Writing Style */}
        <div className="space-y-4 lg:col-span-7">
          <ToneSelector
            value={tone}
            onChange={onToneChange}
            label="Tone Selection"
          />

          <div>
            <span className="mb-2 block text-xs font-medium text-zinc-400">
              Writing Style
            </span>
            <div className="flex flex-wrap gap-1.5">
              {WRITING_STYLES.map((item) => {
                const active = style === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onStyleChange(item)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-medium transition",
                      active
                        ? "border-purple-400/60 bg-purple-500/15 text-purple-200"
                        : "border-white/[0.08] bg-[#161820] text-zinc-300 hover:border-white/20 hover:text-white",
                    )}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Message Purpose & Additional Settings */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <label
              htmlFor="message-purpose"
              className="mb-2 block text-xs font-medium text-zinc-400"
            >
              Message Purpose
            </label>
            <select
              id="message-purpose"
              value={purpose}
              onChange={(e) =>
                onPurposeChange(e.target.value as MessagePurposeOption)
              }
              className="w-full rounded-lg border border-white/[0.09] bg-[#161820] px-3 py-2 text-xs font-medium text-zinc-100 focus:border-[#FFD000]/60 focus:outline-none"
            >
              {MESSAGE_PURPOSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {purpose === "Custom" && (
              <input
                type="text"
                value={customPurpose}
                onChange={(e) => onCustomPurposeChange(e.target.value)}
                placeholder="e.g., negotiating milestone extension..."
                className="mt-2 w-full rounded-lg border border-white/[0.09] bg-[#161820] px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#FFD000]/60 focus:outline-none"
              />
            )}
          </div>

          <div>
            <span className="mb-2 block text-xs font-medium text-zinc-400">
              Additional Settings
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {SETTING_ITEMS.map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center gap-2.5 text-xs text-zinc-300 hover:text-white"
                >
                  <input
                    type="checkbox"
                    checked={settings[item.key]}
                    onChange={() => toggleSetting(item.key)}
                    className="h-3.5 w-3.5 rounded border-white/20 bg-[#161820] accent-[#FFD000]"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

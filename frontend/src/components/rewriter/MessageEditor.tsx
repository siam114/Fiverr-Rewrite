"use client";

import { useMemo, type KeyboardEvent } from "react";
import {
  ClipboardPaste,
  Eraser,
  Globe,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { LANGUAGE_OPTIONS, SAMPLE_CONVERSATIONS } from "@/data/rewriter-data";
import { useRewriter } from "@/context/RewriterContext";
import {
  ALL_RESTRICTED_CATEGORIES,
  detectRestrictedWords,
} from "@/lib/restricted-words";
import { cn, countWords } from "@/lib/utils";
import type {
  LanguageOption,
  RestrictedCategory,
  RestrictedMaskStyle,
  SampleConversation,
} from "@/types/rewriter";

interface MessageEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: LanguageOption;
  onLanguageChange: (lang: LanguageOption) => void;
  maskStyle?: RestrictedMaskStyle;
  enabledCategories?: RestrictedCategory[];
  onSelectSample?: (sample: SampleConversation) => void;
  onSubmitShortcut?: () => void;
  onClear?: () => void;
  minHeightClass?: string;
}

export function MessageEditor({
  value,
  onChange,
  language,
  onLanguageChange,
  maskStyle = "apostrophe",
  enabledCategories = ALL_RESTRICTED_CATEGORIES,
  onSelectSample,
  onSubmitShortcut,
  onClear,
  minHeightClass = "min-h-[170px] sm:min-h-[220px] lg:min-h-[280px] 2xl:min-h-[320px]",
}: MessageEditorProps) {
  const { pushToast, preferences, customWords, setCustomWordsOpen } =
    useRewriter();

  const detectedWords = useMemo(
    () =>
      detectRestrictedWords(value, maskStyle, customWords, enabledCategories),
    [value, maskStyle, customWords, enabledCategories],
  );

  async function handlePaste() {
    try {
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        pushToast("Clipboard is empty", "Copy a Fiverr message first.", "info");
        return;
      }
      onChange(text);
      pushToast("Message pasted & checked");
    } catch {
      pushToast(
        "Clipboard access blocked",
        "Use Ctrl+V / Cmd+V directly inside the box.",
        "info",
      );
    }
  }

  function handleClear() {
    onChange("");
    onClear?.();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && onSubmitShortcut) {
      e.preventDefault();
      onSubmitShortcut();
    }
  }

  const charCount = value.length;
  const wordCount = countWords(value);

  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111318] shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] px-3.5 py-2.5 sm:px-4 sm:py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-zinc-400" />
          <h2 className="text-xs font-semibold text-white sm:text-sm">
            Your Message (Paste SMS)
          </h2>
        </div>

        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
          <button
            type="button"
            onClick={() => setCustomWordsOpen(true)}
            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] bg-[#171922] px-2.5 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:border-[#FFD000]/40 hover:text-[#FFD000]"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-[#FFD000]" />
            <span>Dictionary</span>
          </button>

          <div className="relative flex items-center">
            <Globe className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-zinc-400" />
            <select
              aria-label="Original message language"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageOption)}
              className="max-w-[125px] truncate rounded-lg border border-white/[0.09] bg-[#171922] py-1.5 pr-6 pl-8 text-xs font-medium text-zinc-200 focus:border-[#FFD000]/60 focus:outline-none sm:max-w-none sm:pr-7"
            >
              {LANGUAGE_OPTIONS.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Quick realistic Fiverr sample chips */}
      {onSelectSample && (
        <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto border-b border-white/[0.05] bg-white/[0.015] px-3.5 py-2 sm:flex-wrap sm:overflow-visible sm:px-4">
          <span className="shrink-0 text-[11px] font-medium text-zinc-500">
            Samples:
          </span>
          {SAMPLE_CONVERSATIONS.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => onSelectSample(sample)}
              className="shrink-0 rounded-md border border-white/[0.07] bg-[#171a22] px-2.5 py-1 text-[11px] text-zinc-300 transition hover:border-[#FFD000]/40 hover:text-white"
            >
              {sample.label}
            </button>
          ))}
        </div>
      )}

      {/* Textarea */}
      <div className="flex-1 p-3.5 sm:p-4">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste your Fiverr message here... e.g. Hi! Please send the payment on Fiverr and share your email or whatsapp if needed."
          className={cn(
            "h-full w-full resize-none bg-transparent text-sm leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:outline-none",
            minHeightClass,
          )}
        />
      </div>

      {/* Live Restricted Word Detection Bar */}
      {value.trim().length > 0 && (
        <div
          className={cn(
            "border-t px-3.5 py-2.5 sm:px-4",
            detectedWords.length > 0
              ? "border-amber-500/20 bg-amber-500/[0.06]"
              : "border-emerald-500/20 bg-emerald-500/[0.05]",
          )}
        >
          {detectedWords.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FFD000]">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                {detectedWords.length} restricted{" "}
                {detectedWords.length === 1 ? "word" : "words"} found:
              </span>
              {detectedWords.map((item) => (
                <span
                  key={item.original}
                  className="max-w-full break-words rounded-md border border-[#FFD000]/25 bg-black/35 px-2 py-0.5 text-[11px] text-zinc-200"
                >
                  <span className="text-rose-300 line-through">
                    {item.original}
                  </span>{" "}
                  → <strong className="text-[#FFD000]">{item.converted}</strong>
                </span>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>Clean! No Fiverr restricted words detected.</span>
            </div>
          )}
        </div>
      )}

      {/* Footer actions & counters */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] px-3.5 py-2.5 sm:px-4">
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <span>{charCount} chars</span>
          {preferences.showWordCount && <span>{wordCount} words</span>}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePaste}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#171922] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white"
          >
            <ClipboardPaste className="h-3.5 w-3.5 text-[#FFD000]" />
            <span>Paste SMS</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!value}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#171922] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-rose-500/30 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Eraser className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>
    </div>
  );
}

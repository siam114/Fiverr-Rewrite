"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  Loader2,
  RefreshCw,
  Sparkles,
  Wand2,
} from "lucide-react";
import { ToneSelector } from "@/components/rewriter/ToneSelector";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { useRewriter } from "@/context/RewriterContext";
import { GENERATOR_PRESETS, MESSAGE_PURPOSES } from "@/data/rewriter-data";
import { generateFiverrMessage } from "@/lib/rewrite-engine";
import { cn, copyTextToClipboard, downloadTxtFile } from "@/lib/utils";
import type {
  GeneratorPreset,
  MessagePurposeOption,
  ToneOption,
} from "@/types/rewriter";

const OUTPUT_LENGTHS: Array<"Short" | "Medium" | "Detailed"> = [
  "Short",
  "Medium",
  "Detailed",
];

export default function GeneratorPage() {
  const { addHistoryItem, pushToast, preferences, customWords } = useRewriter();

  const [prompt, setPrompt] = useState(GENERATOR_PRESETS[0].prompt);
  const [category, setCategory] = useState<MessagePurposeOption>(
    GENERATOR_PRESETS[0].category,
  );
  const [tone, setTone] = useState<ToneOption>(GENERATOR_PRESETS[0].tone);
  const [length, setLength] = useState<"Short" | "Medium" | "Detailed">(
    GENERATOR_PRESETS[0].length,
  );
  const [generated, setGenerated] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [variant, setVariant] = useState(0);
  const [copied, setCopied] = useState(false);

  function applyPreset(preset: GeneratorPreset) {
    setPrompt(preset.prompt);
    setCategory(preset.category);
    setTone(preset.tone);
    setLength(preset.length);
    pushToast("Preset loaded", preset.title, "info");
  }

  function runGenerate(nextVariant: number) {
    if (!prompt.trim()) {
      pushToast("Enter a prompt first", "Describe what you want to tell the client.", "error");
      return;
    }

    setIsGenerating(true);
    window.setTimeout(() => {
      const output = generateFiverrMessage({
        prompt,
        category,
        tone,
        length,
        variant: nextVariant,
        maskStyle: preferences.defaultMaskStyle,
        customWords,
      });
      setGenerated(output);
      setIsGenerating(false);
      addHistoryItem({
        original: prompt.trim(),
        rewritten: output,
        tone,
        style: length === "Short" ? "Short & Clear" : "Natural Human English",
        purpose: category,
        source: "AI Generator",
      });
      pushToast("Message generated", `Saved to History · ${tone}`);
    }, 480);
  }

  async function handleCopy() {
    if (!generated) return;
    const ok = await copyTextToClipboard(generated);
    if (ok) {
      setCopied(true);
      pushToast("Copied generated message");
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] px-3.5 py-5 sm:px-6 sm:py-7 lg:px-10 xl:px-12">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
          <Wand2 className="h-3.5 w-3.5" />
          <span>AI Text Generator</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Generate Fiverr Client Messages From Scratch
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          Choose a communication template or write a quick brief to craft a
          client-ready message in seconds.
        </p>
      </div>

      {/* Preset Templates */}
      <section className="mb-6">
        <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Preset Templates
        </span>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {GENERATOR_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className="group rounded-xl border border-white/[0.08] bg-[#111318] p-3.5 text-left transition hover:border-[#FFD000]/40 hover:bg-[#151821]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-white group-hover:text-[#FFD000]">
                  {preset.title}
                </span>
                <span className="rounded bg-purple-500/15 px-2 py-0.5 text-[10px] font-medium text-purple-300">
                  {preset.category}
                </span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-zinc-400">
                {preset.prompt}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Builder + Preview */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="min-w-0 space-y-4 rounded-2xl border border-white/[0.08] bg-[#111318] p-4 sm:p-5 lg:col-span-6">
          <div>
            <label
              htmlFor="generator-prompt"
              className="mb-2 block text-xs font-semibold text-zinc-300"
            >
              What do you want to say?
            </label>
            <textarea
              id="generator-prompt"
              rows={5}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the situation, timeline, price, or files you need from your Fiverr client..."
              className="w-full resize-none rounded-xl border border-white/[0.09] bg-[#0b0d11] p-3.5 text-sm leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:border-[#FFD000]/60 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="generator-category"
                className="mb-2 block text-xs font-medium text-zinc-400"
              >
                Fiverr Category
              </label>
              <select
                id="generator-category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as MessagePurposeOption)
                }
                className="w-full rounded-lg border border-white/[0.09] bg-[#161820] px-3 py-2 text-xs font-medium text-zinc-100 focus:border-[#FFD000]/60 focus:outline-none"
              >
                {MESSAGE_PURPOSES.filter((p) => p !== "Custom").map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="mb-2 block text-xs font-medium text-zinc-400">
                Desired Output Length
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {OUTPUT_LENGTHS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setLength(opt)}
                    className={cn(
                      "rounded-lg border py-2 text-xs font-medium transition",
                      length === opt
                        ? "border-purple-400/60 bg-purple-500/15 text-purple-200"
                        : "border-white/[0.08] bg-[#161820] text-zinc-300 hover:border-white/20",
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ToneSelector value={tone} onChange={setTone} compact />

          <button
            type="button"
            onClick={() => {
              setVariant(0);
              runGenerate(0);
            }}
            disabled={isGenerating}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFD000] px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-[#f5c800] disabled:opacity-70"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating Message...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Generate Message</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Panel */}
        <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111318] lg:col-span-6">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3 sm:px-5 sm:py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-purple-400" />
              <h2 className="text-sm font-semibold text-white">
                Generated Message Preview
              </h2>
            </div>

            <button
              type="button"
              disabled={!generated || isGenerating}
              onClick={() => {
                const next = variant + 1;
                setVariant(next);
                runGenerate(next);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#171922] px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-purple-400/40 hover:text-white disabled:opacity-40"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Variant</span>
            </button>
          </div>

          <div className="flex min-h-[180px] flex-1 flex-col p-4 sm:min-h-[240px] sm:p-5">
            {isGenerating ? (
              <LoadingSkeleton lines={6} />
            ) : generated ? (
              <div className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-sm leading-relaxed text-zinc-100">
                {generated}
              </div>
            ) : (
              <EmptyState
                icon={Wand2}
                title="No message generated yet"
                description="Pick one of the presets above or write your own prompt, then click Generate Message."
                className="my-auto"
              />
            )}
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.07] px-5 py-3">
            <span className="text-xs text-zinc-500">
              {generated.length} chars
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!generated || isGenerating}
                onClick={() => {
                  downloadTxtFile(generated, "fiverr-generated-message.txt");
                  pushToast("Downloaded as TXT");
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#171922] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/20 disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </button>
              <button
                type="button"
                disabled={!generated || isGenerating}
                onClick={handleCopy}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:opacity-40",
                  copied
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "border-[#FFD000]/35 bg-[#FFD000]/12 text-[#FFD000] hover:bg-[#FFD000]/20",
                )}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

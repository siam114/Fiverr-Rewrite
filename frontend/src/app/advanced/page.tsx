"use client";

import { useState } from "react";
import {
  History,
  LayoutDashboard,
  Loader2,
  Sliders,
  Sparkles,
  Wand2,
} from "lucide-react";
import { Sidebar, type SidebarNavItem } from "@/components/layout/Sidebar";
import { MessageEditor } from "@/components/rewriter/MessageEditor";
import { RewriteResultPanel } from "@/components/rewriter/RewriteResultPanel";
import { ToneSelector } from "@/components/rewriter/ToneSelector";
import { useRewriter } from "@/context/RewriterContext";
import { SAMPLE_CONVERSATIONS } from "@/data/rewriter-data";
import { rewriteFiverrMessage } from "@/lib/rewrite-engine";
import { cn } from "@/lib/utils";
import type {
  AdvancedRewriteOptions,
  LanguageOption,
  ToneOption,
} from "@/types/rewriter";

const SIDEBAR_ITEMS: SidebarNavItem[] = [
  { label: "Standard Rewriter", href: "/", icon: LayoutDashboard },
  { label: "Advanced Mode", href: "/advanced", icon: Sliders, badge: "Pro" },
  { label: "AI Text Generator", href: "/generator", icon: Wand2 },
  { label: "Message History", href: "/history", icon: History },
];

const FORMALITY_LABELS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "Very Casual",
  2: "Relaxed",
  3: "Balanced",
  4: "Formal",
  5: "Executive",
};

export default function AdvancedModePage() {
  const { addHistoryItem, pushToast, preferences, customWords } = useRewriter();

  const [original, setOriginal] = useState(SAMPLE_CONVERSATIONS[2].text);
  const [rewritten, setRewritten] = useState("");
  const [language, setLanguage] = useState<LanguageOption>("English (US)");
  const [tone, setTone] = useState<ToneOption>("Confident");
  const [customInstructions, setCustomInstructions] = useState(
    "Keep pricing firm, sound respectful, and mention 2 included revision rounds.",
  );
  const [sentenceLength, setSentenceLength] =
    useState<AdvancedRewriteOptions["sentenceLength"]>("Balanced");
  const [formalityLevel, setFormalityLevel] =
    useState<AdvancedRewriteOptions["formalityLevel"]>(4);
  const [grammarImprovement, setGrammarImprovement] = useState(true);
  const [meaningPreservation, setMeaningPreservation] = useState(true);
  const [convertRestricted, setConvertRestricted] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [variant, setVariant] = useState(0);

  function runAdvancedRewrite(nextVariant: number) {
    if (!original.trim()) {
      pushToast("Enter an original message first", undefined, "error");
      return;
    }

    setIsGenerating(true);
    window.setTimeout(() => {
      const output = rewriteFiverrMessage(
        original,
        {
          tone,
          style:
            sentenceLength === "Concise"
              ? "Short & Clear"
              : sentenceLength === "Elaborate"
                ? "Detailed & Professional"
                : "Natural Human English",
          purpose: "Project Proposal",
          language,
          customWords,
          settings: {
            convertRestrictedWords: convertRestricted,
            onlyConvertRestrictedWords: false,
            maskStyle: preferences.defaultMaskStyle,
            preserveMeaning: meaningPreservation,
            fixGrammar: grammarImprovement,
            improveStructure: true,
            soundNatural: true,
            avoidRobotic: true,
          },
          advanced: {
            customInstructions,
            sentenceLength,
            formalityLevel,
            grammarIntensity: grammarImprovement ? "Thorough" : "Light",
            meaningStrictness: meaningPreservation ? "Strict" : "Flexible",
          },
        },
        nextVariant,
      );

      setRewritten(output);
      setIsGenerating(false);
      addHistoryItem({
        original: original.trim(),
        rewritten: output,
        tone,
        style: "Natural Human English",
        purpose: "Project Proposal",
        source: "Advanced Mode",
      });
      pushToast("Advanced rewrite complete", `Formality: ${FORMALITY_LABELS[formalityLevel]}`);
    }, 520);
  }

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-5 sm:px-6 sm:py-8 lg:px-8 2xl:max-w-[1600px]">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Reusable Sidebar */}
        <div className="min-w-0 lg:col-span-3">
          <Sidebar
            title="Workspace Modes"
            subtitle="Switch between quick and precision tools"
            items={SIDEBAR_ITEMS}
            footerNote="Advanced Mode applies custom constraints, formality scaling, and strict meaning preservation."
          />
        </div>

        {/* Main Advanced Editor */}
        <div className="min-w-0 space-y-5 lg:col-span-9">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
              <Sliders className="h-3.5 w-3.5" />
              <span>Precision Controls</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Advanced Rewrite Mode
            </h1>
            <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
              Fine-tune formality, sentence length, grammar correction, and
              custom instructions for high-stakes Fiverr negotiations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <MessageEditor
              value={original}
              onChange={setOriginal}
              language={language}
              onLanguageChange={setLanguage}
              minHeightClass="min-h-[160px] sm:min-h-[200px]"
            />

            <RewriteResultPanel
              value={rewritten}
              isLoading={isGenerating}
              canRegenerate
              onRegenerate={() => {
                const next = variant + 1;
                setVariant(next);
                runAdvancedRewrite(next);
              }}
              minHeightClass="min-h-[160px] sm:min-h-[200px]"
            />
          </div>

          {/* Advanced Controls Card */}
          <section className="space-y-5 rounded-2xl border border-white/[0.08] bg-[#111318] p-5">
            <div>
              <label
                htmlFor="custom-instructions"
                className="mb-2 block text-xs font-semibold text-zinc-300"
              >
                Custom Instructions
              </label>
              <input
                id="custom-instructions"
                type="text"
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="e.g., Keep under 70 words, avoid sounding apologetic, highlight 5-day delivery..."
                className="w-full rounded-xl border border-white/[0.09] bg-[#0b0d11] px-3.5 py-2.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-[#FFD000]/60 focus:outline-none"
              />
            </div>

            <ToneSelector
              value={tone}
              onChange={setTone}
              label="Tone Adjustment"
              compact
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <span className="mb-2 block text-xs font-medium text-zinc-400">
                  Sentence Length Control
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["Concise", "Balanced", "Elaborate"] as const).map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => setSentenceLength(len)}
                      className={cn(
                        "rounded-lg border py-2 text-xs font-medium transition",
                        sentenceLength === len
                          ? "border-purple-400/60 bg-purple-500/15 text-purple-200"
                          : "border-white/[0.08] bg-[#161820] text-zinc-300 hover:border-white/20",
                      )}
                    >
                      {len}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-400">
                    Formality Level
                  </span>
                  <span className="font-semibold text-[#FFD000]">
                    {formalityLevel}/5 · {FORMALITY_LABELS[formalityLevel]}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={formalityLevel}
                  onChange={(e) =>
                    setFormalityLevel(
                      Number(e.target.value) as AdvancedRewriteOptions["formalityLevel"],
                    )
                  }
                  className="w-full accent-[#FFD000]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
              <div className="flex flex-wrap gap-5">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-200">
                  <input
                    type="checkbox"
                    checked={convertRestricted}
                    onChange={(e) => setConvertRestricted(e.target.checked)}
                    className="h-4 w-4 accent-[#FFD000]"
                  />
                  <span>Convert restricted words (payment → pay&apos;ment)</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-200">
                  <input
                    type="checkbox"
                    checked={grammarImprovement}
                    onChange={(e) => setGrammarImprovement(e.target.checked)}
                    className="h-4 w-4 accent-[#FFD000]"
                  />
                  <span>Grammar improvement</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-200">
                  <input
                    type="checkbox"
                    checked={meaningPreservation}
                    onChange={(e) => setMeaningPreservation(e.target.checked)}
                    className="h-4 w-4 accent-[#FFD000]"
                  />
                  <span>Strict meaning preservation</span>
                </label>
              </div>

              <button
                type="button"
                disabled={isGenerating}
                onClick={() => {
                  setVariant(0);
                  runAdvancedRewrite(0);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFD000] px-6 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-[#f5c800] disabled:opacity-70 sm:w-auto"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Rewriting...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Run Advanced Rewrite</span>
                  </>
                )}
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

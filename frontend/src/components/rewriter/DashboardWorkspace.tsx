"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Layers,
  Loader2,
  Plus,
  ShieldCheck,
  Sliders,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import { MessageEditor } from "@/components/rewriter/MessageEditor";
import { RewriteResultPanel } from "@/components/rewriter/RewriteResultPanel";
import { SettingsPanel } from "@/components/rewriter/SettingsPanel";
import { useRewriter } from "@/context/RewriterContext";
import {
  ALL_RESTRICTED_CATEGORIES,
  convertRestrictedWordsInText,
  detectRestrictedWords,
  formatMaskedWord,
} from "@/lib/restricted-words";
import { rewriteFiverrMessage } from "@/lib/rewrite-engine";
import { cn, copyTextToClipboard } from "@/lib/utils";
import type {
  AdditionalSettings,
  LanguageOption,
  MessagePurposeOption,
  RestrictedCategory,
  RestrictedMaskStyle,
  SampleConversation,
  ToneOption,
  WritingStyleOption,
} from "@/types/rewriter";

const CATEGORY_LABELS: Array<{ id: RestrictedCategory; label: string }> = [
  { id: "Payment", label: "Payment & Money" },
  { id: "Contact", label: "Email / WhatsApp / Social" },
  { id: "Review", label: "Reviews & Ratings" },
  { id: "Custom", label: "Your Custom Words" },
];

const MASK_FORMATS: Array<{ value: RestrictedMaskStyle; label: string }> = [
  { value: "apostrophe", label: "Apostrophe (pay'ment)" },
  { value: "hyphen", label: "Hyphen (pay-ment)" },
  { value: "dot", label: "Dot (pay.ment)" },
];

export function DashboardWorkspace() {
  const {
    preferences,
    customWords,
    addCustomWord,
    removeCustomWord,
    addHistoryItem,
    pushToast,
    setBulkModalOpen,
  } = useRewriter();

  const [originalText, setOriginalText] = useState("");
  const [aiOutputText, setAiOutputText] = useState("");
  const [language, setLanguage] = useState<LanguageOption>("English (US)");
  const [tone, setTone] = useState<ToneOption>(preferences.defaultTone);
  const [style, setStyle] = useState<WritingStyleOption>(preferences.defaultStyle);
  const [purpose, setPurpose] = useState<MessagePurposeOption>("Client Reply");
  const [customPurpose, setCustomPurpose] = useState("");
  const [aiPolishMode, setAiPolishMode] = useState(false);
  const [liveCheck, setLiveCheck] = useState(true);
  const [manualCheckedText, setManualCheckedText] = useState("");
  const [enabledCategories, setEnabledCategories] = useState<RestrictedCategory[]>(
    ALL_RESTRICTED_CATEGORIES,
  );
  const [quickWord, setQuickWord] = useState("");
  const [copiedAction, setCopiedAction] = useState(false);

  const [settings, setSettings] = useState<AdditionalSettings>({
    convertRestrictedWords: true,
    onlyConvertRestrictedWords: true,
    maskStyle: preferences.defaultMaskStyle,
    preserveMeaning: true,
    fixGrammar: true,
    improveStructure: true,
    soundNatural: true,
    avoidRobotic: true,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [variant, setVariant] = useState(0);

  const detectedWords = useMemo(
    () =>
      detectRestrictedWords(
        originalText,
        settings.maskStyle,
        customWords,
        enabledCategories,
      ),
    [originalText, settings.maskStyle, customWords, enabledCategories],
  );

  const liveConvertedText = useMemo(() => {
    if (!originalText.trim()) return "";
    return convertRestrictedWordsInText(
      originalText,
      settings.maskStyle,
      customWords,
      enabledCategories,
    );
  }, [originalText, settings.maskStyle, customWords, enabledCategories]);

  // Right box displays:
  // - AI rewritten output when aiPolishMode is active
  // - Live converted output when liveCheck is ON (default)
  // - Manual checked output when liveCheck is OFF
  const displayedOutput = aiPolishMode
    ? aiOutputText
    : liveCheck
      ? liveConvertedText
      : manualCheckedText;

  function toggleCategory(cat: RestrictedCategory) {
    setEnabledCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  }

  function handleQuickAddWord(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (addCustomWord(quickWord)) {
      setQuickWord("");
    }
  }

  async function handlePrimaryCheckAndCopy() {
    if (!originalText.trim()) {
      pushToast(
        "Paste a message first",
        "Enter your Fiverr SMS in the left box.",
        "error",
      );
      return;
    }

    if (aiPolishMode) {
      setVariant(0);
      runAiPolish(0);
      return;
    }

    const converted = convertRestrictedWordsInText(
      originalText.trim(),
      settings.maskStyle,
      customWords,
      enabledCategories,
    );
    setManualCheckedText(converted);

    addHistoryItem({
      original: originalText.trim(),
      rewritten: converted,
      tone,
      style,
      purpose,
      source: "Rewriter",
    });

    const copied = await copyTextToClipboard(converted);
    if (copied) {
      setCopiedAction(true);
      window.setTimeout(() => setCopiedAction(false), 1800);
      pushToast(
        detectedWords.length > 0
          ? `Converted ${detectedWords.length} restricted ${detectedWords.length === 1 ? "word" : "words"} & copied`
          : "Message checked (no restricted words) & copied",
      );
    } else {
      pushToast("Message checked & ready in right box");
    }
  }

  function runAiPolish(nextVariant: number) {
    setIsGenerating(true);
    window.setTimeout(async () => {
      const output = rewriteFiverrMessage(
        originalText,
        {
          tone,
          style,
          purpose,
          customPurpose,
          language,
          settings: {
            ...settings,
            onlyConvertRestrictedWords: false,
            convertRestrictedWords: true,
          },
          customWords,
          enabledCategories,
        },
        nextVariant,
      );

      setAiOutputText(output);
      setIsGenerating(false);

      addHistoryItem({
        original: originalText.trim(),
        rewritten: output,
        tone,
        style,
        purpose,
        source: "Rewriter",
      });

      if (preferences.autoCopy && output) {
        const ok = await copyTextToClipboard(output);
        if (ok) {
          pushToast("Polished, converted & copied");
          return;
        }
      }
      pushToast("Polished & converted safely", `Tone: ${tone}`);
    }, 450);
  }

  function handleSelectSample(sample: SampleConversation) {
    setOriginalText(sample.text);
    setPurpose(sample.purpose);
    setTone(sample.tone);
    setAiOutputText("");
    setManualCheckedText("");
  }

  function handleClearAll() {
    setOriginalText("");
    setAiOutputText("");
    setManualCheckedText("");
    pushToast("Workspace cleared", undefined, "info");
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] px-3.5 py-5 sm:px-6 sm:py-7 lg:px-10 xl:px-12">
      {/* Hero Section */}
      <section className="mb-5 flex flex-col justify-between gap-4 sm:mb-6 lg:flex-row lg:items-end lg:gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD000]/30 bg-[#FFD000]/10 px-3 py-1 text-[11px] font-medium text-[#FFD000] sm:text-xs">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Fiverr Restricted Word Checker by Siam</span>
          </div>
          <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl xl:text-4xl">
            Rewrite Fiverr Messages Without Risk
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm xl:text-base">
            Paste your client SMS on the left. Restricted words like{" "}
            <span className="text-zinc-200">payment</span>,{" "}
            <span className="text-zinc-200">email</span>, or{" "}
            <span className="text-zinc-200">whatsapp</span> are converted to{" "}
            <span className="font-semibold text-[#FFD000]">pay&apos;ment</span>{" "}
            in the right box — copy and send safely.
          </p>
        </div>

        {/* Compact Quick Actions */}
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center lg:shrink-0 xl:flex-nowrap">
          <button
            type="button"
            onClick={() => setLiveCheck((prev) => !prev)}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition sm:justify-start",
              liveCheck
                ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                : "border-white/[0.09] bg-[#14161d] text-zinc-300",
            )}
          >
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                liveCheck ? "bg-emerald-400" : "bg-zinc-500",
              )}
            />
            <span>Auto-Check: {liveCheck ? "ON" : "OFF"}</span>
          </button>

          <button
            type="button"
            onClick={() => setBulkModalOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#14161d] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-[#FFD000]/40 hover:text-white sm:justify-start"
          >
            <Layers className="h-3.5 w-3.5 text-[#FFD000]" />
            <span>Bulk Check</span>
          </button>

          <Link
            href="/advanced"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#14161d] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-purple-400/40 hover:text-white sm:justify-start"
          >
            <Sliders className="h-3.5 w-3.5 text-purple-400" />
            <span>Advanced Mode</span>
          </Link>

          <Link
            href="/generator"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#14161d] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-purple-400/40 hover:text-white sm:justify-start"
          >
            <Wand2 className="h-3.5 w-3.5 text-purple-400" />
            <span>AI Generator</span>
          </Link>

          <button
            type="button"
            onClick={handleClearAll}
            className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#14161d] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-rose-500/35 hover:text-rose-300 sm:col-span-1 sm:justify-start"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear All</span>
          </button>
        </div>
      </section>

      {/* Subtle 3-step workflow bar */}
      <div className="mb-4 hidden flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#111318]/80 px-4 py-2 text-[11px] text-zinc-400 sm:flex">
        <div className="flex flex-wrap items-center gap-3">
          <span>
            <strong className="text-[#FFD000]">1.</strong> Paste Fiverr SMS
          </span>
          <span className="text-zinc-600">→</span>
          <span>
            <strong className="text-[#FFD000]">2.</strong> Restricted words
            auto-masked
          </span>
          <span className="text-zinc-600">→</span>
          <span>
            <strong className="text-[#FFD000]">3.</strong> Copy &amp; reply safely
          </span>
        </div>
        <span className="text-zinc-500">Shortcut: Ctrl / Cmd + Enter</span>
      </div>

      {/* Main Two-Panel Checker Workspace */}
      <section aria-label="Fiverr Restricted Word Checker" className="relative">
        <div className="grid grid-cols-1 items-stretch gap-3 sm:gap-4 lg:grid-cols-2 lg:gap-6">
          <MessageEditor
            value={originalText}
            onChange={(next) => {
              setOriginalText(next);
              if (aiPolishMode) setAiOutputText("");
            }}
            language={language}
            onLanguageChange={setLanguage}
            maskStyle={settings.maskStyle}
            enabledCategories={enabledCategories}
            onSelectSample={handleSelectSample}
            onSubmitShortcut={handlePrimaryCheckAndCopy}
            onClear={() => {
              setAiOutputText("");
              setManualCheckedText("");
            }}
          />

          <RewriteResultPanel
            value={displayedOutput}
            isLoading={isGenerating}
            maskStyle={settings.maskStyle}
            enabledCategories={enabledCategories}
            convertedCount={detectedWords.length}
            canRegenerate={aiPolishMode}
            onRegenerate={() => {
              const next = variant + 1;
              setVariant(next);
              runAiPolish(next);
            }}
          />
        </div>

        {/* Circular Center Indicator */}
        <div className="my-2 flex justify-center lg:pointer-events-none lg:absolute lg:inset-0 lg:my-0 lg:items-center">
          <button
            type="button"
            onClick={handlePrimaryCheckAndCopy}
            title="Check & Convert Restricted Words"
            aria-label="Check and convert restricted words"
            className={cn(
              "pointer-events-auto relative flex h-11 w-11 items-center justify-center rounded-full border bg-[#161822] shadow-lg transition",
              detectedWords.length > 0
                ? "border-[#FFD000]/60 text-[#FFD000] ring-4 ring-[#FFD000]/15"
                : "border-white/15 text-zinc-300 hover:border-[#FFD000]/60 hover:text-[#FFD000]",
            )}
          >
            <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
            {detectedWords.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFD000] px-1 text-[10px] font-bold text-zinc-950">
                {detectedWords.length}
              </span>
            )}
          </button>
        </div>
      </section>

      {/* Primary Action Bar */}
      <div className="my-6 flex flex-col items-center justify-center gap-3">
        <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={handlePrimaryCheckAndCopy}
            disabled={isGenerating}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#FFD000] px-8 py-3.5 text-sm font-bold text-zinc-950 shadow-[0_0_28px_rgba(255,208,0,0.2)] transition hover:bg-[#f5c800] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto sm:min-w-[260px]"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Processing Message...</span>
              </>
            ) : aiPolishMode ? (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Rewrite &amp; Convert Message</span>
              </>
            ) : copiedAction ? (
              <>
                <Check className="h-4 w-4" />
                <span>Checked &amp; Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Check &amp; Copy Safe Message</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setAiPolishMode((prev) => !prev);
              setAiOutputText("");
            }}
            className={cn(
              "inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-xs font-semibold transition sm:w-auto",
              aiPolishMode
                ? "border-purple-400/60 bg-purple-500/15 text-purple-200"
                : "border-white/12 bg-[#14161e] text-zinc-300 hover:border-purple-400/40 hover:text-white",
            )}
          >
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span>
              {aiPolishMode
                ? "AI Sentence Polish: ON"
                : "Optional: Polish Grammar & Tone"}
            </span>
          </button>
        </div>

        <p className="text-[11px] text-zinc-500">
          {aiPolishMode
            ? "Rewrites your sentence professionally and converts restricted words."
            : "Preserves your exact SMS wording — only adds ' inside Fiverr restricted words."}
        </p>
      </div>

      {/* Checker Rules & Quick Custom Word Manager */}
      <section className="mb-5 rounded-2xl border border-white/[0.08] bg-[#111318] p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] pb-4 lg:flex-row lg:items-center lg:gap-4">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Restricted Word Rules &amp; Quick Add
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Choose which categories to mask and add any custom word Fiverr
              flags.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {MASK_FORMATS.map((fmt) => (
              <button
                key={fmt.value}
                type="button"
                onClick={() =>
                  setSettings((prev) => ({ ...prev, maskStyle: fmt.value }))
                }
                className={cn(
                  "rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition sm:text-xs",
                  settings.maskStyle === fmt.value
                    ? "border-[#FFD000]/60 bg-[#FFD000]/15 text-[#FFD000]"
                    : "border-white/[0.08] bg-[#161820] text-zinc-300 hover:border-white/20",
                )}
              >
                {fmt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2 lg:col-span-7">
            {CATEGORY_LABELS.map((cat) => {
              const active = enabledCategories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition sm:px-3",
                    active
                      ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-300"
                      : "border-white/[0.08] bg-[#161820] text-zinc-400 hover:text-zinc-200",
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 shrink-0 rounded-full",
                      active ? "bg-emerald-400" : "bg-zinc-600",
                    )}
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Inline Add Custom Word */}
          <form
            onSubmit={handleQuickAddWord}
            className="flex min-w-0 items-center gap-2 lg:col-span-5"
          >
            <input
              type="text"
              value={quickWord}
              onChange={(e) => setQuickWord(e.target.value)}
              placeholder="Add custom word (e.g. upwork)..."
              className="min-w-0 flex-1 rounded-lg border border-white/[0.09] bg-[#0b0d11] px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#FFD000]/60 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#FFD000] px-3.5 py-2 text-xs font-bold text-zinc-950 transition hover:bg-[#f5c800]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {customWords.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] pt-3">
            <span className="text-[11px] font-medium text-zinc-500">
              Custom words:
            </span>
            {customWords.map((item) => (
              <span
                key={item.word}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#FFD000]/25 bg-[#FFD000]/10 px-2 py-0.5 text-[11px] text-zinc-200"
              >
                <span>
                  {item.word} →{" "}
                  <strong className="text-[#FFD000]">
                    {formatMaskedWord(
                      item.word,
                      item.splitIndex,
                      settings.maskStyle,
                    )}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => removeCustomWord(item.word)}
                  aria-label={`Remove ${item.word}`}
                  className="text-zinc-400 hover:text-rose-400"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Expandable AI Polish Controls */}
      {aiPolishMode && (
        <SettingsPanel
          tone={tone}
          onToneChange={setTone}
          style={style}
          onStyleChange={setStyle}
          purpose={purpose}
          onPurposeChange={setPurpose}
          customPurpose={customPurpose}
          onCustomPurposeChange={setCustomPurpose}
          settings={settings}
          onSettingsChange={setSettings}
        />
      )}
    </div>
  );
}

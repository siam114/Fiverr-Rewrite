"use client";

import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { useRewriter } from "@/context/RewriterContext";
import {
  ALL_RESTRICTED_CATEGORIES,
  splitHighlightedSegments,
} from "@/lib/restricted-words";
import {
  cn,
  copyTextToClipboard,
  countWords,
  downloadTxtFile,
} from "@/lib/utils";
import type { RestrictedCategory, RestrictedMaskStyle } from "@/types/rewriter";

interface RewriteResultPanelProps {
  value: string;
  isLoading: boolean;
  maskStyle?: RestrictedMaskStyle;
  enabledCategories?: RestrictedCategory[];
  convertedCount?: number;
  onRegenerate?: () => void;
  canRegenerate?: boolean;
  title?: string;
  minHeightClass?: string;
}

export function RewriteResultPanel({
  value,
  isLoading,
  maskStyle = "apostrophe",
  enabledCategories = ALL_RESTRICTED_CATEGORIES,
  convertedCount,
  onRegenerate,
  canRegenerate = false,
  title = "Safe Checked Message",
  minHeightClass = "min-h-[170px] sm:min-h-[220px] lg:min-h-[280px] 2xl:min-h-[320px]",
}: RewriteResultPanelProps) {
  const { pushToast, preferences, customWords } = useRewriter();
  const [copied, setCopied] = useState(false);

  const segments = useMemo(
    () =>
      splitHighlightedSegments(
        value,
        maskStyle,
        customWords,
        enabledCategories,
      ),
    [value, maskStyle, customWords, enabledCategories],
  );

  const highlightedTokenCount = useMemo(
    () => segments.filter((s) => s.isConverted).length,
    [segments],
  );
  const securedCount = convertedCount ?? highlightedTokenCount;

  async function handleCopy() {
    if (!value) return;
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopied(true);
      pushToast("Safe message copied", "Ready to paste in Fiverr chat.");
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      pushToast("Unable to copy", "Please select and copy manually.", "error");
    }
  }

  function handleDownload() {
    if (!value) return;
    downloadTxtFile(value, "fiverr-safe-message.txt");
    pushToast("Downloaded as TXT");
  }

  const charCount = value.length;
  const wordCount = countWords(value);

  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111318] shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] px-3.5 py-2.5 sm:px-4 sm:py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
          <h2 className="text-xs font-semibold text-white sm:text-sm">{title}</h2>
          {value && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
              <ShieldCheck className="h-3 w-3" />
              {securedCount > 0
                ? `${securedCount} ${securedCount === 1 ? "word" : "words"} converted`
                : "Fiverr Safe"}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {onRegenerate && canRegenerate && (
            <button
              type="button"
              onClick={onRegenerate}
              disabled={!value || isLoading}
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#171922] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-purple-400/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", isLoading && "animate-spin")}
              />
              <span className="hidden sm:inline">Regenerate</span>
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className={cn("flex flex-1 flex-col p-3 sm:p-4", minHeightClass)}>
        {isLoading ? (
          <LoadingSkeleton lines={6} />
        ) : value ? (
          <div className="flex-1 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-sm leading-relaxed text-zinc-100">
            {segments.map((seg, idx) =>
              seg.isConverted ? (
                <mark
                  key={idx}
                  className="rounded bg-[#FFD000]/20 px-1 py-0.5 font-semibold text-[#FFD000]"
                >
                  {seg.text}
                </mark>
              ) : (
                <span key={idx}>{seg.text}</span>
              ),
            )}
          </div>
        ) : (
          <EmptyState
            icon={ShieldCheck}
            title="Checked safe message will appear here"
            description="Paste your Fiverr message on the left. Restricted words like payment → pay'ment are converted automatically so you can copy and send."
            className="my-auto flex-1"
          />
        )}
      </div>

      {/* Footer actions */}
      <div className="flex flex-col gap-2.5 border-t border-white/[0.07] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <span>{charCount} chars</span>
          {preferences.showWordCount && <span>{wordCount} words</span>}
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <button
            type="button"
            onClick={handleDownload}
            disabled={!value || isLoading}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#171922] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:py-1.5"
          >
            <Download className="h-3.5 w-3.5" />
            <span>TXT</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!value || isLoading}
            className={cn(
              "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 sm:flex-initial sm:py-1.5",
              copied
                ? "bg-emerald-500 text-zinc-950"
                : "bg-[#FFD000] text-zinc-950 hover:bg-[#f5c800]",
            )}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Safe Message</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

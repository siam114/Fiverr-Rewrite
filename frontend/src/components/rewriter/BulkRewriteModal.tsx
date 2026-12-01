"use client";

import { useState } from "react";
import { Copy, Layers, Sparkles } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ToneSelector } from "@/components/rewriter/ToneSelector";
import { useRewriter } from "@/context/RewriterContext";
import { rewriteFiverrMessage } from "@/lib/rewrite-engine";
import { copyTextToClipboard } from "@/lib/utils";
import type { ToneOption } from "@/types/rewriter";

const DEFAULT_BULK_TEXT = `hi sir please send payment on fiverr order page and share your email.
---
hello, your logo files are attached. please leave 5 star review if you happy.
---
sorry late reply, we can do a zoom call or whatsapp chat in 2 hours.`;

export function BulkRewriteModal() {
  const {
    isBulkModalOpen,
    setBulkModalOpen,
    preferences,
    customWords,
    addHistoryItem,
    pushToast,
  } = useRewriter();

  const [rawBatch, setRawBatch] = useState(DEFAULT_BULK_TEXT);
  const [tone, setTone] = useState<ToneOption>("Professional");
  const [results, setResults] = useState<Array<{ original: string; rewritten: string }>>([]);
  const [processing, setProcessing] = useState(false);

  function handleBulkRewrite() {
    const messages = rawBatch
      .split(/\n?---\n?/)
      .map((m) => m.trim())
      .filter(Boolean);

    if (messages.length === 0) {
      pushToast("Enter at least one message", "Separate messages using ---", "error");
      return;
    }

    setProcessing(true);
    window.setTimeout(() => {
      const output = messages.map((msg) => {
        const rewritten = rewriteFiverrMessage(msg, {
          tone,
          style: "Natural Human English",
          purpose: "Client Reply",
          language: "English (US)",
          customWords,
          settings: {
            convertRestrictedWords: true,
            onlyConvertRestrictedWords: false,
            maskStyle: preferences.defaultMaskStyle,
            preserveMeaning: true,
            fixGrammar: true,
            improveStructure: true,
            soundNatural: true,
            avoidRobotic: true,
          },
        });
        addHistoryItem({
          original: msg,
          rewritten,
          tone,
          style: "Natural Human English",
          purpose: "Client Reply",
          source: "Bulk Rewrite",
        });
        return { original: msg, rewritten };
      });
      setResults(output);
      setProcessing(false);
      pushToast(`Rewrote ${output.length} messages`, "Saved to your History.");
    }, 450);
  }

  async function handleCopyAll() {
    const joined = results.map((r) => r.rewritten).join("\n\n---\n\n");
    const ok = await copyTextToClipboard(joined);
    if (ok) pushToast("All rewritten messages copied");
  }

  return (
    <Modal
      open={isBulkModalOpen}
      onClose={() => setBulkModalOpen(false)}
      title="Bulk Rewrite"
      description="Separate multiple Fiverr messages with --- to rewrite them in one pass."
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        <ToneSelector value={tone} onChange={setTone} compact />

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">
            Messages (separated by ---)
          </label>
          <textarea
            rows={6}
            value={rawBatch}
            onChange={(e) => setRawBatch(e.target.value)}
            className="w-full rounded-xl border border-white/[0.09] bg-[#0b0d11] p-3 text-xs leading-relaxed text-zinc-100 focus:border-[#FFD000]/50 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleBulkRewrite}
            disabled={processing}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFD000] px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-[#f5c800] disabled:opacity-60 sm:w-auto sm:py-2"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{processing ? "Rewriting batch..." : "Rewrite Batch"}</span>
          </button>

          {results.length > 0 && (
            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#171922] px-3 py-2 text-xs font-medium text-zinc-200 hover:border-white/20 sm:w-auto sm:py-1.5"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Copy All ({results.length})</span>
            </button>
          )}
        </div>

        {results.length > 0 && (
          <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
            {results.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/[0.08] bg-[#0c0e13] p-3"
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-300">
                    <Sparkles className="h-3 w-3" />
                    Message #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyTextToClipboard(item.rewritten);
                      if (ok) pushToast(`Message #${idx + 1} copied`);
                    }}
                    className="text-[11px] font-medium text-[#FFD000] hover:underline"
                  >
                    Copy
                  </button>
                </div>
                <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-xs leading-relaxed text-zinc-200">
                  {item.rewritten}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}

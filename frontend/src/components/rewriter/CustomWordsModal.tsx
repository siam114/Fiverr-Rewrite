"use client";

import { useState, type FormEvent } from "react";
import { Plus, ShieldAlert, Trash2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { useRewriter } from "@/context/RewriterContext";
import {
  DEFAULT_RESTRICTED_WORDS,
  formatMaskedWord,
} from "@/lib/restricted-words";

export function CustomWordsModal() {
  const {
    isCustomWordsOpen,
    setCustomWordsOpen,
    customWords,
    addCustomWord,
    removeCustomWord,
    preferences,
  } = useRewriter();

  const [newWord, setNewWord] = useState("");

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (addCustomWord(newWord)) {
      setNewWord("");
    }
  }

  return (
    <Modal
      open={isCustomWordsOpen}
      onClose={() => setCustomWordsOpen(false)}
      title="Fiverr Restricted Words Dictionary"
      description="Add custom words to mask automatically alongside built-in Fiverr flagged terms."
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-5">
        <form onSubmit={handleAdd} className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            placeholder="Add a word (e.g., telegram, invoice, skype)..."
            className="min-w-0 flex-1 rounded-xl border border-white/[0.09] bg-[#0b0d11] px-3.5 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#FFD000]/60 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#FFD000] px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-[#f5c800]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Word</span>
          </button>
        </form>

        <div>
          <span className="mb-2 block text-xs font-semibold text-zinc-300">
            Your Custom Words ({customWords.length})
          </span>
          {customWords.length === 0 ? (
            <p className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-3 text-xs text-zinc-500">
              No custom words added yet. Built-in Fiverr words below are already active.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {customWords.map((item) => (
                <span
                  key={item.word}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#FFD000]/30 bg-[#FFD000]/10 px-2.5 py-1 text-xs text-zinc-100"
                >
                  <span>
                    {item.word} →{" "}
                    <strong className="text-[#FFD000]">
                      {formatMaskedWord(
                        item.word,
                        item.splitIndex,
                        preferences.defaultMaskStyle,
                      )}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => removeCustomWord(item.word)}
                    aria-label={`Remove ${item.word}`}
                    className="text-zinc-400 hover:text-rose-400"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-white/[0.08] pt-4">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
            <ShieldAlert className="h-3.5 w-3.5 text-purple-400" />
            <span>
              Built-in Fiverr Flagged Words ({DEFAULT_RESTRICTED_WORDS.length})
            </span>
          </div>
          <div className="flex max-h-48 flex-wrap gap-1.5 overflow-y-auto pr-1">
            {DEFAULT_RESTRICTED_WORDS.map((item) => (
              <span
                key={item.word}
                className="rounded-md border border-white/[0.07] bg-[#161820] px-2 py-1 text-[11px] text-zinc-300"
              >
                {item.word} →{" "}
                <span className="text-[#FFD000]">
                  {formatMaskedWord(
                    item.word,
                    item.splitIndex,
                    preferences.defaultMaskStyle,
                  )}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}

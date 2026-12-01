"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  History as HistoryIcon,
  Search,
  Trash2,
} from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useRewriter } from "@/context/RewriterContext";
import { MESSAGE_PURPOSES, TONE_OPTIONS } from "@/data/rewriter-data";
import { copyTextToClipboard, formatDateTime } from "@/lib/utils";
import type { HistoryItem } from "@/types/rewriter";

const PAGE_SIZE = 4;

export default function HistoryPage() {
  const { history, deleteHistoryItem, clearHistory, pushToast } = useRewriter();

  const [search, setSearch] = useState("");
  const [toneFilter, setToneFilter] = useState("All");
  const [purposeFilter, setPurposeFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return history.filter((item) => {
      const matchesTone = toneFilter === "All" || item.tone === toneFilter;
      const matchesPurpose =
        purposeFilter === "All" || item.purpose === purposeFilter;
      const matchesSearch = q
        ? item.original.toLowerCase().includes(q) ||
          item.rewritten.toLowerCase().includes(q) ||
          item.tone.toLowerCase().includes(q)
        : true;
      return matchesTone && matchesPurpose && matchesSearch;
    });
  }, [history, search, toneFilter, purposeFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  async function handleCopyAgain(text: string) {
    const ok = await copyTextToClipboard(text);
    if (ok) pushToast("Copied to clipboard");
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] px-3.5 py-5 sm:px-6 sm:py-7 lg:px-10 xl:px-12">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Rewrite History
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Review, copy, or manage your previously rewritten Fiverr messages.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#14161d] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-rose-500/40 hover:text-rose-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear All History</span>
          </button>
        )}
      </div>

      {/* Search & Filters */}
      <div className="mb-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/[0.08] bg-[#111318] p-4 md:grid-cols-12">
        <div className="relative md:col-span-6">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search original or rewritten messages..."
            className="w-full rounded-lg border border-white/[0.09] bg-[#161820] py-2 pr-3 pl-9 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#FFD000]/60 focus:outline-none"
          />
        </div>

        <div className="md:col-span-3">
          <select
            aria-label="Filter by tone"
            value={toneFilter}
            onChange={(e) => {
              setToneFilter(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-lg border border-white/[0.09] bg-[#161820] px-3 py-2 text-xs text-zinc-200 focus:border-[#FFD000]/60 focus:outline-none"
          >
            <option value="All">All Tones</option>
            {TONE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            aria-label="Filter by purpose"
            value={purposeFilter}
            onChange={(e) => {
              setPurposeFilter(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-lg border border-white/[0.09] bg-[#161820] px-3 py-2 text-xs text-zinc-200 focus:border-[#FFD000]/60 focus:outline-none"
          >
            <option value="All">All Purposes</option>
            {MESSAGE_PURPOSES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* List */}
      {paginated.length === 0 ? (
        <EmptyState
          icon={HistoryIcon}
          title="No matching history items"
          description="Try clearing your filters or rewrite a new message from the Dashboard."
        />
      ) : (
        <div className="space-y-3">
          {paginated.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/[0.08] bg-[#111318] p-4 transition hover:border-white/15"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#FFD000]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFD000]">
                    {item.tone}
                  </span>
                  <span className="rounded-md bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-medium text-purple-300">
                    {item.purpose}
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    {item.source} · {formatDateTime(item.createdAt)}
                  </span>
                </div>

                <div className="flex w-full flex-wrap items-center justify-end gap-1.5 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="rounded-lg border border-white/[0.08] bg-[#171922] px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/20 hover:text-white"
                  >
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyAgain(item.rewritten)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFD000]/30 bg-[#FFD000]/10 px-2.5 py-1.5 text-xs font-semibold text-[#FFD000] hover:bg-[#FFD000]/20"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy again</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteHistoryItem(item.id)}
                    aria-label="Delete history item"
                    className="rounded-lg border border-white/[0.08] bg-[#171922] p-1.5 text-zinc-400 transition hover:border-rose-500/35 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
                <div className="min-w-0 rounded-xl bg-[#0c0e13] p-3">
                  <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    Original
                  </span>
                  <p className="line-clamp-3 break-words [overflow-wrap:anywhere] text-xs leading-relaxed text-zinc-400">
                    {item.original}
                  </p>
                </div>
                <div className="min-w-0 rounded-xl border border-purple-500/15 bg-[#0f1118] p-3">
                  <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-purple-300">
                    Rewritten
                  </span>
                  <p className="line-clamp-3 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-xs leading-relaxed text-zinc-100">
                    {item.rewritten}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {filtered.length > PAGE_SIZE && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 text-xs text-zinc-400">
          <span>
            Showing {(safePage - 1) * PAGE_SIZE + 1}–
            {Math.min(safePage * PAGE_SIZE, filtered.length)} of{" "}
            {filtered.length} entries
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] bg-[#14161d] px-2.5 py-1.5 text-zinc-200 hover:border-white/20 disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>
            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setPage(pageNum)}
                  className={`h-8 w-8 rounded-lg border text-xs font-semibold transition ${
                    safePage === pageNum
                      ? "border-[#FFD000]/50 bg-[#FFD000] text-zinc-950"
                      : "border-white/[0.08] bg-[#14161d] text-zinc-300 hover:border-white/20"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] bg-[#14161d] px-2.5 py-1.5 text-zinc-200 hover:border-white/20 disabled:opacity-40"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      <Modal
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title="Full Message Comparison"
        description={
          selectedItem
            ? `${selectedItem.tone} · ${selectedItem.purpose} · ${formatDateTime(selectedItem.createdAt)}`
            : undefined
        }
        maxWidthClass="max-w-2xl"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="rounded-xl border border-white/[0.08] bg-[#0b0d11] p-3.5">
              <span className="mb-1.5 block text-[11px] font-semibold text-zinc-400">
                Original Message
              </span>
              <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-xs leading-relaxed text-zinc-300">
                {selectedItem.original}
              </p>
            </div>
            <div className="rounded-xl border border-purple-500/25 bg-[#12141e] p-3.5">
              <span className="mb-1.5 block text-[11px] font-semibold text-purple-300">
                Rewritten Message
              </span>
              <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-xs leading-relaxed text-zinc-100">
                {selectedItem.rewritten}
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => handleCopyAgain(selectedItem.rewritten)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFD000] px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-[#f5c800]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Rewritten</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

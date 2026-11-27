"use client";

import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { BulkRewriteModal } from "@/components/rewriter/BulkRewriteModal";
import { CustomWordsModal } from "@/components/rewriter/CustomWordsModal";
import { ToneSelector } from "@/components/rewriter/ToneSelector";
import { Modal } from "@/components/ui/Modal";
import { ToastContainer } from "@/components/ui/Toast";
import { RewriterProvider, useRewriter } from "@/context/RewriterContext";
import { WRITING_STYLES } from "@/data/rewriter-data";
import { cn } from "@/lib/utils";
import type { RestrictedMaskStyle, WritingStyleOption } from "@/types/rewriter";

function GlobalModals() {
  const {
    isSettingsOpen,
    setSettingsOpen,
    preferences,
    updatePreferences,
    pushToast,
  } = useRewriter();

  return (
    <>
      <BulkRewriteModal />
      <CustomWordsModal />

      <Modal
        open={isSettingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Workspace Preferences"
        description="Configure default rewriting and restricted-word masking behavior."
      >
        <div className="space-y-4">
          <ToneSelector
            label="Default Tone"
            value={preferences.defaultTone}
            onChange={(defaultTone) => updatePreferences({ defaultTone })}
            compact
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="default-style-select"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Default Writing Style
              </label>
              <select
                id="default-style-select"
                value={preferences.defaultStyle}
                onChange={(e) =>
                  updatePreferences({
                    defaultStyle: e.target.value as WritingStyleOption,
                  })
                }
                className="w-full rounded-lg border border-white/[0.09] bg-[#161820] px-3 py-2 text-xs text-zinc-100 focus:border-[#FFD000]/60 focus:outline-none"
              >
                {WRITING_STYLES.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="default-mask-select"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Restricted Word Format
              </label>
              <select
                id="default-mask-select"
                value={preferences.defaultMaskStyle}
                onChange={(e) =>
                  updatePreferences({
                    defaultMaskStyle: e.target.value as RestrictedMaskStyle,
                  })
                }
                className="w-full rounded-lg border border-white/[0.09] bg-[#161820] px-3 py-2 text-xs text-zinc-100 focus:border-[#FFD000]/60 focus:outline-none"
              >
                <option value="apostrophe">Apostrophe (pay&apos;ment)</option>
                <option value="hyphen">Hyphen (pay-ment)</option>
                <option value="dot">Dot (pay.ment)</option>
              </select>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-white/[0.07] pt-3">
            <label className="flex cursor-pointer items-center justify-between gap-3 text-xs text-zinc-200">
              <span>Auto-copy rewritten message to clipboard</span>
              <input
                type="checkbox"
                checked={preferences.autoCopy}
                onChange={(e) =>
                  updatePreferences({ autoCopy: e.target.checked })
                }
                className="h-4 w-4 accent-[#FFD000]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 text-xs text-zinc-200">
              <span>Show word count in editor footers</span>
              <input
                type="checkbox"
                checked={preferences.showWordCount}
                onChange={(e) =>
                  updatePreferences({ showWordCount: e.target.checked })
                }
                className="h-4 w-4 accent-[#FFD000]"
              />
            </label>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                setSettingsOpen(false);
                pushToast("Preferences saved");
              }}
              className="rounded-lg bg-[#FFD000] px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-[#f5c800]"
            >
              Done
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

function ShellFrame({ children }: { children: ReactNode }) {
  const { theme } = useRewriter();

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative flex min-h-full flex-col transition-colors duration-200",
        theme === "light"
          ? "theme-light bg-[#f8fafc] text-slate-900"
          : "theme-dark bg-[#08090c] text-zinc-100",
      )}
    >
      {/* Subtle ambient SaaS background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[420px] overflow-hidden"
      >
        <div
          className={cn(
            "mx-auto h-full max-w-6xl",
            theme === "light"
              ? "bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.08),transparent_55%),radial-gradient(ellipse_at_top_right,rgba(255,208,0,0.12),transparent_50%)]"
              : "bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.11),transparent_55%),radial-gradient(ellipse_at_top_right,rgba(255,208,0,0.08),transparent_50%)]",
          )}
        />
      </div>

      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <GlobalModals />
      <ToastContainer />
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <RewriterProvider>
      <ShellFrame>{children}</ShellFrame>
    </RewriterProvider>
  );
}

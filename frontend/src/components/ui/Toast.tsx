"use client";

import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useRewriter } from "@/context/RewriterContext";
import { cn } from "@/lib/utils";

export function ToastContainer() {
  const { toasts, dismissToast } = useRewriter();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-sm flex-col gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-full"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === "error"
            ? AlertCircle
            : toast.variant === "info"
              ? Info
              : CheckCircle2;

        return (
          <div
            key={toast.id}
            className={cn(
              "flex items-start gap-3 rounded-xl border bg-[#14161d]/95 p-3.5 shadow-2xl backdrop-blur-md transition-all",
              toast.variant === "error"
                ? "border-rose-500/30"
                : toast.variant === "info"
                  ? "border-purple-500/30"
                  : "border-emerald-500/30",
            )}
          >
            <Icon
              className={cn(
                "mt-0.5 h-4 w-4 shrink-0",
                toast.variant === "error"
                  ? "text-rose-400"
                  : toast.variant === "info"
                    ? "text-purple-400"
                    : "text-emerald-400",
              )}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-zinc-100">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-zinc-400">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

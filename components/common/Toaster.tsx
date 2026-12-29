"use client";

import { AlertTriangle, CheckCircle2, X, XCircle } from "lucide-react";
import { create } from "zustand";
import { cn } from "@/lib/utils";

type ToastKind = "success" | "warning" | "error";

interface ToastItem {
  id: number;
  kind: ToastKind;
  message: string;
}

interface ToastState {
  items: ToastItem[];
  push: (kind: ToastKind, message: string) => void;
  dismiss: (id: number) => void;
}

/** Warnings and errors carry a reason to read, so they stay up longer. */
const TOAST_MS: Record<ToastKind, number> = { success: 4000, warning: 7000, error: 7000 };
let nextId = 1;

const useToastStore = create<ToastState>((set, get) => ({
  items: [],
  push: (kind, message) => {
    const id = nextId++;
    set({ items: [...get().items, { id, kind, message }] });
    setTimeout(() => get().dismiss(id), TOAST_MS[kind]);
  },
  dismiss: (id) => set({ items: get().items.filter((t) => t.id !== id) }),
}));

/** Short pop-up notices in the top-right corner; they close by themselves. */
export const toast = {
  success: (message: string) => useToastStore.getState().push("success", message),
  warning: (message: string) => useToastStore.getState().push("warning", message),
  error: (message: string) => useToastStore.getState().push("error", message),
};

/** Mount once (AdminShell) to show the notices raised with `toast`. */
export function Toaster() {
  const items = useToastStore((s) => s.items);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
      {items.map((t) => {
        const Icon = t.kind === "success" ? CheckCircle2 : t.kind === "warning" ? AlertTriangle : XCircle;
        const tone = {
          success: { border: "border-success-foreground/20", icon: "text-success-foreground" },
          warning: { border: "border-warning-foreground/20", icon: "text-warning-foreground" },
          error: { border: "border-danger-foreground/20", icon: "text-destructive" },
        }[t.kind];
        return (
          <div
            key={t.id}
            role={t.kind === "success" ? "status" : "alert"}
            className={cn(
              "pointer-events-auto flex items-start gap-2 rounded-lg border bg-card px-4 py-3 text-sm shadow-lg",
              tone.border,
            )}
          >
            <Icon
              className={cn("mt-0.5 h-4 w-4 shrink-0", tone.icon)}
              aria-hidden="true"
            />
            <p className="flex-1 text-foreground">{t.message}</p>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="text-muted-foreground hover:text-foreground/80"
              aria-label="ปิด"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

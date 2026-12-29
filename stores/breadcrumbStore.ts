import { useEffect } from "react";
import { create } from "zustand";

interface BreadcrumbState {
  /** Name of the open record, shown last in the top bar (null on list pages). */
  detail: string | null;
  setDetail: (detail: string | null) => void;
}

export const useBreadcrumbStore = create<BreadcrumbState>((set) => ({
  detail: null,
  setDetail: (detail) => set({ detail }),
}));

/** Detail pages call this with the record's name; cleared when they unmount. */
export function useBreadcrumbDetail(detail: string | null) {
  const setDetail = useBreadcrumbStore((s) => s.setDetail);
  useEffect(() => {
    setDetail(detail);
    return () => setDetail(null);
  }, [detail, setDetail]);
}

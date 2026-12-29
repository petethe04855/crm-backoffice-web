"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Filter, RotateCcw } from "lucide-react";

/** Search form shown above a table: fields and the submit button share one line, wrapping when it is too narrow. */
export const SEARCH_FORM_GRID = "flex flex-wrap items-end gap-3 [&>*]:min-w-44 [&>*]:flex-1";
/** Submit button of a SEARCH_FORM_GRID form: sized to its label, at the end of the line. */
export const SEARCH_FORM_SUBMIT = "!flex-none w-full sm:w-auto sm:min-w-28";
/** A SEARCH_FORM_GRID child that takes its own line below the fields (errors, summaries). */
export const SEARCH_FORM_FULL_ROW = "order-last !basis-full";

export interface SearchPanelProps {
  title?: string;
  onReset?: () => void;
  activeFilterCount?: number;
  children: React.ReactNode;
  className?: string;
}

export function SearchPanel({
  title = "ค้นหา / ตัวกรอง",
  onReset,
  activeFilterCount = 0,
  children,
  className = "",
}: SearchPanelProps) {
  return (
    <section
      className={`rounded-xl border border-border bg-card px-5 pb-5 pt-4 shadow-sm ${className}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-foreground">
            {title}
          </h2>
          {activeFilterCount > 0 && (
            <span className="inline-flex items-center rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary-soft-foreground">
              {activeFilterCount}
            </span>
          )}
        </div>

        {onReset && (
          <Button
            size="sm"
            variant="ghost"
            onClick={onReset}
            className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
            title="ล้างตัวกรองทั้งหมด"
          >
            <RotateCcw className="mr-1 h-3 w-3" />
            ล้าง
          </Button>
        )}
      </div>

      <div className="space-y-4">{children}</div>
    </section>
  );
}

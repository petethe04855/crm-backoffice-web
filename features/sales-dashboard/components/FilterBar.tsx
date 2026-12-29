"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  CHANNEL_OPTIONS,
  PRESETS,
  REGION_OPTIONS,
  matchPreset,
  isRangeValid,
  type DateRange,
  type PresetKey,
  formatBaht,
} from "../lib/dashboard";
import type { SalesFilters, SalesSummary } from "../types/salesDashboard";
import { ThaiDateRangeInput } from "@/components/form/ThaiDateRangeInput";

/**
 * Filter bar of the dashboard, one compact row above the report: date range
 * first, then the quick presets, then channel and region. Channel pills and the region select
 * are optional so the members tab can render a date-only panel.
 */
export function FilterBar({
  filters,
  draft,
  summary,
  fetching,
  onDraftChange,
  onApply,
  onPreset,
  onChannel,
  onRegion,
  onReset,
}: {
  filters: SalesFilters;
  draft: DateRange;
  summary?: SalesSummary;
  fetching?: boolean;
  onDraftChange: (range: DateRange) => void;
  onApply: () => void;
  onPreset: (key: PresetKey) => void;
  /** Omit to hide the channel pills (date-only bar). */
  onChannel?: (value: string) => void;
  /** Omit to hide the region select (date-only bar). */
  onRegion?: (value: string) => void;
  onReset: () => void;
}) {
  const activePreset = matchPreset({
    from: filters.dateFrom,
    to: filters.dateTo,
  });
  const valid = isRangeValid(draft.from, draft.to);

  return (
    <section aria-label="ตัวกรองรายงาน" className="rounded-xl border border-border bg-card px-5 py-4 shadow-sm">
      <div className="flex flex-wrap items-end gap-x-5 gap-y-3.5">
        <div className="w-full space-y-1.5 sm:w-72">
          <Label htmlFor="sd-range">ช่วงวันที่</Label>
          <ThaiDateRangeInput
            id="sd-range"
            value={{ start: draft.from, end: draft.to }}
            onChange={(r) => onDraftChange({ from: r.start, to: r.end })}
          />
        </div>

        <div>
          <div role="group" aria-label="ช่วงด่วน" className="flex flex-wrap gap-1.5">
            {PRESETS.map((preset) => (
              <button
                type="button"
                key={preset.key}
                aria-pressed={activePreset === preset.key}
                onClick={() => onPreset(preset.key)}
                className={cn(
                  "min-h-9 rounded-lg border px-3 text-[13px] transition-colors",
                  activePreset === preset.key
                    ? "border-primary/40 bg-primary-soft font-semibold text-primary-soft-foreground"
                    : "border-border text-foreground/70 hover:bg-secondary",
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {onChannel && (
          <div className="space-y-1.5">
            <Label>ช่องทาง</Label>
            <div className="flex flex-wrap gap-1.5">
              {CHANNEL_OPTIONS.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  onClick={() => onChannel(option.value)}
                  className={cn(
                    "min-h-9 rounded-lg border px-3 text-[13px] transition-colors",
                    filters.channel === option.value
                      ? "border-primary/40 bg-primary-soft font-semibold text-primary-soft-foreground"
                      : "border-border text-foreground/70 hover:bg-secondary",
                  )}
                >
                  <span aria-hidden>{option.icon}</span> {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {onRegion && (
          <div className="space-y-1.5">
            <Label htmlFor="sd-region">ภูมิภาค</Label>
            <Select
              id="sd-region"
              value={filters.region}
              onChange={(e) => onRegion(e.target.value)}
            >
              <option value="">ทุกภูมิภาค</option>
              {REGION_OPTIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </Select>
          </div>
        )}

        <div className="ml-auto flex items-center gap-2">
          <Button type="button" variant="ghost" className="text-foreground/70" onClick={onReset} title="ล้างตัวกรองทั้งหมด">
            <RotateCcw className="mr-1.5 h-4 w-4" aria-hidden="true" />
            ล้าง
          </Button>
          <Button type="button" onClick={onApply} disabled={!valid || fetching}>
            {fetching ? "กำลังอัปเดต…" : "ใช้ช่วงนี้"}
          </Button>
        </div>
      </div>
      {!valid && (
        <p role="alert" className="mt-3 text-xs text-destructive">
          ช่วงวันที่ต้องเรียงถูกและไม่เกิน 366 วัน
        </p>
      )}
      {summary && (
        <p className="mt-3 text-xs text-muted-foreground">
          ยอดรวม <span className="font-medium text-foreground">{formatBaht(summary.sales)}</span>
        </p>
      )}
    </section>
  );
}

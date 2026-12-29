"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { DataTable, type Column } from "@/components/common/DataTable";
import { formatThaiDateTime } from "@/lib/utils";
import type { ApiListResponse } from "@/types/api";
import { maskEmail, maskPhone } from "../lib/mask";
import type { MemberListItem } from "../types/member";
import { MemberStatusBadge } from "./MemberStatusBadge";

function RevealCell({
  value,
  masked,
  revealed,
  onToggle,
  label,
}: {
  value: string;
  masked: string;
  revealed: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-1.5">
      <span>{revealed ? value : masked}</span>
      <button
        type="button"
        onClick={onToggle}
        className="min-h-0 rounded p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground/80"
        aria-label={revealed ? `ซ่อน${label}` : `แสดง${label}`}
        title={revealed ? `ซ่อน${label}` : `แสดง${label}`}
      >
        {revealed ? (
          <EyeOff className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <Eye className="h-3.5 w-3.5" aria-hidden />
        )}
      </button>
    </div>
  );
}

/** Column 2 of the member page. */
export function MemberTable({
  data,
  isLoading,
  isError,
  onRetry,
  onPageChange,
  onLimitChange,
}: {
  data: ApiListResponse<MemberListItem> | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}) {
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});

  const toggle = useCallback(
    (key: string) =>
      setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] })),
    [],
  );

  const columns = useMemo<Column<MemberListItem>[]>(
    () => [
      {
        key: "memberCode",
        label: "สมาชิก",
        render: (m) => (
          <Link href={`/members/${m.id}`} className="group block">
            <span className="block font-semibold text-foreground group-hover:underline">
              {m.firstName} {m.lastName}
            </span>
            <span className="block text-xs text-primary-soft-foreground">{m.memberCode}</span>
          </Link>
        ),
      },
      {
        key: "email",
        label: "ติดต่อ",
        render: (m) => (
          <div>
            <div>
              {m.email ? (
                <RevealCell
                  value={m.email}
                  masked={maskEmail(m.email)}
                  revealed={!!revealedKeys[`${m.id}:email`]}
                  onToggle={() => toggle(`${m.id}:email`)}
                  label="อีเมล"
                />
              ) : (
                "—"
              )}
            </div>
            <div className="text-[13px] text-muted-foreground">
              {m.phone ? (
                <RevealCell
                  value={m.phone}
                  masked={maskPhone(m.phone)}
                  revealed={!!revealedKeys[`${m.id}:phone`]}
                  onToggle={() => toggle(`${m.id}:phone`)}
                  label="เบอร์โทร"
                />
              ) : (
                "—"
              )}
            </div>
          </div>
        ),
      },
      { key: "tierName", label: "ระดับ" },
      { key: "pointBalance", label: "แต้ม", numeric: true, render: (m) => <span className="font-semibold">{m.pointBalance.toLocaleString("th-TH")}</span> },
      { key: "lifetimeSpend", label: "ยอดซื้อสะสม", money: true },
      { key: "status", label: "สถานะ", render: (m) => <MemberStatusBadge status={m.status} /> },
      {
        key: "lastActiveAt",
        label: "ใช้งานล่าสุด",
        render: (m) => (m.lastActiveAt ? formatThaiDateTime(m.lastActiveAt, { includeTime: false }) : "—"),
      },
      { key: "registeredAt", label: "วันที่สมัคร", render: (m) => formatThaiDateTime(m.registeredAt, { includeTime: false }) },
    ],
    [revealedKeys, toggle],
  );

  return (
    <DataTable
      rows={data?.data ?? []}
      columns={columns}
      meta={data?.meta ?? { page: 1, limit: 20, total: 0 }}
      isLoading={isLoading}
      isError={isError}
      onRetry={onRetry}
      onPageChange={onPageChange}
      onLimitChange={onLimitChange}
    />
  );
}

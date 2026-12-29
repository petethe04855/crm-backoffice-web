"use client";

import { Pagination } from "./Pagination";
import { Loading } from "./Loading";
import { ErrorState } from "./ErrorState";
import type { ApiPaginationMeta } from "@/types/api";

export interface Column<T> {
  key: keyof T;
  label: string;
  money?: boolean;
  /** Right-align a number column that is not money. */
  numeric?: boolean;
  render?: (row: T) => React.ReactNode;
}

export function DataTable<T extends { id: string | number }>({
  rows,
  columns,
  meta,
  isLoading,
  isError,
  onRetry,
  onPageChange,
  onLimitChange,
  actions,
}: {
  rows: T[];
  columns: Column<T>[];
  meta: ApiPaginationMeta;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onPageChange: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  actions?: (row: T) => React.ReactNode;
}) {
  if (isLoading) return <Loading message="กำลังโหลดข้อมูล…" />;
  if (isError)
    return (
      <ErrorState
        message="โหลดข้อมูลไม่สำเร็จ กรุณาตรวจสอบการเชื่อมต่อ CRM API"
        onRetry={onRetry}
      />
    );

  const limit = meta.limit || 10;
  const totalPages =
    meta.totalPages && meta.totalPages > 0
      ? meta.totalPages
      : Math.max(1, Math.ceil(meta.total / limit));

  return (
    <section className="border border-border bg-card rounded-xl overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
        <span className="text-sm font-semibold text-foreground">
          รายการทั้งหมด
        </span>
        <span className="text-xs text-muted-foreground">
          {meta.total.toLocaleString("th-TH")} รายการ
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary border-b border-border">
            <tr>
              {columns.map((c) => (
                <th
                  key={String(c.key)}
                  className={
                    "px-5 py-3 text-xs font-semibold text-foreground/70 whitespace-nowrap " +
                    (c.money || c.numeric ? "text-right" : "text-left")
                  }
                >
                  {c.label}
                </th>
              ))}
              {actions && (
                <th className="px-5 py-3 text-right text-xs font-semibold text-foreground/70">
                  <span>จัดการ</span>
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-secondary/60 transition-colors"
              >
                {columns.map((c) => (
                  <td
                    key={String(c.key)}
                    className={
                      "px-5 py-3.5 whitespace-nowrap " +
                      (c.money || c.numeric
                        ? "text-right tabular-nums font-medium text-foreground"
                        : "text-left text-foreground/80")
                    }
                  >
                    {c.render ? (
                      c.render(row)
                    ) : row[c.key] === null ||
                      row[c.key] === undefined ||
                      row[c.key] === "" ? (
                      "—"
                    ) : c.money ? (
                      new Intl.NumberFormat("th-TH", {
                        style: "currency",
                        currency: "THB",
                      }).format(Number(row[c.key]))
                    ) : (
                      String(row[c.key])
                    )}
                  </td>
                ))}
                {actions && (
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    {actions(row)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {rows.length === 0 && (
          <div className="text-center py-12 text-sm text-muted-foreground">
            <p className="font-medium text-foreground/70">
              ไม่พบข้อมูลตามเงื่อนไขนี้
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              ลองปรับเปลี่ยนคำค้นหาหรือตัวกรอง
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-border">
        <Pagination
          currentPage={meta.page}
          totalPages={totalPages}
          totalItems={meta.total}
          limit={limit}
          onPageChange={onPageChange}
          onLimitChange={onLimitChange}
        />
      </div>
    </section>
  );
}

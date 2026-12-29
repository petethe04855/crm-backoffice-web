"use client";

import { ImagePlus } from "lucide-react";
import { DataTable, type Column } from "@/components/common/DataTable";
import { RowActions } from "@/components/common/RowActions";
import { formatThaiDateTime } from "@/lib/utils";
import type { ApiListResponse } from "@/types/api";
import type { Promotion } from "../types/promotion";
import { PromotionPublicSwitch } from "./PromotionPublicSwitch";
import { PromotionPriorityInput } from "./PromotionPriorityInput";
import { mediaUrl } from "@/lib/media";
import { LineVisibilityBadge } from "@/features/line-oa/components/LineVisibilityBadge";
import { useDeletePromotion } from "../hooks/usePromotions";

/** Decorative: the promotion title is always next to it. */
function Thumbnail({ src }: { src: string }) {
  if (!src) {
    return (
      <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded-md border border-dashed border-input bg-secondary/60 text-muted-foreground">
        <ImagePlus className="h-4 w-4" aria-hidden="true" />
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- uploaded files live on the API host
    <img
      src={mediaUrl(src)}
      alt=""
      className="h-10 w-16 shrink-0 rounded-md border border-border object-cover"
    />
  );
}

function makeColumns(canManage: boolean, rows: Promotion[]): Column<Promotion>[] {
  return [
    {
      key: "title",
      label: "โปรโมชั่น",
      render: (p) => (
        <div className="flex items-center gap-3">
          <Thumbnail src={p.imageUrl} />
          <span className="max-w-60 truncate font-semibold text-foreground" title={p.title}>
            {p.title}
          </span>
        </div>
      ),
    },
    {
      key: "displayStartAt",
      label: "ช่วงที่แสดง",
      render: (p) =>
        p.displayStartAt && p.displayEndAt ? (
          <div>
            <p>{formatThaiDateTime(p.displayStartAt)}</p>
            <p className="text-[13px] text-muted-foreground">ถึง {formatThaiDateTime(p.displayEndAt)}</p>
          </div>
        ) : (
          <span className="text-muted-foreground">ยังไม่กำหนด</span>
        ),
    },
    {
      key: "status",
      label: "สถานะ",
      render: (p) => (
        <PromotionPublicSwitch promotion={p} canManage={canManage} />
      ),
    },
    {
      key: "priority",
      label: "ลำดับใน LINE",
      render: (p) => (
        <PromotionPriorityInput promotion={p} canManage={canManage} others={rows} />
      ),
    },
    {
      key: "lineVisibility",
      label: "LINE OA",
      render: (p) => <LineVisibilityBadge value={p.lineVisibility} />,
    },
  ];
}

/** edit / delete (drafts only). The public switch lives in the status column. */
function PromotionRowActions({
  p,
  canManage,
}: {
  p: Promotion;
  canManage: boolean;
}) {
  const remove = useDeletePromotion();
  if (!canManage)
    return <RowActions editHref={`/promotions/${p.id}`} confirmDelete="" />;

  return (
    <RowActions
      editHref={`/promotions/${p.id}`}
      remove={{
        label: "ลบ",
        run: () => remove.mutateAsync(p.id),
        disabledReason:
          p.status === "draft" ? undefined : "ลบได้เฉพาะโปรที่ยังไม่เคยเผยแพร่",
      }}
      confirmDelete={`ลบโปรโมชั่น "${p.title}"? การลบย้อนกลับไม่ได้`}
    />
  );
}

/** Column 2 of the promotion page. */
export function PromotionTable({
  data,
  isLoading,
  isError,
  onRetry,
  onPageChange,
  onLimitChange,
  canManage = false,
}: {
  canManage?: boolean;
  data: ApiListResponse<Promotion> | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}) {
  return (
    <DataTable
      rows={data?.data ?? []}
      columns={makeColumns(canManage, data?.data ?? [])}
      meta={data?.meta ?? { page: 1, limit: 20, total: 0 }}
      isLoading={isLoading}
      isError={isError}
      onRetry={onRetry}
      onPageChange={onPageChange}
      onLimitChange={onLimitChange}
      actions={(p) => <PromotionRowActions p={p} canManage={canManage} />}
    />
  );
}

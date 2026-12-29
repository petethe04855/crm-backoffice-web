import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5 mb-6">
      <div>
        <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Chawy · CRM backoffice</p>
        <h1 className="text-2xl font-bold leading-snug sm:text-[28px]">{title}</h1>
        {description && <p className="text-sm text-muted-foreground mt-1 max-w-2xl">{description}</p>}
      </div>
      {actions}
    </header>
  );
}

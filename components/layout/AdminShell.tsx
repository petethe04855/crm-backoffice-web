"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/common/Toaster";
import { BrandMark } from "@/components/layout/BrandMark";
import { NAV_ITEMS, NAV_SECTIONS, activeNavHref, type NavItem } from "@/components/layout/nav";
import { cn } from "@/lib/utils";
import { hasPermission, useAuthStore } from "@/stores/authStore";
import { useBreadcrumbStore } from "@/stores/breadcrumbStore";

/** Brand + grouped menu, shared by the desktop sidebar and the mobile drawer. */
function SidebarContent({
  items,
  activeHref,
  onNavigate,
  onClose,
}: {
  items: NavItem[];
  activeHref: string | undefined;
  onNavigate?: () => void;
  /** Shows the close button (mobile drawer only). */
  onClose?: () => void;
}) {
  return (
    <>
      <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-sidebar-border px-4">
        <BrandMark className="h-[34px] w-[34px] rounded-lg p-1" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold leading-tight text-white">CHAWY CRM</p>
          <p className="truncate text-xs text-sidebar-muted">ระบบหลังบ้านสมาชิก</p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดเมนู"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-sidebar-muted hover:bg-sidebar-hover hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
      <nav aria-label="เมนูหลัก" className="sidebar-scroll flex-1 space-y-4 overflow-y-auto px-3 py-4">
        {NAV_SECTIONS.map((section) => {
          const sectionItems = items.filter((i) => i.section === section.key);
          if (sectionItems.length === 0) return null;
          return (
            <div key={section.key} className="space-y-0.5">
              <p className="px-3 pb-1.5 text-[11px] font-semibold text-sidebar-muted">{section.title}</p>
              {sectionItems.map(({ href, label, icon: Icon }) => {
                const active = href === activeHref;
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors",
                      active
                        ? "bg-sidebar-active font-semibold text-sidebar-active-foreground shadow-sm"
                        : "text-sidebar-foreground hover:bg-sidebar-hover hover:text-white",
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {label}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>
    </>
  );
}

/** Sidebar + top bar. Menu items are filtered by the staff member's permissions. */
export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const logout = useAuthStore((s) => s.logout);
  const detail = useBreadcrumbStore((s) => s.detail);
  const [menuOpen, setMenuOpen] = useState(false);
  const items = NAV_ITEMS.filter((i) => hasPermission(session, i.permission));
  const activeHref = activeNavHref(
    pathname,
    items.map((i) => i.href),
  );
  const activeItem = items.find((i) => i.href === activeHref);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <aside className="hidden w-60 shrink-0 flex-col bg-sidebar lg:flex">
        <SidebarContent items={items} activeHref={activeHref} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-sidebar/60" aria-hidden="true" onClick={() => setMenuOpen(false)} />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="เมนู"
            className="relative flex h-full w-72 max-w-[85%] flex-col bg-sidebar shadow-xl"
          >
            <SidebarContent
              items={items}
              activeHref={activeHref}
              onNavigate={() => setMenuOpen(false)}
              onClose={() => setMenuOpen(false)}
            />
          </aside>
        </div>
      )}

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="เปิดเมนู"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
            <p className="truncate text-[13px] text-muted-foreground">
              CRM
              {activeItem && (
                <>
                  <span className="px-2 text-input" aria-hidden="true">
                    /
                  </span>
                  <Link href={activeItem.href} className={cn("hover:text-primary", !detail && "font-semibold text-foreground")}>
                    {activeItem.label}
                  </Link>
                </>
              )}
              {detail && (
                <>
                  <span className="px-2 text-input" aria-hidden="true">
                    /
                  </span>
                  <span className="font-semibold text-foreground">{detail}</span>
                </>
              )}
            </p>
          </div>
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <p className="hidden min-w-0 truncate text-[13px] sm:block">
              {session?.email}
              <span className="text-muted-foreground"> · {session?.roles.join(", ")}</span>
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="shrink-0 text-foreground/70"
              onClick={() => {
                logout();
                router.replace("/login");
              }}
            >
              <LogOut className="mr-1.5 h-4 w-4" aria-hidden="true" />
              ออกจากระบบ
            </Button>
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
        <Toaster />
      </div>
    </div>
  );
}

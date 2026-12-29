import {
  BarChart3,
  FileCheck2,
  KeyRound,
  UserX,
  Gift,
  Megaphone,
  ScanLine,
  ShieldCheck,
  SlidersHorizontal,
  Ticket,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { PERMISSIONS } from "@/features/auth/types/auth";

export type NavSectionKey = "overview" | "marketing" | "settings";

/** Menu groups, in display order. A group with no visible item is not drawn. */
export const NAV_SECTIONS: { key: NavSectionKey; title: string }[] = [
  { key: "overview", title: "ภาพรวม" },
  { key: "marketing", title: "สมาชิกและการตลาด" },
  { key: "settings", title: "ตั้งค่าระบบ" },
];

export interface NavItem {
  section: NavSectionKey;
  href: string;
  label: string;
  icon: LucideIcon;
  /** The staff member needs this permission to see the item. */
  permission: string;
}

/**
 * Sidebar menu. Modules append their entry here instead of editing
 * AdminShell; the shell only filters and renders the list.
 */
export const NAV_ITEMS: NavItem[] = [
  {
    section: "overview",
    href: "/sales-dashboard",
    label: "ยอดขาย",
    icon: BarChart3,
    permission: PERMISSIONS.salesDashboardView,
  },
  { section: "marketing", href: "/members", label: "สมาชิก", icon: Users, permission: PERMISSIONS.membersView },
  // { section: "marketing", href: "/members/data-requests", label: "คำขอลบบัญชี", icon: UserX, permission: PERMISSIONS.membersManage },
  { section: "marketing", href: "/promotions", label: "โปรโมชั่น", icon: Megaphone, permission: PERMISSIONS.promotionsView },
  { section: "marketing", href: "/rewards", label: "ของรางวัล", icon: Gift, permission: PERMISSIONS.rewardsView },
  { section: "marketing", href: "/redemptions", label: "การแลกรางวัล", icon: Truck, permission: PERMISSIONS.redemptionsFulfill },
  // { section: "marketing", href: "/coupons", label: "คูปอง", icon: Ticket, permission: PERMISSIONS.couponsView },
  // { section: "marketing", href: "/coupons/redeem", label: "กดใช้คูปอง", icon: ScanLine, permission: PERMISSIONS.couponsUse },
  { section: "marketing", href: "/product-codes", label: "รหัสสินค้า", icon: KeyRound, permission: PERMISSIONS.productCodesManage },
  
  {
    section: "settings",
    href: "/settings/points",
    label: "ตั้งค่าแต้ม",
    icon: SlidersHorizontal,
    permission: PERMISSIONS.settingsView,
  },
  {
    section: "settings",
    href: "/settings/consents",
    label: "เอกสารความยินยอม",
    icon: FileCheck2,
    permission: PERMISSIONS.consentsManage,
  },
  {
    section: "settings",
    href: "/settings/staff-roles",
    label: "ผู้ใช้ CRM",
    icon: ShieldCheck,
    permission: PERMISSIONS.staffRolesManage,
  },
];

/**
 * The href of the menu item for this path: the longest href that is the path
 * or a parent of it, so /coupons/redeem lights up "กดใช้คูปอง" and not "คูปอง".
 */
export function activeNavHref(pathname: string, hrefs: string[]): string | undefined {
  let best: string | undefined;
  for (const href of hrefs) {
    const match = pathname === href || pathname.startsWith(`${href}/`);
    if (match && (!best || href.length > best.length)) best = href;
  }
  return best;
}

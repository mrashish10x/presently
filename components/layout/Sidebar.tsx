"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck2,
  X,
  LogOut,
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  ClipboardCheck,
  FileBarChart,
  Bell,
  Settings,
  History,
  UserCircle,
  BookMarked,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/nav";

const ICONS = {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  ClipboardCheck,
  FileBarChart,
  Bell,
  Settings,
  History,
  UserCircle,
  BookMarked,
};

export function Sidebar({
  items,
  roleLabel,
  open,
  onClose,
}: {
  items: NavItem[];
  roleLabel: string;
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  const content = (
    <div className="flex h-full flex-col bg-[#101f2b] text-white">
      {/* Brand */}
      <div className="px-5 pt-6 pb-7">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 shadow-lg shadow-teal-500/20">
              <CalendarCheck2 className="h-5 w-5 text-white" />
            </span>

            <div>
              <p className="text-lg font-bold tracking-tight text-white">
                Presently
              </p>
              <p className="text-[10px] tracking-[2px] text-teal-300 uppercase">
                Attendance system
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-white/50 transition hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Role */}
      <div className="px-5 pb-5">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[1.5px] text-white/40">
            Workspace
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-teal-300">
              {roleLabel}
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        <p className="px-3 pb-3 pt-1 text-[10px] font-semibold uppercase tracking-[1.8px] text-white/30">
          Main Menu
        </p>

        {items.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/admin" &&
              item.href !== "/teacher" &&
              item.href !== "/student" &&
              pathname.startsWith(item.href));

          const Icon = ICONS[item.icon];

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all duration-200",
                active
                  ? "bg-teal-500/15 text-teal-300 shadow-sm"
                  : "text-white/55 hover:bg-white/[0.06] hover:text-white"
              )}
            >
              {active && (
                <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-teal-400" />
              )}

              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0 transition-colors",
                  active
                    ? "text-teal-300"
                    : "text-white/45 group-hover:text-white"
                )}
                strokeWidth={1.8}
              />

              <span className="flex-1">{item.label}</span>

              {active && (
                <ChevronRight className="h-4 w-4 text-teal-300" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-white/[0.08] p-3">
        <Link
          href="/login"
          className="group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-white/50 transition hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut className="h-[18px] w-[18px]" strokeWidth={1.8} />
          <span className="flex-1">Log out</span>
          <ChevronRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
        </Link>

        <p className="px-3 pb-1 pt-3 text-[10px] text-white/25">
          Presently · Smart Attendance
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[272px] shrink-0 lg:block">
        {content}
      </aside>

      {/* Mobile Sidebar */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-opacity duration-300",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        <div
          className={cn(
            "absolute inset-y-0 left-0 w-72 max-w-[85%] shadow-2xl transition-transform duration-300",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {content}
        </div>
      </div>
    </>
  );
}

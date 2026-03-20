"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Map,
  KanbanSquare,
  Compass,
} from "lucide-react";
import { BUSINESS_LINE_COLORS } from "@/lib/constants";

const mainNav = [
  { href: "/strategy", label: "Strategy", icon: Compass },
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/vision", label: "Vision Map", icon: Map },
  { href: "/tracker", label: "Project Tracker", icon: KanbanSquare },
];

const businessLineNav = [
  {
    href: "/vision?bl=exit-insights",
    label: "Exit Insights",
    color: BUSINESS_LINE_COLORS["exit-insights"],
  },
  {
    href: "/vision?bl=buy-side-outreach",
    label: "Buy-Side Outreach",
    color: BUSINESS_LINE_COLORS["buy-side-outreach"],
  },
  {
    href: "/vision?bl=fallout-re-matching",
    label: "Fallout / Re-Matching",
    color: BUSINESS_LINE_COLORS["fallout-re-matching"],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col h-screen sticky top-0 border-r border-sidebar-border">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-lg font-bold tracking-tight text-white">
          The Exit Group
        </h1>
        <p className="text-xs text-sidebar-foreground/60 mt-1">
          Transformation Dashboard
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {mainNav.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70 hover:text-white hover:bg-sidebar-accent"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}

        <div className="pt-4 pb-2">
          <p className="px-3 text-xs font-medium text-sidebar-foreground/50 uppercase tracking-wider">
            Business Lines
          </p>
        </div>

        {businessLineNav.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-sidebar-foreground/70 hover:text-white hover:bg-sidebar-accent transition-colors"
          >
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-sidebar-foreground/60">
          <p className="font-medium text-white">Transformation Focus</p>
          <p className="mt-1">44 mandates across 4 teams</p>
          <p>30-day automation sprint</p>
        </div>
      </div>
    </aside>
  );
}

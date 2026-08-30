"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  Calendar,
  Layers,
  Video,
  Youtube,
  Repeat,
  CheckCircle2,
  Send,
  BarChart3,
  Users,
  BrainCircuit,
  FolderLock,
  Building2,
  ShieldCheck,
  CreditCard,
  Settings,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Crown,
  ExternalLink,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = useState(false);

  const {
    organization,
    workspaces,
    currentWorkspaceId,
    switchWorkspace,
    calendarItems,
    leads,
    creditWallet,
    whiteLabelConfig,
  } = useApp();

  const currentWorkspace =
    workspaces.find((w) => w.id === currentWorkspaceId) || workspaces[0];

  const pendingApprovalsCount = calendarItems.filter(
    (item) => item.status === "REVIEW" || item.status === "REVISION"
  ).length;

  const newLeadsCount = leads.filter((l) => l.status === "NEW").length;

interface NavItem {
  href: string;
  label: string;
  icon: any;
  badge?: string;
  badgeColor?: string;
  highlight?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

  const navSections: NavSection[] = [
    {
      title: "OPERATING SYSTEM",
      items: [
        { href: "/", label: "Overview", icon: LayoutDashboard },
        { href: "/campaigns", label: "AI Campaigns", icon: Sparkles, badge: "AI" },
        { href: "/calendar", label: "Content Calendar", icon: Calendar },
        { href: "/content-studio", label: "Content Studio", icon: Layers },
        { href: "/video-studio", label: "Video Studio", icon: Video, highlight: true },
        { href: "/youtube-studio", label: "YouTube Studio", icon: Youtube },
        { href: "/repurposing", label: "Repurposing Engine", icon: Repeat, badge: "18x" },
        { href: "/media-library", label: "Creative Library", icon: FolderLock },
      ],
    },
    {
      title: "WORKFLOW & ROI",
      items: [
        {
          href: "/approvals",
          label: "Approval Inbox",
          icon: CheckCircle2,
          badge: pendingApprovalsCount > 0 ? String(pendingApprovalsCount) : undefined,
          badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
        },
        { href: "/publishing", label: "Publishing Queue", icon: Send },
        { href: "/analytics", label: "Unified Analytics", icon: BarChart3 },
        {
          href: "/leads",
          label: "Lead CRM",
          icon: Users,
          badge: newLeadsCount > 0 ? String(newLeadsCount) : undefined,
          badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
        },
        { href: "/brand-brain", label: "Brand Brain", icon: BrainCircuit, badge: "Vectors" },
      ],
    },
    {
      title: "AGENCY & PLATFORM",
      items: [
        { href: "/agency", label: "Agency Hub", icon: Building2 },
        { href: "/white-label", label: "White Label", icon: Crown, badge: "Partner" },
        { href: "/super-admin", label: "Platform Admin", icon: ShieldCheck },
        { href: "/billing", label: "Credits & Billing", icon: CreditCard },
        { href: "/settings", label: "Brand Settings", icon: Settings },
      ],
    },
  ];

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col border-r border-surface-border bg-surface/90 backdrop-blur-xl h-screen sticky top-0 z-40 transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-surface-border">
        {!collapsed ? (
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="truncate">
              <h1 className="font-bold text-base tracking-tight bg-gradient-to-r from-white via-slate-200 to-brand-cyan bg-clip-text text-transparent">
                {whiteLabelConfig.hideBrandOrbitAttribution
                  ? whiteLabelConfig.platformName
                  : "BRANDORBIT AI"}
              </h1>
              <p className="text-[10px] text-zinc-400 font-mono tracking-wider">
                AI MARKETING OS
              </p>
            </div>
          </div>
        ) : (
          <div className="w-9 h-9 mx-auto rounded-xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-surface-elevated transition-colors"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Agency Client Workspace Switcher */}
      {!collapsed && (
        <div className="p-3 border-b border-surface-border">
          <div className="relative">
            <button
              onClick={() => setShowWorkspaceDropdown(!showWorkspaceDropdown)}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-surface-elevated/70 border border-surface-border hover:border-brand-violet/40 transition-all text-left group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-6 h-6 rounded-md bg-brand-violet/20 border border-brand-violet/30 flex items-center justify-center text-xs font-bold text-brand-violet">
                  🏢
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {currentWorkspace?.name}
                  </p>
                  <p className="text-[10px] text-zinc-400 truncate">
                    {organization.mode} Mode
                  </p>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors flex-shrink-0" />
            </button>

            {/* Dropdown Menu */}
            {showWorkspaceDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1.5 p-1.5 rounded-xl bg-surface-elevated border border-surface-border shadow-2xl z-50 animate-in fade-in zoom-in-95">
                <p className="text-[10px] font-semibold text-zinc-400 px-2 py-1 uppercase tracking-wider">
                  Switch Workspace
                </p>
                {workspaces.map((ws) => (
                  <button
                    key={ws.id}
                    onClick={() => {
                      switchWorkspace(ws.id);
                      setShowWorkspaceDropdown(false);
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors",
                      ws.id === currentWorkspaceId
                        ? "bg-brand-violet/20 text-brand-purple font-medium"
                        : "text-zinc-300 hover:bg-surface-hover hover:text-white"
                    )}
                  >
                    <span className="truncate">{ws.name}</span>
                    {ws.id === currentWorkspaceId && (
                      <span className="w-2 h-2 rounded-full bg-brand-violet" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {navSections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            {!collapsed && (
              <p className="text-[10px] font-bold text-zinc-400 px-2.5 mb-1.5 tracking-wider uppercase">
                {section.title}
              </p>
            )}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-2.5 py-2 rounded-xl text-xs font-medium transition-all group relative",
                    isActive
                      ? "bg-gradient-to-r from-brand-violet/25 to-brand-cyan/15 text-white border border-brand-violet/40 shadow-glow"
                      : "text-zinc-400 hover:text-slate-100 hover:bg-surface-hover/80",
                    collapsed && "justify-center px-0"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon
                    className={cn(
                      "w-4 h-4 transition-colors flex-shrink-0",
                      isActive
                        ? "text-brand-cyan"
                        : item.highlight
                        ? "text-brand-coral"
                        : "text-zinc-400 group-hover:text-white"
                    )}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}

                  {!collapsed && item.badge && (
                    <span
                      className={cn(
                        "ml-auto text-[10px] px-1.5 py-0.5 rounded-full font-mono border",
                        item.badgeColor || "bg-brand-violet/20 text-brand-purple border-brand-violet/30"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}

                  {collapsed && item.badge && (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-coral" />
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Credit Wallet Summary Footer */}
      {!collapsed ? (
        <div className="p-3 border-t border-surface-border bg-surface-subtle/50">
          <Link
            href="/billing"
            className="block p-2.5 rounded-xl bg-surface-elevated/70 border border-surface-border hover:border-brand-cyan/40 transition-all"
          >
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-zinc-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
                AI Credits
              </span>
              <span className="font-mono font-bold text-brand-cyan">
                {creditWallet.aiCredits.toLocaleString()}
              </span>
            </div>
            <div className="w-full h-1.5 bg-surface-border rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-violet to-brand-cyan rounded-full"
                style={{ width: `${Math.min((creditWallet.aiCredits / 100000) * 100, 100)}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-zinc-400 mt-2">
              <span>{creditWallet.videoMinutes} mins video left</span>
              <span className="text-brand-purple hover:underline flex items-center gap-0.5">
                Upgrade <ExternalLink className="w-2.5 h-2.5" />
              </span>
            </div>
          </Link>
        </div>
      ) : (
        <div className="p-2 border-t border-surface-border flex justify-center">
          <Link
            href="/billing"
            className="p-2 rounded-xl bg-brand-violet/20 text-brand-purple hover:bg-brand-violet/30"
            title="Credit Wallet"
          >
            <CreditCard className="w-4 h-4" />
          </Link>
        </div>
      )}
    </aside>
  );
}

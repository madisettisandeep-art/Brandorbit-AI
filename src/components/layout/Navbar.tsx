"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Bell,
  Search,
  ShieldAlert,
  Flame,
  Activity,
  Plus,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  SlidersHorizontal,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Navbar() {
  const {
    organization,
    brandBrain,
    calendarItems,
    leads,
    creditWallet,
    whiteLabelConfig,
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: "n1",
      title: "New High-Intent HNI Lead",
      desc: "Dr. Ramakrishna Rao booked VIP helicopter site visit via WhatsApp",
      time: "10 mins ago",
      type: "lead",
    },
    {
      id: "n2",
      title: "Reel Scheduled Successfully",
      desc: "30-Ft Living Room Walkthrough scheduled for Instagram at 11:30 AM",
      time: "25 mins ago",
      type: "publish",
    },
    {
      id: "n3",
      title: "AI Video Render Complete",
      desc: "9:16 Short '5 Reasons Jubilee Hills is Unmatched' is ready in 4K",
      time: "1 hour ago",
      type: "video",
    },
  ];

  return (
    <header className="h-16 border-b border-surface-border bg-surface/80 backdrop-blur-xl sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6">
      {/* Left: Search & Marketing Health Score */}
      <div className="flex items-center gap-4">
        {/* Marketing Health Score Badge */}
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface-elevated border border-surface-border">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-zinc-300">
            Marketing Health:
          </span>
          <span className="text-xs font-bold text-emerald-400 font-mono">
            96/100 (Optimal)
          </span>
        </div>

        {/* Brand Brain Vector Status */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-zinc-400">
          <span className="text-brand-cyan">●</span>
          <span>Brand Brain:</span>
          <span className="font-mono text-zinc-300 font-medium">
            {brandBrain.indexedVectorCount} vectors active
          </span>
        </div>
      </div>

      {/* Right: Quick Create, Commercial Mode Badge, Wallet & Profile */}
      <div className="flex items-center gap-3">
        {/* Commercial Mode Tag */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-violet/10 border border-brand-violet/30 text-brand-purple text-xs font-semibold">
          <Globe className="w-3.5 h-3.5" />
          <span>{organization.mode} SAAS</span>
        </div>

        {/* Create with AI Button */}
        <Link
          href="/campaigns"
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-semibold shadow-glow hover:opacity-95 transition-all transform hover:scale-[1.02]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Create with AI</span>
        </Link>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-surface-elevated border border-surface-border text-zinc-400 hover:text-white hover:border-brand-violet/40 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-coral animate-ping" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-coral" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 p-2 rounded-2xl bg-surface-elevated border border-surface-border shadow-2xl z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between p-2 border-b border-surface-border">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Live Marketing Feed
                </span>
                <span className="text-[10px] text-brand-cyan font-mono">
                  Real-time
                </span>
              </div>
              <div className="space-y-1.5 p-1 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-2.5 rounded-xl bg-surface/70 border border-surface-border hover:border-brand-violet/30 transition-colors text-left"
                  >
                    <p className="text-xs font-semibold text-white">{n.title}</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5 line-clamp-2">
                      {n.desc}
                    </p>
                    <p className="text-[9px] text-zinc-400 mt-1 font-mono">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-surface-border">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-cyan to-brand-violet p-0.5 shadow-sm">
            <div className="w-full h-full rounded-full bg-surface-elevated flex items-center justify-center text-xs font-bold text-white">
              VH
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  MessageSquare,
  Sparkles,
  History,
  ShieldCheck,
  ShieldAlert,
  Clock,
  ArrowRight,
  Send,
  Eye,
  Sliders,
  Check,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ContentAsset } from "@/types";
import { getPlatformColor, getStatusBadge } from "@/lib/utils";

export default function ApprovalsPage() {
  const {
    calendarItems,
    approveCalendarItem,
    rejectCalendarItem,
    requestChange,
  } = useApp();

  const [automationMode, setAutomationMode] = useState<"DRAFT" | "APPROVAL_REQUIRED" | "AUTOPILOT">("APPROVAL_REQUIRED");
  const [selectedAsset, setSelectedAsset] = useState<ContentAsset | null>(null);
  const [changeInstruction, setChangeInstruction] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const pendingItems = calendarItems.filter(
    (item) => item.status === "REVIEW" || item.status === "REVISION" || item.status === "DRAFT"
  );

  const activeReviewItem = selectedAsset || pendingItems[0] || calendarItems[0];

  const handleRequestChange = (id: string) => {
    if (!changeInstruction.trim()) return;
    setIsProcessing(true);
    requestChange(id, changeInstruction);
    setChangeInstruction("");
    setTimeout(() => {
      setIsProcessing(false);
      const updated = calendarItems.find((i) => i.id === id);
      if (updated) setSelectedAsset(updated);
    }, 800);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 text-left">
      {/* Header & Automation Modes Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-brand-violet flex items-center justify-center shadow-glow">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Governance & Approval Inbox</h1>
              <p className="text-xs text-zinc-400">
                Human-in-the-loop review queue. Compare V1, V2, V3 version diffs, trigger NLP revisions, and enforce brand safety claims.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Automation Modes */}
        <div className="flex items-center p-1 rounded-2xl bg-surface border border-surface-border">
          {[
            { id: "DRAFT", label: "Draft Mode" },
            { id: "APPROVAL_REQUIRED", label: "Approval Required" },
            { id: "AUTOPILOT", label: "Autopilot (Low-Risk)" },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => setAutomationMode(mode.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                automationMode === mode.id
                  ? "bg-brand-violet text-white shadow-glow"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Approval Grid: Pending Queue (Left) | Interactive Version Diff & NLP Revision Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 Cols: Pending Queue Cards */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Pending Review Queue ({pendingItems.length})
            </span>
            <span className="text-[10px] font-mono text-amber-400 font-bold">
              Action Required
            </span>
          </div>

          <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
            {pendingItems.map((item) => {
              const colors = getPlatformColor(item.platform);
              const badge = getStatusBadge(item.status);
              const isSelected = activeReviewItem?.id === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedAsset(item)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? "bg-brand-violet/15 border-brand-violet shadow-glow"
                      : "bg-surface-elevated/70 border-surface-border hover:border-zinc-600"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}
                    >
                      {item.platform} • {item.contentType}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">
                      V{item.version}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-white truncate">{item.topic}</h4>
                  <p className="text-[11px] text-zinc-400 line-clamp-2 italic">
                    "{item.hook}"
                  </p>

                  <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-zinc-400">
                    <span>{item.date}</span>
                    <span className={`px-2 py-0.5 rounded-full ${badge.bg}`}>
                      {badge.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 8 Cols: Side-by-Side Version Diff & NLP Change Request Engine */}
        {activeReviewItem && (
          <div className="lg:col-span-8 space-y-6">
            {/* Active Review Card */}
            <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-6 shadow-card">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-border pb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-cyan uppercase tracking-widest">
                    {activeReviewItem.platform} • {activeReviewItem.contentType} • SCHEDULED FOR {activeReviewItem.date}
                  </span>
                  <h2 className="text-lg font-bold text-white mt-1">{activeReviewItem.topic}</h2>
                </div>

                {/* Safety Claim Check Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Brand Brain Verified</span>
                </div>
              </div>

              {/* Version History Diff View */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <History className="w-4 h-4 text-brand-violet" />
                    <span>Audit Trail: Version Evolution</span>
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    Currently Viewing: <strong className="text-brand-cyan">Version {activeReviewItem.version}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Version 1 Baseline */}
                  <div className="p-4 rounded-2xl bg-surface border border-surface-border space-y-2 opacity-80">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400 border-b border-surface-border pb-1.5">
                      <span>VERSION 1 (Initial AI Draft)</span>
                      <span>Baseline</span>
                    </div>
                    <p className="text-xs text-zinc-300 italic font-medium">
                      "{activeReviewItem.versionHistory[0]?.hook || activeReviewItem.hook}"
                    </p>
                    <p className="text-[11px] text-zinc-400 whitespace-pre-line line-clamp-4">
                      {activeReviewItem.versionHistory[0]?.caption || activeReviewItem.caption}
                    </p>
                  </div>

                  {/* Current Active Version (V2 / V3) */}
                  <div className="p-4 rounded-2xl bg-brand-violet/10 border border-brand-violet/40 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-brand-purple border-b border-brand-violet/20 pb-1.5 font-bold">
                      <span>VERSION {activeReviewItem.version} (Active Iteration)</span>
                      <span>✨ Latest AI Revision</span>
                    </div>
                    <p className="text-xs text-white font-semibold italic">
                      "{activeReviewItem.hook}"
                    </p>
                    <p className="text-[11px] text-zinc-200 whitespace-pre-line leading-relaxed">
                      {activeReviewItem.caption}
                    </p>
                    <div className="p-2 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 text-[10px] font-mono text-brand-cyan">
                      💬 CTA: {activeReviewItem.cta}
                    </div>
                  </div>
                </div>
              </div>

              {/* Natural Language Change Request Input */}
              <div className="p-5 rounded-2xl bg-surface/80 border border-surface-border space-y-3">
                <label className="text-xs font-bold text-white uppercase tracking-wider block">
                  Request AI Revision (Natural Language)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={changeInstruction}
                    onChange={(e) => setChangeInstruction(e.target.value)}
                    placeholder="E.g., 'Make the hook bolder and switch the CTA to direct WhatsApp site tour booking'..."
                    className="flex-1 p-3 rounded-xl bg-surface-elevated border border-surface-border text-xs text-white focus:border-brand-violet"
                  />
                  <button
                    onClick={() => handleRequestChange(activeReviewItem.id)}
                    disabled={isProcessing}
                    className="px-5 py-3 rounded-xl bg-brand-violet hover:bg-brand-violet/90 text-white text-xs font-bold shadow-glow transition-all flex items-center gap-1.5 flex-shrink-0"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isProcessing ? "Revising..." : "Generate Revision"}</span>
                  </button>
                </div>
              </div>

              {/* Final Action Bar */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-surface-border">
                <button
                  onClick={() => approveCalendarItem(activeReviewItem.id)}
                  className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-glow transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approve Version {activeReviewItem.version} for Scheduling</span>
                </button>

                <button
                  onClick={() => rejectCalendarItem(activeReviewItem.id, "Rejected by creative director")}
                  className="px-5 py-3 rounded-xl bg-surface hover:bg-surface-hover text-zinc-400 hover:text-red-400 text-xs font-semibold transition-colors"
                >
                  Reject Item
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Filter,
  CheckCircle2,
  Clock,
  Send,
  Eye,
  Edit3,
  Sparkles,
  Layers,
  Video,
  Share2,
  X,
  Plus,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ContentAsset, ContentStatus, SocialPlatform } from "@/types";
import { getPlatformColor, getStatusBadge } from "@/lib/utils";

export default function ContentCalendarPage() {
  const {
    calendarItems,
    approveCalendarItem,
    rejectCalendarItem,
    requestChange,
    rescheduleItem,
    bulkApproveItems,
    publishPostNow,
  } = useApp();

  const [viewMode, setViewMode] = useState<"month" | "week" | "list">("month");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [activeItem, setActiveItem] = useState<ContentAsset | null>(null);
  const [changeInstruction, setChangeInstruction] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentDateOffset, setCurrentDateOffset] = useState(0);

  const platformsList = ["ALL", "Instagram", "YouTube", "LinkedIn", "Facebook", "X"];
  const statusesList = ["ALL", "DRAFT", "REVIEW", "REVISION", "APPROVED", "SCHEDULED", "PUBLISHED"];

  const filteredItems = calendarItems.filter((item) => {
    if (selectedPlatform !== "ALL" && item.platform !== selectedPlatform) return false;
    if (selectedStatus !== "ALL" && item.status !== selectedStatus) return false;
    return true;
  });

  const handleBulkApprove = () => {
    if (selectedIds.length > 0) {
      bulkApproveItems(selectedIds);
      setSelectedIds([]);
    }
  };

  const handleApplyChangeRequest = (itemId: string) => {
    if (changeInstruction.trim()) {
      requestChange(itemId, changeInstruction);
      setChangeInstruction("");
      // Update local view
      const updated = calendarItems.find((i) => i.id === itemId);
      if (updated) setActiveItem(updated);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Calendar Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
              <CalendarIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">30-Day AI Content Calendar</h1>
              <p className="text-xs text-zinc-400">
                Multi-platform publishing grid with versioned approvals, drag-and-drop rescheduling, and official API hooks.
              </p>
            </div>
          </div>
        </div>

        {/* View Switchers & Bulk Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {selectedIds.length > 0 && (
            <button
              onClick={handleBulkApprove}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-black text-xs font-bold shadow-glow hover:opacity-90 transition-all flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Bulk Approve ({selectedIds.length})</span>
            </button>
          )}

          <div className="flex items-center rounded-2xl bg-surface border border-surface-border p-1">
            {(["month", "week", "list"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                  viewMode === mode
                    ? "bg-brand-violet text-white shadow-glow"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-surface/80 border border-surface-border">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-zinc-400 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-brand-cyan" /> Platform:
          </span>
          {platformsList.map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPlatform(p)}
              className={`px-3 py-1 rounded-xl text-xs font-medium transition-all ${
                selectedPlatform === p
                  ? "bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40"
                  : "bg-surface-elevated text-zinc-400 hover:text-white border border-surface-border"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-zinc-400 mr-1">Status:</span>
          {statusesList.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-mono transition-all ${
                selectedStatus === st
                  ? "bg-brand-violet/20 text-brand-purple border border-brand-violet/40 font-bold"
                  : "bg-surface-elevated text-zinc-400 hover:text-white border border-surface-border"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Grid View (Month / List) */}
      {viewMode === "month" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredItems.map((item) => {
            const colors = getPlatformColor(item.platform);
            const badge = getStatusBadge(item.status);
            const isSelected = selectedIds.includes(item.id);

            return (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className={`p-4 rounded-2xl bg-surface-elevated/90 border transition-all cursor-pointer flex flex-col justify-between group relative ${
                  isSelected
                    ? "border-brand-violet shadow-glow bg-brand-violet/10"
                    : "border-surface-border hover:border-brand-violet/40 hover:translate-y-[-2px]"
                }`}
              >
                {/* Header: Date, Platform, Checkbox */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          e.stopPropagation();
                          setSelectedIds((prev) =>
                            isSelected ? prev.filter((id) => id !== item.id) : [...prev, item.id]
                          );
                        }}
                        className="rounded border-zinc-700 text-brand-violet focus:ring-0 w-3.5 h-3.5 bg-surface cursor-pointer"
                      />
                      <span className="text-[11px] font-mono font-bold text-zinc-300">
                        {item.date}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}
                    >
                      {item.platform}
                    </span>
                  </div>

                  {/* Thumbnail / Visual preview */}
                  {item.visualUrl && (
                    <div className="w-full h-28 rounded-xl overflow-hidden mb-2.5 relative bg-surface border border-surface-border">
                      <img
                        src={item.visualUrl}
                        alt={item.topic}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute bottom-1.5 left-1.5 text-[9px] font-mono px-1.5 py-0.5 rounded-md bg-black/80 text-white backdrop-blur-sm">
                        {item.contentType}
                      </span>
                    </div>
                  )}

                  {/* Topic & Hook */}
                  <h4 className="text-xs font-bold text-white line-clamp-2 mb-1 group-hover:text-brand-cyan transition-colors">
                    {item.topic}
                  </h4>
                  <p className="text-[11px] text-zinc-400 line-clamp-2 italic">
                    "{item.hook}"
                  </p>
                </div>

                {/* Footer: Status Badge & Version */}
                <div className="flex items-center justify-between pt-3 mt-3 border-t border-surface-border text-xs">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${badge.bg}`}>
                    {badge.label}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">
                    V{item.version}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <div className="p-4 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-3">
          {filteredItems.map((item) => {
            const colors = getPlatformColor(item.platform);
            const badge = getStatusBadge(item.status);

            return (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="p-4 rounded-2xl bg-surface/70 border border-surface-border hover:border-brand-violet/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-mono font-bold text-zinc-300 w-24">
                    {item.date}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${colors.bg} ${colors.text} border ${colors.border}`}
                  >
                    {item.platform[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{item.topic}</p>
                    <p className="text-[11px] text-zinc-400 truncate">"{item.hook}"</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${badge.bg}`}>
                    {badge.label}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">V{item.version}</span>
                  <button className="text-xs text-brand-purple hover:underline font-semibold">
                    Inspect →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Slide-over Side Panel Drawer for Detailed Content Review */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl h-full bg-surface-elevated border-l border-surface-border p-6 lg:p-8 overflow-y-auto space-y-6 shadow-2xl animate-in slide-in-from-right duration-300 text-left">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-surface-border pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-cyan">
                  {activeItem.platform} • {activeItem.contentType} • V{activeItem.version}
                </span>
                <h3 className="text-base font-bold text-white mt-1">{activeItem.topic}</h3>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="p-2 rounded-xl bg-surface border border-surface-border text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Visual & Video Preview */}
            {activeItem.visualUrl && (
              <div className="rounded-2xl overflow-hidden border border-surface-border bg-surface relative">
                <img
                  src={activeItem.visualUrl}
                  alt={activeItem.topic}
                  className="w-full h-64 object-cover"
                />
                <span className="absolute top-3 left-3 text-[10px] font-mono px-2 py-0.5 rounded-md bg-black/80 text-brand-cyan border border-white/10">
                  {activeItem.platform} Format Preview
                </span>
              </div>
            )}

            {/* Hook & Caption */}
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-1">
                  Hook (3-Second Attention Trigger)
                </label>
                <div className="p-3.5 rounded-xl bg-surface border border-surface-border text-xs text-white font-medium italic">
                  "{activeItem.hook}"
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-1">
                  Full Platform Caption
                </label>
                <div className="p-3.5 rounded-xl bg-surface border border-surface-border text-xs text-zinc-300 whitespace-pre-line leading-relaxed font-sans">
                  {activeItem.caption}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-1">
                  Call to Action (CTA) & WhatsApp Link
                </label>
                <div className="p-3 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 text-xs text-brand-cyan font-mono">
                  💬 {activeItem.cta}
                </div>
              </div>
            </div>

            {/* Version History & Change Requests */}
            <div className="p-4 rounded-2xl bg-surface/70 border border-surface-border space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Version History (V1 to V{activeItem.version})
              </h4>
              <div className="space-y-2">
                {activeItem.versionHistory.map((vh) => (
                  <div key={vh.versionNumber} className="p-2.5 rounded-xl bg-surface-elevated text-xs space-y-1">
                    <div className="flex justify-between font-mono text-[10px] text-zinc-400">
                      <span>Version {vh.versionNumber}</span>
                      <span>{new Date(vh.createdAt).toLocaleDateString()}</span>
                    </div>
                    {vh.changeReason && (
                      <p className="text-brand-purple text-[11px]">{vh.changeReason}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Natural Language AI Change Request */}
              <div className="pt-2">
                <label className="text-xs font-semibold text-zinc-300 block mb-1">
                  Request AI Revision (Natural Language)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={changeInstruction}
                    onChange={(e) => setChangeInstruction(e.target.value)}
                    placeholder="E.g., Make hook punchier and switch CTA to WhatsApp..."
                    className="flex-1 p-2.5 rounded-xl bg-surface border border-surface-border text-xs text-white focus:border-brand-violet"
                  />
                  <button
                    onClick={() => handleApplyChangeRequest(activeItem.id)}
                    className="px-4 py-2 rounded-xl bg-brand-violet hover:bg-brand-violet/90 text-white text-xs font-bold transition-all shadow-glow"
                  >
                    Revise
                  </button>
                </div>
              </div>
            </div>

            {/* Action Bar (Approve / Publish / Reject) */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-surface-border">
              <button
                onClick={() => {
                  approveCalendarItem(activeItem.id);
                  setActiveItem(null);
                }}
                className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-glow transition-all flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve Post</span>
              </button>

              <button
                onClick={() => {
                  publishPostNow(activeItem.id);
                  setActiveItem(null);
                }}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white font-bold text-xs shadow-glow hover:opacity-95 transition-all flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>Publish Now</span>
              </button>

              <button
                onClick={() => {
                  rejectCalendarItem(activeItem.id, "Needs revision from creative director");
                  setActiveItem(null);
                }}
                className="px-4 py-3 rounded-xl bg-surface hover:bg-surface-hover text-zinc-400 hover:text-red-400 text-xs font-semibold transition-colors"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

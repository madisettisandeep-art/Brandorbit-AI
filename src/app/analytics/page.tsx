"use client";

import React, { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Youtube,
  Instagram,
  Linkedin,
  Users,
  Eye,
  Clock,
  Zap,
  ArrowUpRight,
  Share2,
  CheckCircle2,
  Calendar,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AnalyticsPage() {
  const { recommendations, applyRecommendation } = useApp();
  const [timeFilter, setTimeFilter] = useState<"TODAY" | "THIS_WEEK" | "THIS_MONTH" | "THIS_QUARTER">("THIS_MONTH");

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      {/* Header & Time Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-emerald to-brand-cyan flex items-center justify-center shadow-glow">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Unified Marketing Analytics</h1>
              <p className="text-xs text-zinc-400">
                Cross-channel performance, YouTube 4K retention curves, and closed-loop AI strategic learning.
              </p>
            </div>
          </div>
        </div>

        {/* Time Filters */}
        <div className="flex items-center p-1 rounded-2xl bg-surface border border-surface-border">
          {(["TODAY", "THIS_WEEK", "THIS_MONTH", "THIS_QUARTER"] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeFilter(tf)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                timeFilter === tf
                  ? "bg-brand-cyan text-black font-bold shadow-glow-cyan"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {tf.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Cross-Platform Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Cross-Channel Views"
          value="542,800"
          change="+32.4% vs prev period"
          sub="Instagram, YouTube & LinkedIn"
          icon={Eye}
          color="cyan"
        />
        <MetricCard
          title="YouTube 4K Watch Time"
          value="1,842 hrs"
          change="+48.1% long-form tours"
          sub="Avg Duration: 6m 42s"
          icon={Youtube}
          color="coral"
        />
        <MetricCard
          title="High-Intent WhatsApp Leads"
          value="38 Leads"
          change="₹44 Cr Pipeline Value"
          sub="Cost / Lead: ₹657"
          icon={Users}
          color="emerald"
        />
        <MetricCard
          title="Avg Engagement Rate"
          value="6.42%"
          change="+1.8% benchmark"
          sub="3.2x Real Estate Avg"
          icon={TrendingUp}
          color="violet"
        />
      </div>

      {/* YouTube Retention Curve & Performance Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: YouTube Retention Curve & Top Performing Videos */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest">
                  YOUTUBE 4K AUDIENCE RETENTION
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  Viewer Retention Curve (30-Foot Cathedral Tour)
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                84% Retention at 30s
              </span>
            </div>

            {/* Retention Bar Chart Visualization */}
            <div className="h-44 flex items-end gap-2 pt-6 px-2 border-b border-surface-border">
              {[
                { time: "0:00", pct: 100, label: "Hook" },
                { time: "0:30", pct: 84, label: "Foyer" },
                { time: "1:30", pct: 78, label: "Ceiling" },
                { time: "3:00", pct: 72, label: "Marble" },
                { time: "5:00", pct: 68, label: "Pool" },
                { time: "7:00", pct: 64, label: "Solar" },
                { time: "9:00", pct: 61, label: "Penthouse" },
                { time: "11:00", pct: 58, label: "CTA" },
              ].map((point, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="text-[10px] font-mono text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {point.pct}%
                  </div>
                  <div
                    className="w-full bg-gradient-to-t from-red-600 to-brand-coral rounded-t-lg transition-all group-hover:brightness-125"
                    style={{ height: `${point.pct}%` }}
                  />
                  <span className="text-[9px] font-mono text-zinc-400 mt-1">{point.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Video Assets Table */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Top Converting Creative Assets
            </h3>
            <div className="space-y-2.5">
              {[
                {
                  title: "Inside India's Most Exclusive ₹15 Cr Villa (Full 4K Tour)",
                  platform: "YouTube Long",
                  views: "184,200",
                  ctr: "18.4%",
                  leads: 18,
                },
                {
                  title: "The 30-Foot Living Room Ceiling & Waterfall Pool Walkthrough",
                  platform: "Instagram Reel",
                  views: "142,500",
                  ctr: "9.2%",
                  leads: 11,
                },
                {
                  title: "Why Silicon Valley Executives Are Investing in Jubilee Hills",
                  platform: "LinkedIn Post",
                  views: "38,400",
                  ctr: "12.8%",
                  leads: 9,
                },
              ].map((v, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-surface/70 border border-surface-border flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-white truncate">{v.title}</p>
                    <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{v.platform}</p>
                  </div>
                  <div className="flex items-center gap-6 font-mono text-right flex-shrink-0">
                    <div>
                      <p className="text-white font-bold">{v.views}</p>
                      <p className="text-[10px] text-zinc-400">Views</p>
                    </div>
                    <div>
                      <p className="text-brand-cyan font-bold">{v.ctr}</p>
                      <p className="text-[10px] text-zinc-400">CTR</p>
                    </div>
                    <div>
                      <p className="text-emerald-400 font-bold">{v.leads} Leads</p>
                      <p className="text-[10px] text-zinc-400">Converted</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: "Turn Analytics into Action" Recommendation Engine */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-b from-surface-elevated to-surface border border-surface-border shadow-card space-y-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-brand-cyan" />
              <h3 className="text-base font-bold text-white">AI Closed-Loop Optimization</h3>
            </div>
            <p className="text-xs text-zinc-400">
              The AI Marketing Department turns raw analytics into actionable campaign iterations.
            </p>

            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-4 rounded-2xl bg-surface-subtle/80 border border-surface-border space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-full border border-brand-cyan/20">
                      {rec.category}
                    </span>
                    <span className="text-[10px] font-mono text-brand-coral font-bold">
                      {rec.impactPotential}
                    </span>
                  </div>

                  <p className="text-xs text-white font-medium leading-relaxed">
                    {rec.actionableRecommendation}
                  </p>

                  <button
                    onClick={() => applyRecommendation(rec.id)}
                    disabled={rec.isApplied}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                      rec.isApplied
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : "bg-gradient-to-r from-brand-violet to-brand-cyan text-white shadow-glow"
                    }`}
                  >
                    {rec.isApplied ? "✓ Applied to Strategy" : "Execute Strategy Change"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  change,
  sub,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  change: string;
  sub: string;
  icon: any;
  color: string;
}) {
  return (
    <div className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card flex flex-col justify-between space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-400">{title}</span>
        <div className="p-2 rounded-xl bg-surface border border-surface-border text-brand-cyan">
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div>
        <p className="text-2xl font-extrabold text-white font-mono">{value}</p>
        <p className="text-xs text-zinc-400 mt-0.5">{sub}</p>
      </div>
      <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 pt-2 border-t border-surface-border/50">
        <ArrowUpRight className="w-3.5 h-3.5" />
        <span>{change}</span>
      </div>
    </div>
  );
}

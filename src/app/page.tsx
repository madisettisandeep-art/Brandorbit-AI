"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  TrendingUp,
  Users,
  Video,
  Eye,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  Youtube,
  Instagram,
  Linkedin,
  MessageSquare,
  ShieldCheck,
  Zap,
  ChevronRight,
  Play,
  Share2,
  Layers,
  Repeat,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { formatNumber, getPlatformColor, getStatusBadge } from "@/lib/utils";

export default function Dashboard() {
  const {
    brandBrain,
    campaigns,
    calendarItems,
    videoProjects,
    leads,
    recommendations,
    agents,
    applyRecommendation,
  } = useApp();

  const currentCampaign = campaigns[0];

  const pendingApprovals = calendarItems.filter(
    (item) => item.status === "REVIEW" || item.status === "REVISION"
  );

  const upcomingPosts = calendarItems
    .filter((item) => item.status === "SCHEDULED" || item.status === "APPROVED")
    .slice(0, 4);

  const activeAgents = agents.filter((a) => a.status === "ACTIVE");

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Hero Welcome & Marketing Health */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-surface-elevated via-surface to-surface-subtle border border-surface-border shadow-card">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-violet/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-violet/10 border border-brand-violet/30 text-brand-purple text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Marketing Department Online</span>
            </div>
            <h1 className="text-2xl lg:text-4xl font-extrabold tracking-tight text-white">
              Good morning, <span className="bg-gradient-to-r from-brand-violet via-brand-cyan to-white bg-clip-text text-transparent">{DEMO_NAME(brandBrain.companyDescription)}</span>
            </h1>
            <p className="text-sm text-zinc-400 mt-2 max-w-2xl">
              BrandOrbit AI is actively orchestrating your multi-channel marketing: analyzing campaign signals, rendering video stories, and managing high-intent leads.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/campaigns"
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all transform hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              <span>New AI Campaign</span>
            </Link>
            <Link
              href="/video-studio"
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-surface-elevated border border-surface-border text-xs font-semibold text-zinc-200 hover:border-brand-coral/40 transition-all"
            >
              <Video className="w-4 h-4 text-brand-coral" />
              <span>Video Studio</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Top 5 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          title="Content Published"
          value="14 / 30"
          sub="On schedule"
          change="+4 this week"
          isPositive={true}
          icon={Calendar}
          color="violet"
        />
        <MetricCard
          title="Total Cross-Reach"
          value="542.8K"
          sub="Impressions"
          change="+28.4% vs last month"
          isPositive={true}
          icon={Eye}
          color="cyan"
        />
        <MetricCard
          title="Engagement Rate"
          value="6.42%"
          sub="High-intent avg"
          change="+1.8% benchmark"
          isPositive={true}
          icon={TrendingUp}
          color="coral"
        />
        <MetricCard
          title="Qualified HNI Leads"
          value={String(leads.length)}
          sub="₹44 Cr Pipeline"
          change="+12 from WhatsApp"
          isPositive={true}
          icon={Users}
          color="amber"
        />
        <MetricCard
          title="YouTube Watch Time"
          value="1,840 hrs"
          sub="Avg retention 68%"
          change="+34.2% 4K tours"
          isPositive={true}
          icon={Youtube}
          color="emerald"
        />
      </div>

      {/* Active 22-Agent Swarm Status */}
      <div className="p-5 rounded-2xl bg-surface-elevated/80 border border-surface-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Marketing Director & 22-Agent Swarm
            </h2>
          </div>
          <span className="text-xs text-zinc-400 font-mono">
            {activeAgents.length} Agents Active Now
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {agents.slice(0, 5).map((agent) => (
            <div
              key={agent.id}
              className="p-3 rounded-xl bg-surface/70 border border-surface-border hover:border-brand-violet/40 transition-all text-left"
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-base">{agent.avatar}</span>
                <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                  {agent.confidenceScore}% Acc
                </span>
              </div>
              <p className="text-xs font-bold text-white truncate">{agent.name}</p>
              <p className="text-[10px] text-zinc-400 mt-1 line-clamp-2">
                {agent.lastAction}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Upcoming Content & AI Closed-Loop Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Content Performance & Upcoming Queue */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Campaign Card */}
          {currentCampaign && (
            <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-cyan">
                    ACTIVE CAMPAIGN
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">
                    {currentCampaign.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    🎯 Goal: {currentCampaign.goal} • 📍 {currentCampaign.location}
                  </p>
                </div>
                <Link
                  href="/campaigns"
                  className="text-xs text-brand-purple hover:text-brand-violet font-semibold flex items-center gap-1"
                >
                  View Strategy <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Progress bar */}
              <div className="mt-4 space-y-1.5">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>30-Day Campaign Progress</span>
                  <span className="font-mono text-zinc-200">14 / 30 Posts</span>
                </div>
                <div className="w-full h-2 bg-surface-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-violet to-brand-cyan rounded-full"
                    style={{ width: "46.6%" }}
                  />
                </div>
              </div>

              {/* Campaign Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 pt-4 border-t border-surface-border">
                {currentCampaign.strategy.contentPillars.map((pillar, idx) => (
                  <div key={idx} className="p-2 rounded-xl bg-surface/50 text-left">
                    <p className="text-[10px] font-mono text-brand-cyan">{pillar.percentage}%</p>
                    <p className="text-xs font-semibold text-zinc-200 truncate">{pillar.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Content Schedule */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white">Upcoming Content Pipeline</h3>
                <p className="text-xs text-zinc-400">Approved and scheduled across networks</p>
              </div>
              <Link
                href="/calendar"
                className="text-xs text-brand-cyan hover:underline flex items-center gap-1"
              >
                Full Calendar <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {upcomingPosts.map((post) => {
                const colors = getPlatformColor(post.platform);
                const badge = getStatusBadge(post.status);
                return (
                  <div
                    key={post.id}
                    className="p-3.5 rounded-2xl bg-surface/70 border border-surface-border hover:border-brand-violet/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${colors.bg} ${colors.text} border ${colors.border}`}
                      >
                        {post.platform[0]}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white truncate">
                            {post.topic}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full ${badge.bg}`}>
                            {badge.label}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 truncate mt-0.5">
                          "{post.hook}"
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0 text-xs text-zinc-400">
                      <span className="font-mono">{post.date} • {post.scheduledTime}</span>
                      <Link
                        href="/calendar"
                        className="p-1.5 rounded-lg bg-surface-elevated hover:text-white transition-colors"
                        title="View post details"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 1 Col: AI Recommendations & Pending Approvals */}
        <div className="space-y-6">
          {/* Pending Approval Inbox Widget */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <h3 className="text-base font-bold text-white">Pending Approvals</h3>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 font-mono font-bold">
                {pendingApprovals.length}
              </span>
            </div>

            {pendingApprovals.length > 0 ? (
              <div className="space-y-3">
                {pendingApprovals.slice(0, 2).map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-surface/70 border border-amber-500/20 text-left space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{item.platform} • {item.contentType}</span>
                      <span className="font-mono text-zinc-400">{item.date}</span>
                    </div>
                    <p className="text-xs text-zinc-300 font-medium line-clamp-2">
                      {item.topic}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <Link
                        href="/approvals"
                        className="w-full py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-300 text-xs font-semibold text-center transition-colors block"
                      >
                        Review & Approve (V{item.version})
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-400 text-center py-6">
                All scheduled content is approved! ✨
              </p>
            )}
          </div>

          {/* AI Optimization Loop ("Turn Analytics into Action") */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-surface-elevated to-surface border border-surface-border shadow-card">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-brand-cyan" />
              <h3 className="text-base font-bold text-white">Turn Analytics Into Action</h3>
            </div>
            <p className="text-xs text-zinc-400 mb-4">
              AI closed-loop learning recommendations based on live audience retention and conversions.
            </p>

            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3.5 rounded-2xl bg-surface-subtle/80 border border-surface-border hover:border-brand-cyan/40 transition-all text-left space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-full border border-brand-cyan/20">
                      {rec.category}
                    </span>
                    <span className="text-[10px] font-mono text-brand-coral font-bold">
                      {rec.impactPotential} IMPACT
                    </span>
                  </div>
                  <p className="text-xs font-medium text-white">
                    {rec.actionableRecommendation}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => applyRecommendation(rec.id)}
                      disabled={rec.isApplied}
                      className={`text-xs font-semibold px-3 py-1 rounded-xl transition-all ${
                        rec.isApplied
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default"
                          : "bg-brand-violet/20 hover:bg-brand-violet/30 text-brand-purple border border-brand-violet/30"
                      }`}
                    >
                      {rec.isApplied ? "✓ Applied" : "Apply Recommendation"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DEMO_NAME(desc: string) {
  if (desc.includes("Vivid Homes")) return "Vivid Homes";
  return "Marketing Team";
}

function MetricCard({
  title,
  value,
  sub,
  change,
  isPositive,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  sub: string;
  change: string;
  isPositive: boolean;
  icon: any;
  color: "violet" | "cyan" | "coral" | "amber" | "emerald";
}) {
  const colorMap = {
    violet: "from-brand-violet/20 text-brand-violet border-brand-violet/30",
    cyan: "from-brand-cyan/20 text-brand-cyan border-brand-cyan/30",
    coral: "from-brand-coral/20 text-brand-coral border-brand-coral/30",
    amber: "from-brand-amber/20 text-brand-amber border-brand-amber/30",
    emerald: "from-brand-emerald/20 text-brand-emerald border-brand-emerald/30",
  };

  return (
    <div className="p-4 rounded-2xl bg-surface-elevated/90 border border-surface-border shadow-card hover:border-brand-violet/40 transition-all flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-400">{title}</span>
        <div className={`w-7 h-7 rounded-lg bg-gradient-to-b ${colorMap[color]} flex items-center justify-center`}>
          <Icon className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="mt-3">
        <p className="text-xl font-extrabold text-white font-mono tracking-tight">{value}</p>
        <p className="text-[11px] text-zinc-400">{sub}</p>
      </div>

      <div className="mt-2 pt-2 border-t border-surface-border/50 flex items-center gap-1 text-[10px] font-medium text-emerald-400">
        <ArrowUpRight className="w-3 h-3" />
        <span>{change}</span>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Building,
  Activity,
  Server,
  Terminal,
  AlertTriangle,
  Users,
  CreditCard,
  Sliders,
  Sparkles,
  Lock,
  Eye,
  RefreshCw,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function SuperAdminPage() {
  const { creditWallet } = useApp();

  const [activeTab, setActiveTab] = useState<"tenants" | "health" | "prompts" | "audit">("tenants");

  const tenantsList = [
    {
      id: "org_orbitmedia",
      name: "OrbitMedia Agency",
      plan: "Agency Pro Tier",
      clientsCount: 3,
      aiUsageMonth: "142,500 Tokens",
      videoRendersMonth: "42 Mins",
      status: "HEALTHY",
      monthlyRevenue: "$399 / mo",
    },
    {
      id: "org_vivid_direct",
      name: "Vivid Real Estate Group",
      plan: "Direct Growth",
      clientsCount: 1,
      aiUsageMonth: "88,200 Tokens",
      videoRendersMonth: "25 Mins",
      status: "HEALTHY",
      monthlyRevenue: "$199 / mo",
    },
    {
      id: "org_zenith_wl",
      name: "Zenith Marketing Partners",
      plan: "White-Label Enterprise",
      clientsCount: 18,
      aiUsageMonth: "650,000 Tokens",
      videoRendersMonth: "180 Mins",
      status: "HEALTHY",
      monthlyRevenue: "$799 / mo",
    },
  ];

  const promptTemplates = [
    {
      id: "prompt_strategy_v1",
      name: "marketing_strategy_v1",
      model: "gpt-4o / claude-3-5-sonnet",
      version: "1.4.2",
      tokensAvg: "2,400",
      description: "Generates 30-day marketing strategy, content pillars, and funnel logic.",
    },
    {
      id: "prompt_reel_v1",
      name: "reel_script_v1",
      model: "gpt-4o",
      version: "1.2.0",
      tokensAvg: "950",
      description: "Crafts 3-second hook, visual shot list, voiceover script, and on-screen text.",
    },
    {
      id: "prompt_youtube_v1",
      name: "youtube_production_v1",
      model: "gpt-4o",
      version: "2.0.1",
      tokensAvg: "4,200",
      description: "3-act long-form script, chapters, search gap analysis, and thumbnail concepts.",
    },
  ];

  const auditLogs = [
    {
      id: "aud_01",
      action: "TENANT_CREDIT_ALLOCATION",
      actor: "SuperAdmin (sandeep@brandorbit.ai)",
      target: "org_orbitmedia",
      details: "Allocated 100,000 monthly AI Credits",
      time: "2026-08-19 10:15 UTC",
    },
    {
      id: "aud_02",
      action: "OAUTH_TOKEN_REFRESH",
      actor: "System Queue Worker #04",
      target: "acc_ig_vivid",
      details: "Successfully renewed Instagram Graph API token",
      time: "2026-08-19 09:30 UTC",
    },
    {
      id: "aud_03",
      action: "VIDEO_RENDER_COMPLETE",
      actor: "Remotion Async Render Node",
      target: "vid_jubilee_tour_short",
      details: "Exported 1080x1920 MP4 (38s duration)",
      time: "2026-08-18 12:05 UTC",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-coral flex items-center justify-center shadow-glow">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Platform Super Admin Centre</h1>
              <p className="text-xs text-zinc-400">
                Multi-tenant infrastructure health, prompt template versioning, background job queues, and security audit logs.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold">
          <Lock className="w-3.5 h-3.5" />
          <span>Root Super Admin Access</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-surface-border">
        {[
          { id: "tenants", label: "Tenant Organizations", icon: Building },
          { id: "health", label: "System Health & Queues", icon: Activity },
          { id: "prompts", label: "Prompt Template Manager", icon: Terminal },
          { id: "audit", label: "Security Audit Logs", icon: ShieldCheck },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-brand-violet text-white shadow-glow"
                  : "text-zinc-400 hover:text-white hover:bg-surface-elevated"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Tenants List */}
      {activeTab === "tenants" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {tenantsList.map((tenant) => (
              <div
                key={tenant.id}
                className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {tenant.status}
                  </span>
                  <span className="text-xs font-mono font-bold text-white">
                    {tenant.monthlyRevenue}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white">{tenant.name}</h3>
                  <p className="text-xs text-brand-purple font-semibold">{tenant.plan}</p>
                </div>

                <div className="space-y-1.5 p-3 rounded-2xl bg-surface text-xs font-mono text-zinc-300">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Client Workspaces:</span>
                    <span>{tenant.clientsCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">AI Tokens (MTD):</span>
                    <span>{tenant.aiUsageMonth}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Video Renders:</span>
                    <span>{tenant.videoRendersMonth}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button className="flex-1 py-2 rounded-xl bg-surface hover:bg-surface-hover border border-surface-border text-xs text-zinc-300 font-semibold transition-colors">
                    Impersonate Session
                  </button>
                  <button className="px-3 py-2 rounded-xl bg-surface hover:bg-red-500/20 text-xs text-zinc-400 hover:text-red-400 border border-surface-border transition-colors">
                    Suspend
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: System Health */}
      {activeTab === "health" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-2">
            <span className="text-xs text-zinc-400 font-semibold">PostgreSQL + pgvector Node</span>
            <p className="text-2xl font-extrabold text-emerald-400 font-mono">HEALTHY</p>
            <span className="text-[11px] text-zinc-400 font-mono">1.2ms avg query latency</span>
          </div>
          <div className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-2">
            <span className="text-xs text-zinc-400 font-semibold">Redis / BullMQ Dispatcher</span>
            <p className="text-2xl font-extrabold text-emerald-400 font-mono">ACTIVE</p>
            <span className="text-[11px] text-zinc-400 font-mono">0 failed jobs in 24h</span>
          </div>
          <div className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-2">
            <span className="text-xs text-zinc-400 font-semibold">Video Render Workers</span>
            <p className="text-2xl font-extrabold text-brand-cyan font-mono">4 / 4 ONLINE</p>
            <span className="text-[11px] text-zinc-400 font-mono">Remotion FFmpeg pipeline</span>
          </div>
          <div className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-2">
            <span className="text-xs text-zinc-400 font-semibold">Platform API Uptime</span>
            <p className="text-2xl font-extrabold text-white font-mono">99.98%</p>
            <span className="text-[11px] text-emerald-400 font-medium">Zero downtime deployments</span>
          </div>
        </div>
      )}

      {/* Tab 3: Prompt Template Manager */}
      {activeTab === "prompts" && (
        <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Versioned Prompt Templates
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Update core multi-agent prompt directives without requiring application redeployments.
              </p>
            </div>
            <button className="px-4 py-1.5 rounded-xl bg-brand-violet text-white text-xs font-bold shadow-glow">
              + New Prompt Template
            </button>
          </div>

          <div className="space-y-3">
            {promptTemplates.map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-2xl bg-surface/70 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-mono font-bold text-brand-cyan">{p.name}</p>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-brand-violet/20 text-brand-purple border border-brand-violet/30">
                      v{p.version}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">{p.description}</p>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1">Model: {p.model} • Avg: {p.tokensAvg} tokens</p>
                </div>
                <button className="px-3.5 py-1.5 rounded-xl bg-surface hover:bg-surface-hover border border-surface-border text-xs text-zinc-300 font-semibold">
                  Edit Template
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Audit Logs */}
      {activeTab === "audit" && (
        <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Immutable Security Audit Ledger
          </h3>
          <div className="space-y-2">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl bg-surface/70 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"
              >
                <div>
                  <span className="text-brand-purple font-bold mr-2">[{log.action}]</span>
                  <span className="text-zinc-300">{log.details}</span>
                  <span className="text-zinc-500 text-[10px] block mt-0.5">Actor: {log.actor}</span>
                </div>
                <span className="text-[10px] text-zinc-400 flex-shrink-0">{log.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

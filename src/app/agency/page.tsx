"use client";

import React, { useState } from "react";
import {
  Building2,
  Users,
  Sparkles,
  Video,
  CreditCard,
  Plus,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  FolderOpen,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AgencyHubPage() {
  const {
    workspaces,
    currentWorkspaceId,
    switchWorkspace,
    creditWallet,
    calendarItems,
    leads,
  } = useApp();

  const [showNewClientModal, setShowNewClientModal] = useState(false);

  const agencyClients = [
    {
      id: "ws_vivid_homes",
      name: "Vivid Real Estate Group",
      brand: "VIVID HOMES",
      industry: "Luxury Real Estate",
      location: "Hyderabad, India",
      activeCampaigns: 2,
      postsPublished: 14,
      leads: 38,
      pipelineValue: "₹44.5 Cr",
      creditsUsed: 14600,
      videoMinutesUsed: 15,
      healthScore: 96,
      status: "ACTIVE",
    },
    {
      id: "ws_zenith_tech",
      name: "Zenith Systems Inc.",
      brand: "Zenith Cloud AI",
      industry: "Enterprise AI & Cloud",
      location: "San Francisco, USA",
      activeCampaigns: 1,
      postsPublished: 28,
      leads: 52,
      pipelineValue: "$2.4M",
      creditsUsed: 32400,
      videoMinutesUsed: 22,
      healthScore: 92,
      status: "ACTIVE",
    },
    {
      id: "ws_aura_couture",
      name: "Aura Fashion Studio",
      brand: "Aura Luxury Couture",
      industry: "Haute Couture & Fashion",
      location: "Mumbai, India",
      activeCampaigns: 1,
      postsPublished: 19,
      leads: 41,
      pipelineValue: "₹8.2 Cr",
      creditsUsed: 18200,
      videoMinutesUsed: 28,
      healthScore: 94,
      status: "ACTIVE",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Agency Multi-Tenant Control Hub</h1>
              <p className="text-xs text-zinc-400">
                Manage all client workspaces, switch contexts instantly without re-login, and allocate AI usage limits.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowNewClientModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>+ Onboard New Client</span>
        </button>
      </div>

      {/* Aggregate Agency Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-2">
          <span className="text-xs text-zinc-400 font-semibold">Total Active Clients</span>
          <p className="text-2xl font-extrabold text-white font-mono">{agencyClients.length} / 25</p>
          <span className="text-[11px] text-emerald-400 font-medium">Agency Pro Tier Entitlement</span>
        </div>

        <div className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-2">
          <span className="text-xs text-zinc-400 font-semibold">Total Agency AI Pool</span>
          <p className="text-2xl font-extrabold text-brand-cyan font-mono">{creditWallet.aiCredits.toLocaleString()}</p>
          <span className="text-[11px] text-zinc-400 font-mono">Shared across all client brands</span>
        </div>

        <div className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-2">
          <span className="text-xs text-zinc-400 font-semibold">Total Render Minutes Left</span>
          <p className="text-2xl font-extrabold text-brand-coral font-mono">{creditWallet.videoMinutes} mins</p>
          <span className="text-[11px] text-zinc-400 font-mono">1080p & 4K async nodes</span>
        </div>

        <div className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-2">
          <span className="text-xs text-zinc-400 font-semibold">Aggregate Monthly Revenue</span>
          <p className="text-2xl font-extrabold text-emerald-400 font-mono">₹14.2 Lakhs</p>
          <span className="text-[11px] text-emerald-400 font-medium">+18.5% recurring growth</span>
        </div>
      </div>

      {/* Client Workspaces Directory & 1-Click Switcher */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider">
          Client Workspaces ({agencyClients.length})
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {agencyClients.map((client) => {
            const isCurrentActive = client.id === currentWorkspaceId;

            return (
              <div
                key={client.id}
                className={`p-6 rounded-3xl border transition-all space-y-4 flex flex-col justify-between ${
                  isCurrentActive
                    ? "bg-brand-violet/10 border-brand-violet shadow-glow"
                    : "bg-surface-elevated/90 border-surface-border hover:border-zinc-600"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {client.status}
                    </span>
                    <span className="text-xs font-mono font-bold text-brand-cyan">
                      Score: {client.healthScore}/100
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white">{client.name}</h3>
                  <p className="text-xs text-brand-purple font-semibold">{client.brand}</p>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    🏢 {client.industry} • 📍 {client.location}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-surface-border text-xs">
                    <div className="p-2.5 rounded-xl bg-surface/80">
                      <p className="text-[10px] text-zinc-400">Leads Generated</p>
                      <p className="font-bold text-white font-mono mt-0.5">{client.leads}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-surface/80">
                      <p className="text-[10px] text-zinc-400">Pipeline Deal Value</p>
                      <p className="font-bold text-emerald-400 font-mono mt-0.5">{client.pipelineValue}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => switchWorkspace(client.id)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                      isCurrentActive
                        ? "bg-brand-violet text-white shadow-glow"
                        : "bg-surface hover:bg-surface-hover text-zinc-300 border border-surface-border"
                    }`}
                  >
                    {isCurrentActive ? "✓ Active Workspace" : "Switch to this Client →"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

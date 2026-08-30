"use client";

import React, { useState } from "react";
import {
  Settings,
  Users,
  ShieldCheck,
  Key,
  Globe,
  Bell,
  CheckCircle2,
  Lock,
  Mail,
  UserPlus,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function SettingsPage() {
  const { organization, brandBrain, updateBrandBrain } = useApp();

  const [activeTab, setActiveTab] = useState<"general" | "team" | "security" | "notifications">("general");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const teamMembers = [
    {
      id: "u1",
      name: "Sandeep Kumar",
      email: "sandeep@brandorbit.ai",
      role: "Agency Owner",
      status: "Active",
    },
    {
      id: "u2",
      name: "Vikramaditya (Client)",
      email: "vikram@vividhomes.in",
      role: "Client Owner / Reviewer",
      status: "Active",
    },
    {
      id: "u3",
      name: "Priya Sharma",
      email: "priya@orbitmedia.agency",
      role: "Marketing Manager",
      status: "Active",
    },
    {
      id: "u4",
      name: "Rahul Verma",
      email: "rahul@orbitmedia.agency",
      role: "Video Production Lead",
      status: "Active",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Brand & Workspace Settings</h1>
              <p className="text-xs text-zinc-400">
                Configure team RBAC permissions, notification webhooks, API keys, and workspace profile.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setSavedSuccess(true);
            setTimeout(() => setSavedSuccess(false), 3000);
          }}
          className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all"
        >
          {savedSuccess ? "✓ Settings Saved" : "Save Changes"}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-surface-border">
        {[
          { id: "general", label: "General & Brand Info", icon: Globe },
          { id: "team", label: "Team Members & RBAC", icon: Users },
          { id: "security", label: "Security & API Keys", icon: Key },
          { id: "notifications", label: "Notification Channels", icon: Bell },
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

      {/* Tab: General */}
      {activeTab === "general" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Brand Information</h3>
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Brand / Company Name</label>
              <input
                type="text"
                defaultValue="VIVID HOMES"
                className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-white font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Official Website</label>
              <input
                type="text"
                defaultValue="https://vividhomes.in"
                className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Primary Location</label>
              <input
                type="text"
                defaultValue="Jubilee Hills & Financial District, Hyderabad"
                className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-white"
              />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Contact & WhatsApp Concierge</h3>
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Primary WhatsApp Phone</label>
              <input
                type="text"
                defaultValue="+91 98490 12345"
                className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-white font-mono"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Marketing Contact Email</label>
              <input
                type="text"
                defaultValue="marketing@vividhomes.in"
                className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab: Team & RBAC */}
      {activeTab === "team" && (
        <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Team Members & Role-Based Access Control (RBAC)
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Grant granular permissions: Super Admin, Agency Owner, Marketing Manager, Video Editor, Reviewer.
              </p>
            </div>
            <button
              onClick={() => alert("Invite link copied to clipboard!")}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow flex items-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ Invite Team Member</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="p-4 rounded-2xl bg-surface/70 border border-surface-border flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-white">{member.name}</p>
                  <p className="text-[11px] text-zinc-400 font-mono mt-0.5">{member.email}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="px-2.5 py-1 rounded-full bg-brand-violet/15 text-brand-purple border border-brand-violet/30 font-semibold font-mono text-[11px]">
                    {member.role}
                  </span>
                  <span className="text-emerald-400 font-mono">● {member.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Security & API Keys */}
      {activeTab === "security" && (
        <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            API Keys & External Webhooks
          </h3>
          <div className="p-4 rounded-2xl bg-surface border border-surface-border flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-white">Live API Key (Public Client Token)</p>
              <p className="text-[11px] font-mono text-zinc-400 mt-1">pk_live_orbit_99120488a7c2e...</p>
            </div>
            <button
              onClick={() => alert("API Token copied!")}
              className="px-3.5 py-1.5 rounded-xl bg-surface-elevated border border-surface-border text-xs text-brand-cyan font-bold"
            >
              Copy Key
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

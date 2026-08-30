"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Link2,
  Lock,
  Globe,
  Clock,
  ExternalLink,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SocialPlatform } from "@/types";
import { getPlatformColor, getStatusBadge } from "@/lib/utils";

export default function PublishingPage() {
  const { socialAccounts, connectSocialAccount, calendarItems, publishPostNow } = useApp();

  const [connectingPlatform, setConnectingPlatform] = useState<string | null>(null);

  const scheduledJobs = calendarItems.filter(
    (item) => item.status === "SCHEDULED" || item.status === "APPROVED" || item.status === "PUBLISHED"
  );

  const handleConnect = (platform: SocialPlatform) => {
    setConnectingPlatform(platform);
    setTimeout(() => {
      connectSocialAccount(platform);
      setConnectingPlatform(null);
    }, 1200);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-cyan to-brand-violet flex items-center justify-center shadow-glow-cyan">
              <Send className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Official Social Publishing Engine</h1>
              <p className="text-xs text-zinc-400">
                Direct OAuth API adapters with AES-256 encrypted tokens, idempotency guards, and automatic rate-limit rescheduling.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-surface border border-surface-border text-xs font-mono">
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-zinc-300">Encrypted OAuth Vault</span>
        </div>
      </div>

      {/* Official Channel Connections Grid */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider">
          Connected Platform Adapters ({socialAccounts.filter((a) => a.isConnected).length} / {socialAccounts.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {socialAccounts.map((acc) => {
            const colors = getPlatformColor(acc.platform);
            const isConnecting = connectingPlatform === acc.platform;

            return (
              <div
                key={acc.id}
                className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border hover:border-brand-violet/40 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}
                    >
                      {acc.platform}
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        acc.isConnected ? "bg-emerald-400 shadow-[0_0_10px_#10B981]" : "bg-zinc-600"
                      }`}
                    />
                  </div>

                  <p className="text-xs font-bold text-white truncate">{acc.accountName}</p>
                  <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                    {acc.isConnected ? `Synced: ${new Date(acc.lastSyncedAt).toLocaleDateString()}` : "Not Connected"}
                  </p>
                </div>

                <button
                  onClick={() => handleConnect(acc.platform)}
                  disabled={isConnecting}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                    acc.isConnected
                      ? "bg-surface border border-surface-border text-emerald-400 hover:border-emerald-500/40"
                      : "bg-gradient-to-r from-brand-violet to-brand-cyan text-white shadow-glow"
                  }`}
                >
                  {isConnecting ? "Connecting OAuth..." : acc.isConnected ? "✓ Adapter Connected" : "+ Connect Account"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Real-Time Publishing Queue */}
      <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Live Asynchronous Publishing Queue
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Automated idempotency keys prevent duplicate video and post dispatches.
            </p>
          </div>
          <span className="text-xs font-mono text-brand-cyan">
            {scheduledJobs.length} Jobs in Queue
          </span>
        </div>

        <div className="space-y-3">
          {scheduledJobs.map((job) => {
            const colors = getPlatformColor(job.platform);
            const badge = getStatusBadge(job.status);
            const isPublished = job.status === "PUBLISHED";

            return (
              <div
                key={job.id}
                className="p-4 rounded-2xl bg-surface/70 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${colors.bg} ${colors.text} border ${colors.border}`}
                  >
                    {job.platform[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{job.topic}</p>
                    <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                      Target: {job.date} • {job.scheduledTime} • Idempotency: {job.id.slice(0, 10)}...
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full ${badge.bg}`}>
                    {badge.label}
                  </span>

                  {!isPublished ? (
                    <button
                      onClick={() => publishPostNow(job.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all flex items-center gap-1"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Publish Now</span>
                    </button>
                  ) : (
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Live on {job.platform}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

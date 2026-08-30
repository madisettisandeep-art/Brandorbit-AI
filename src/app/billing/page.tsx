"use client";

import React, { useState } from "react";
import {
  CreditCard,
  Sparkles,
  Video,
  Layers,
  CheckCircle2,
  ArrowUpRight,
  History,
  ShieldCheck,
  Plus,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { DEMO_SUBSCRIPTION_PLANS } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";

export default function BillingPage() {
  const { creditWallet, creditLedger, deductCredits } = useApp();

  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [selectedPlanTier, setSelectedPlanTier] = useState("AGENCY_PRO");

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      {/* Header & Currency Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Usage Wallets & Subscriptions</h1>
              <p className="text-xs text-zinc-400">
                Immutable double-entry credit ledger, multi-currency billing (Razorpay / Stripe), and feature entitlements.
              </p>
            </div>
          </div>
        </div>

        {/* Currency Switcher */}
        <div className="flex items-center p-1 rounded-2xl bg-surface border border-surface-border">
          {(["INR", "USD"] as const).map((curr) => (
            <button
              key={curr}
              onClick={() => setCurrency(curr)}
              className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                currency === curr
                  ? "bg-brand-violet text-white shadow-glow"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {curr === "INR" ? "₹ INR (India)" : "$ USD (Global)"}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Active Credit Wallets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* AI Credits Wallet */}
        <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-cyan" />
              <span>AI Token Wallet</span>
            </span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              Active
            </span>
          </div>

          <div>
            <p className="text-3xl font-extrabold text-white font-mono">{creditWallet.aiCredits.toLocaleString()}</p>
            <p className="text-xs text-zinc-400 mt-1">For Strategy, Copy, Scripts & Brand Brain search</p>
          </div>

          <div className="w-full h-2 bg-surface-border rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-violet to-brand-cyan rounded-full"
              style={{ width: `${Math.min((creditWallet.aiCredits / 100000) * 100, 100)}%` }}
            />
          </div>

          <button
            onClick={() => alert("Redirecting to Razorpay / Stripe top-up gateway...")}
            className="w-full py-2.5 rounded-xl bg-surface hover:bg-surface-hover border border-surface-border text-xs text-brand-cyan font-bold transition-colors"
          >
            + Top Up AI Credits
          </button>
        </div>

        {/* Video Rendering Minutes Wallet */}
        <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
              <Video className="w-4 h-4 text-brand-coral" />
              <span>Video Minutes Wallet</span>
            </span>
            <span className="text-[10px] font-mono text-brand-coral bg-brand-coral/10 px-2 py-0.5 rounded-full">
              4K / 1080p
            </span>
          </div>

          <div>
            <p className="text-3xl font-extrabold text-white font-mono">{creditWallet.videoMinutes} mins</p>
            <p className="text-xs text-zinc-400 mt-1">Remotion & Canvas rendering engine minutes</p>
          </div>

          <div className="w-full h-2 bg-surface-border rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-coral to-brand-violet rounded-full"
              style={{ width: `${Math.min((creditWallet.videoMinutes / 200) * 100, 100)}%` }}
            />
          </div>

          <button
            onClick={() => alert("Redirecting to video render minutes pack...")}
            className="w-full py-2.5 rounded-xl bg-surface hover:bg-surface-hover border border-surface-border text-xs text-brand-coral font-bold transition-colors"
          >
            + Add 60 Video Mins
          </button>
        </div>

        {/* Creative & Carousel Credits */}
        <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-brand-purple" />
              <span>Creative Asset Wallet</span>
            </span>
            <span className="text-[10px] font-mono text-brand-purple bg-brand-violet/10 px-2 py-0.5 rounded-full">
              Graphics
            </span>
          </div>

          <div>
            <p className="text-3xl font-extrabold text-white font-mono">{creditWallet.creativeCredits.toLocaleString()}</p>
            <p className="text-xs text-zinc-400 mt-1">Carousels, Thumbnails & Image generation</p>
          </div>

          <div className="w-full h-2 bg-surface-border rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-violet to-brand-cyan rounded-full"
              style={{ width: "75%" }}
            />
          </div>

          <button
            onClick={() => alert("Redirecting to creative pack...")}
            className="w-full py-2.5 rounded-xl bg-surface hover:bg-surface-hover border border-surface-border text-xs text-brand-purple font-bold transition-colors"
          >
            + Top Up Creatives
          </button>
        </div>
      </div>

      {/* Subscription Plans Grid */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider">
          Enterprise & Subscription Plans
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {DEMO_SUBSCRIPTION_PLANS.map((plan) => {
            const isCurrent = plan.tier === selectedPlanTier;
            const price = currency === "INR" ? `₹${plan.monthlyPriceINR.toLocaleString()}` : `$${plan.monthlyPriceUSD}`;

            return (
              <div
                key={plan.id}
                className={`p-6 rounded-3xl border transition-all space-y-6 flex flex-col justify-between ${
                  isCurrent
                    ? "bg-gradient-to-b from-brand-violet/20 via-surface-elevated to-surface border-brand-violet shadow-glow"
                    : "bg-surface-elevated/80 border-surface-border hover:border-zinc-600"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                    {isCurrent && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-brand-violet text-white shadow-glow">
                        Current Active Plan
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <span className="text-3xl font-extrabold text-white font-mono">{price}</span>
                    <span className="text-xs text-zinc-400 font-mono"> / month</span>
                  </div>

                  <div className="space-y-2 mt-6 pt-6 border-t border-surface-border text-xs">
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedPlanTier(plan.tier)}
                  className={`w-full py-3 rounded-2xl text-xs font-bold transition-all ${
                    isCurrent
                      ? "bg-brand-violet text-white shadow-glow cursor-default"
                      : "bg-surface hover:bg-surface-hover text-white border border-surface-border"
                  }`}
                >
                  {isCurrent ? "✓ Active Plan" : "Upgrade to this Tier"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Immutable Double-Entry Ledger History */}
      <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <History className="w-4 h-4 text-brand-cyan" />
            <span>Immutable Double-Entry Credit Ledger</span>
          </h3>
          <span className="text-xs text-zinc-400 font-mono">Audit Verified</span>
        </div>

        <div className="space-y-2.5">
          {creditLedger.map((entry) => (
            <div
              key={entry.id}
              className="p-3.5 rounded-2xl bg-surface/70 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div>
                <span className="font-mono font-bold text-brand-purple mr-2">
                  [{entry.walletType}]
                </span>
                <span className="text-zinc-200 font-medium">{entry.reason}</span>
                <span className="text-[10px] text-zinc-500 font-mono block mt-0.5">
                  Ref: {entry.referenceId || "Direct Subscription Allocation"}
                </span>
              </div>

              <div className="flex items-center gap-6 font-mono text-right flex-shrink-0">
                <span
                  className={`font-bold ${
                    entry.amount > 0 ? "text-emerald-400" : "text-brand-coral"
                  }`}
                >
                  {entry.amount > 0 ? `+${entry.amount.toLocaleString()}` : entry.amount.toLocaleString()}
                </span>
                <span className="text-zinc-400 text-[11px]">
                  Bal: {entry.balanceAfter.toLocaleString()}
                </span>
                <span className="text-[10px] text-zinc-500">
                  {new Date(entry.timestamp).toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

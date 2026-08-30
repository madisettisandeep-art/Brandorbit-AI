"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Target,
  MapPin,
  Gift,
  MousePointerClick,
  Clock,
  Share2,
  Languages,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  Layers,
  Calendar,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  CampaignGoal,
  SocialPlatform,
  ContentLanguage,
  CampaignWizardState,
  Campaign,
} from "@/types";

export default function CampaignsPage() {
  const router = useRouter();
  const { campaigns, createCampaign, brandBrain } = useApp();

  const [wizardOpen, setWizardOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [createdCampaign, setCreatedCampaign] = useState<Campaign | null>(null);

  const [formData, setFormData] = useState<CampaignWizardState>({
    name: "Jubilee Enclave: Autumn VIP Showcase",
    goal: "Lead Generation",
    targetAudience: "HNIs, CXOs, NRI Investors seeking luxury villas in Hyderabad",
    location: "Hyderabad, Jubilee Hills, Gachibowli, USA & Dubai NRIs",
    offer: "Exclusive Private Helicopter Site Inspection + Bespoke Italian Kitchen",
    cta: "Schedule VIP Site Tour on WhatsApp (+91 98490 12345)",
    durationDays: 30,
    platforms: ["Instagram", "YouTube", "LinkedIn", "Facebook", "X"],
    languages: ["English", "Telugu"],
  });

  const goalsList: CampaignGoal[] = [
    "Lead Generation",
    "Brand Awareness",
    "Product Launch",
    "Service Promotion",
    "YouTube Growth",
    "Subscriber Growth",
    "Website Traffic",
    "WhatsApp Enquiries",
    "Appointment Bookings",
    "Event Promotion",
    "Property Promotion",
    "Personal Brand Growth",
  ];

  const platformsList: SocialPlatform[] = [
    "Instagram",
    "Facebook",
    "YouTube",
    "LinkedIn",
    "TikTok",
    "X",
  ];

  const languagesList: ContentLanguage[] = ["English", "Telugu", "Hindi"];

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const camp = await createCampaign(formData);
      setCreatedCampaign(camp);
      setCurrentStep(10);
    } catch (err) {
      console.error("Failed to create campaign:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">AI Marketing Campaigns</h1>
              <p className="text-xs text-zinc-400">
                10-Step AI Marketing Strategist. Formulate 30 & 90-day multi-channel campaigns powered by Brand Brain.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setWizardOpen(true);
            setCurrentStep(1);
            setCreatedCampaign(null);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>Launch Campaign Wizard</span>
        </button>
      </div>

      {/* Campaign Wizard Modal / Drawer */}
      {wizardOpen && (
        <div className="p-6 lg:p-8 rounded-3xl bg-gradient-to-b from-surface-elevated to-surface border border-brand-violet/40 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-surface-border pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-cyan">
                STEP {currentStep} OF 10
              </span>
              <h2 className="text-lg font-bold text-white mt-0.5">
                {currentStep === 1 && "Step 1: Campaign Identity & Name"}
                {currentStep === 2 && "Step 2: Primary Marketing Goal"}
                {currentStep === 3 && "Step 3: Target Audience & ICP"}
                {currentStep === 4 && "Step 4: Geographic Target & Markets"}
                {currentStep === 5 && "Step 5: Irresistible Value Offer"}
                {currentStep === 6 && "Step 6: High-Converting Call to Action"}
                {currentStep === 7 && "Step 7: Campaign Duration"}
                {currentStep === 8 && "Step 8: Multi-Channel Distribution"}
                {currentStep === 9 && "Step 9: Content Languages"}
                {currentStep === 10 && "Step 10: Synthesized AI Marketing Strategy"}
              </h2>
            </div>
            <button
              onClick={() => setWizardOpen(false)}
              className="text-xs text-zinc-400 hover:text-white px-3 py-1.5 rounded-xl bg-surface border border-surface-border"
            >
              ✕ Close
            </button>
          </div>

          {/* Step 1 */}
          {currentStep === 1 && (
            <div className="space-y-4 max-w-xl">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                What is the name of this marketing campaign?
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-4 rounded-2xl bg-surface border border-surface-border text-sm text-white font-medium focus:border-brand-violet"
                placeholder="E.g., Jubilee Enclave: The Art of Living"
              />
              <p className="text-xs text-zinc-400">
                This identity will label all calendar posts, reels, scripts, and CRM lead tags.
              </p>
            </div>
          )}

          {/* Step 2 */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Select your primary business objective
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {goalsList.map((g) => {
                  const isSelected = formData.goal === g;
                  return (
                    <button
                      key={g}
                      onClick={() => setFormData({ ...formData, goal: g })}
                      className={`p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-brand-violet/20 border-brand-violet text-white shadow-glow"
                          : "bg-surface/70 border-surface-border text-zinc-400 hover:text-white"
                      }`}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3 */}
          {currentStep === 3 && (
            <div className="space-y-4 max-w-xl">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Describe your target audience personas
              </label>
              <textarea
                rows={4}
                value={formData.targetAudience}
                onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                className="w-full p-4 rounded-2xl bg-surface border border-surface-border text-xs text-white focus:border-brand-violet"
                placeholder="E.g., Tech CXOs in Gachibowli, NRI Investors in USA, High Net Worth Individuals..."
              />
            </div>
          )}

          {/* Step 4 */}
          {currentStep === 4 && (
            <div className="space-y-4 max-w-xl">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Target Locations & Geographic Focus
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full p-4 rounded-2xl bg-surface border border-surface-border text-xs text-white focus:border-brand-violet"
                placeholder="E.g., Hyderabad, Jubilee Hills, Gachibowli, USA & Dubai NRIs"
              />
            </div>
          )}

          {/* Step 5 */}
          {currentStep === 5 && (
            <div className="space-y-4 max-w-xl">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Core Offer / Lead Magnet / Hook
              </label>
              <textarea
                rows={3}
                value={formData.offer}
                onChange={(e) => setFormData({ ...formData, offer: e.target.value })}
                className="w-full p-4 rounded-2xl bg-surface border border-surface-border text-xs text-white focus:border-brand-violet"
                placeholder="E.g., Exclusive Private Helicopter Site Inspection + Bespoke Italian Kitchen"
              />
            </div>
          )}

          {/* Step 6 */}
          {currentStep === 6 && (
            <div className="space-y-4 max-w-xl">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Primary Call to Action (CTA)
              </label>
              <input
                type="text"
                value={formData.cta}
                onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                className="w-full p-4 rounded-2xl bg-surface border border-surface-border text-xs text-white focus:border-brand-violet"
                placeholder="E.g., Schedule VIP Site Tour on WhatsApp (+91 98490 12345)"
              />
            </div>
          )}

          {/* Step 7 */}
          {currentStep === 7 && (
            <div className="space-y-4 max-w-xl">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Campaign Duration
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[7, 14, 30, 90].map((days) => (
                  <button
                    key={days}
                    onClick={() => setFormData({ ...formData, durationDays: days as any })}
                    className={`p-4 rounded-2xl border text-center font-bold text-xs transition-all ${
                      formData.durationDays === days
                        ? "bg-brand-violet/20 border-brand-violet text-white shadow-glow"
                        : "bg-surface/70 border-surface-border text-zinc-400 hover:text-white"
                    }`}
                  >
                    <span className="text-lg block font-mono">{days}</span>
                    <span className="text-[10px] text-zinc-400 font-normal">Days</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 8 */}
          {currentStep === 8 && (
            <div className="space-y-4">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Select Publishing Platforms
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {platformsList.map((p) => {
                  const isChecked = formData.platforms.includes(p);
                  return (
                    <button
                      key={p}
                      onClick={() => {
                        const next = isChecked
                          ? formData.platforms.filter((item) => item !== p)
                          : [...formData.platforms, p];
                        setFormData({ ...formData, platforms: next });
                      }}
                      className={`p-4 rounded-2xl border text-center text-xs font-bold transition-all ${
                        isChecked
                          ? "bg-brand-cyan/20 border-brand-cyan text-white shadow-glow-cyan"
                          : "bg-surface/70 border-surface-border text-zinc-400 hover:text-white"
                      }`}
                    >
                      <span>{p}</span>
                      <span className="block text-[10px] mt-1 font-normal font-mono">
                        {isChecked ? "✓ Active" : "+ Add"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 9 */}
          {currentStep === 9 && (
            <div className="space-y-4">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Select Content Languages
              </label>
              <div className="grid grid-cols-3 gap-3 max-w-md">
                {languagesList.map((l) => {
                  const isChecked = formData.languages.includes(l);
                  return (
                    <button
                      key={l}
                      onClick={() => {
                        const next = isChecked
                          ? formData.languages.filter((item) => item !== l)
                          : [...formData.languages, l];
                        setFormData({ ...formData, languages: next });
                      }}
                      className={`p-3.5 rounded-2xl border text-center text-xs font-bold transition-all ${
                        isChecked
                          ? "bg-brand-violet/20 border-brand-violet text-white shadow-glow"
                          : "bg-surface/70 border-surface-border text-zinc-400 hover:text-white"
                      }`}
                    >
                      {l}
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-surface/80 border border-surface-border mt-4">
                <p className="text-xs text-zinc-400">
                  Ready to orchestrate your strategy with 22 specialized AI agents.
                </p>
              </div>
            </div>
          )}

          {/* Step 10: Generated Strategy Output */}
          {currentStep === 10 && createdCampaign && (
            <div className="space-y-6 animate-in zoom-in-95 duration-300">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>30-Day Campaign Strategy Successfully Synthesized & Deployed!</span>
                </div>
                <button
                  onClick={() => router.push("/calendar")}
                  className="px-4 py-1.5 rounded-xl bg-emerald-500 text-black text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  View in Content Calendar →
                </button>
              </div>

              {/* Strategy Details */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-surface/90 border border-surface-border space-y-3 text-left">
                  <h4 className="text-xs font-bold text-brand-cyan uppercase tracking-wider">
                    Content Pillars Breakdown
                  </h4>
                  <div className="space-y-2">
                    {createdCampaign.strategy.contentPillars.map((p, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-surface-elevated text-xs">
                        <div className="flex justify-between font-bold text-white mb-1">
                          <span>{p.name}</span>
                          <span className="font-mono text-brand-cyan">{p.percentage}%</span>
                        </div>
                        <p className="text-zinc-400 text-[11px]">{p.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-surface/90 border border-surface-border space-y-3 text-left">
                  <h4 className="text-xs font-bold text-brand-violet uppercase tracking-wider">
                    Full Funnel Strategy
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-brand-violet/10 border border-brand-violet/20">
                      <strong className="text-brand-purple block mb-0.5">Top of Funnel:</strong>
                      <span className="text-zinc-300">{createdCampaign.strategy.funnelStrategy.topOfFunnel}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20">
                      <strong className="text-brand-cyan block mb-0.5">Middle of Funnel:</strong>
                      <span className="text-zinc-300">{createdCampaign.strategy.funnelStrategy.middleOfFunnel}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                      <strong className="text-emerald-400 block mb-0.5">Bottom of Funnel (Closing):</strong>
                      <span className="text-zinc-300">{createdCampaign.strategy.funnelStrategy.bottomOfFunnel}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Strategic Reasoning */}
              <div className="p-5 rounded-2xl bg-surface/90 border border-surface-border text-left">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                  Marketing Director Strategic Rationale
                </h4>
                <p className="text-xs text-zinc-300 leading-relaxed italic">
                  "{createdCampaign.strategy.strategicReasoning}"
                </p>
              </div>
            </div>
          )}

          {/* Wizard Footer Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-surface-border">
            {currentStep > 1 && currentStep < 10 ? (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface border border-surface-border text-xs text-zinc-300 hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
            ) : <div />}

            {currentStep < 9 && (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95"
              >
                Next Step <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            {currentStep === 9 && (
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-gradient-to-r from-brand-violet via-brand-cyan to-emerald-400 text-black text-xs font-extrabold shadow-glow hover:opacity-95 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isGenerating ? "Synthesizing Strategy with 22 Agents..." : "Generate 30-Day Campaign Strategy"}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Existing Campaigns Grid */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider">
          Active & Planned Campaigns ({campaigns.length})
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {campaigns.map((camp) => (
            <div
              key={camp.id}
              className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border shadow-card hover:border-brand-violet/40 transition-all space-y-4 text-left"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-brand-violet/15 text-brand-purple border border-brand-violet/30 font-bold uppercase">
                    {camp.status}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1.5">{camp.name}</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">🎯 Goal: {camp.goal}</p>
                </div>
                <div className="text-right font-mono">
                  <p className="text-sm font-bold text-brand-cyan">{camp.leadsGenerated} Leads</p>
                  <p className="text-[10px] text-zinc-400">{camp.publishedPosts} / {camp.totalPosts} Published</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-surface/70 border border-surface-border text-xs text-zinc-300 space-y-1">
                <p><strong>📍 Target:</strong> {camp.location}</p>
                <p><strong>🎁 Offer:</strong> {camp.offer}</p>
                <p><strong>💬 CTA:</strong> {camp.cta}</p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-2">
                {camp.platforms.map((p) => (
                  <span key={p} className="text-[10px] px-2 py-0.5 rounded-lg bg-surface border border-surface-border text-zinc-300 font-medium">
                    {p}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-surface-border text-xs">
                <span className="text-zinc-400 font-mono">
                  {camp.startDate} → {camp.endDate} ({camp.durationDays} Days)
                </span>
                <button
                  onClick={() => router.push("/calendar")}
                  className="text-brand-purple hover:underline font-semibold flex items-center gap-1"
                >
                  Manage Calendar <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

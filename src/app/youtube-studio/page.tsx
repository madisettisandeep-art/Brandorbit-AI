"use client";

import React, { useState } from "react";
import {
  Youtube,
  Sparkles,
  FileText,
  Clock,
  Tag,
  MessageSquare,
  Image as ImageIcon,
  Share2,
  Copy,
  Check,
  Play,
  Layers,
  Search,
  CheckCircle2,
  Eye,
  Type,
  Video,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { YouTubeProductionPackage } from "@/types";

export default function YouTubeStudioPage() {
  const { youtubePackages, generateYouTubePackage } = useApp();

  const [activePackage, setActivePackage] = useState<YouTubeProductionPackage>(
    youtubePackages[0] || {
      id: "yt_demo",
      brandId: "brand_vivid_homes",
      titleConcepts: ["Inside India's Most Exclusive ₹15 Cr Villa"],
      selectedTitle: "Inside India's Most Exclusive ₹15 Cr Villa (Jubilee Hills, Hyderabad)",
      hookConcepts: ["Most luxury homes are just big. This one was engineered like a 5-star private eco-resort."],
      selectedHook: "Most luxury homes are just big. This one was engineered like a 5-star private eco-resort.",
      contentGapAnalysis: "High search volume for 4K Jubilee Hills villa tours with low competition on HDR video quality.",
      fullScriptAct1: "Welcome to Jubilee Enclave...",
      fullScriptAct2: "Notice the 30-foot cathedral ceilings...",
      fullScriptAct3: "Book your VIP helicopter tour...",
      timestamps: [{ time: "00:00", chapterTitle: "Intro" }],
      bRollShots: [],
      seoDescription: "Full 4K Tour of Jubilee Enclave...",
      tags: ["HouseTour", "Hyderabad", "VividHomes"],
      pinnedComment: "What is your favorite feature?",
      communityPost: "Watch our new 4K tour now!",
      thumbnailConcepts: [],
      productionMode: "PRESENTER_ASSISTED",
    }
  );

  const [customTopic, setCustomTopic] = useState("Inside a ₹15 Crore Ultra-Luxury Biophilic Villa in Jubilee Hills");
  const [productionMode, setProductionMode] = useState<"PRESENTER_ASSISTED" | "FACELESS_AI" | "AI_AVATAR">("PRESENTER_ASSISTED");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Layered Thumbnail Studio State
  const [thumbnailText, setThumbnailText] = useState("INSIDE ₹15 CR VILLA");
  const [thumbnailSubtitle, setThumbnailSubtitle] = useState("30-FT CEILINGS & PRIVATE POOL");
  const [thumbnailColor, setThumbnailColor] = useState<"cyan" | "coral" | "amber">("cyan");

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const pack = await generateYouTubePackage(customTopic, productionMode);
      setActivePackage(pack);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 to-brand-coral flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.35)]">
              <Youtube className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">YouTube Long-Form Studio</h1>
              <p className="text-xs text-zinc-400">
                End-to-end 4K production packages: search gap analysis, 3-act scripts, chapters, B-roll plans, and layered thumbnail canvas.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(["PRESENTER_ASSISTED", "FACELESS_AI", "AI_AVATAR"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setProductionMode(mode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                productionMode === mode
                  ? "bg-red-500/20 text-red-400 border border-red-500/40"
                  : "bg-surface text-zinc-400 hover:text-white"
              }`}
            >
              {mode.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Generator Prompt Bar */}
      <div className="p-4 rounded-3xl bg-surface-elevated border border-surface-border flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          value={customTopic}
          onChange={(e) => setCustomTopic(e.target.value)}
          placeholder="Enter YouTube topic, property walkthrough, or case study..."
          className="flex-1 p-3 rounded-2xl bg-surface border border-surface-border text-xs text-white focus:border-red-500"
        />
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-brand-coral text-white text-xs font-bold shadow-glow-coral hover:opacity-95 transition-all flex items-center gap-2 flex-shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isGenerating ? "Synthesizing 3-Act Package..." : "Generate YouTube Package"}</span>
        </button>
      </div>

      {/* Main Grid: Scripts & Metadata (Left) | Layered Thumbnail Studio & Repurposing (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        {/* Left 7 Cols: 3-Act Script Breakdown, Chapters & SEO Metadata */}
        <div className="lg:col-span-7 space-y-6">
          {/* Content Gap & Title Concepts */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <h3 className="text-xs font-bold text-red-400 uppercase tracking-wider">
              Search Content Gap & Title A/B Testing
            </h3>
            <p className="text-xs text-zinc-300 italic bg-surface p-3.5 rounded-2xl border border-surface-border">
              "{activePackage.contentGapAnalysis}"
            </p>

            <div className="space-y-2">
              <label className="text-xs font-bold text-white uppercase tracking-wider block">
                Selected High-CTR Title:
              </label>
              <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-white flex items-center justify-between">
                <span>{activePackage.selectedTitle}</span>
                <button
                  onClick={() => handleCopy(activePackage.selectedTitle, "title")}
                  className="p-1 text-zinc-400 hover:text-white"
                >
                  {copiedKey === "title" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* 3-Act Full Script Breakdown */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
              <span>3-Act Production Script (10 - 12 Minutes)</span>
              <button
                onClick={() =>
                  handleCopy(
                    `ACT 1:\n${activePackage.fullScriptAct1}\n\nACT 2:\n${activePackage.fullScriptAct2}\n\nACT 3:\n${activePackage.fullScriptAct3}`,
                    "script"
                  )
                }
                className="text-[11px] text-brand-cyan hover:underline font-mono"
              >
                {copiedKey === "script" ? "✓ Copied Script" : "Copy Full Script"}
              </button>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-2xl bg-surface/80 border border-surface-border space-y-1">
                <span className="text-[10px] font-mono font-bold text-brand-coral uppercase tracking-wider">
                  ACT 1: Hook & Sensory Overview (0:00 - 2:30)
                </span>
                <p className="text-zinc-300 leading-relaxed font-sans whitespace-pre-line mt-1">
                  {activePackage.fullScriptAct1}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-surface/80 border border-surface-border space-y-1">
                <span className="text-[10px] font-mono font-bold text-brand-cyan uppercase tracking-wider">
                  ACT 2: Engineering, Marble & Green Specs (2:30 - 8:45)
                </span>
                <p className="text-zinc-300 leading-relaxed font-sans whitespace-pre-line mt-1">
                  {activePackage.fullScriptAct2}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-surface/80 border border-surface-border space-y-1">
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  ACT 3: Rooftop Spa, Helipad & VIP WhatsApp Closing (8:45 - 12:00)
                </span>
                <p className="text-zinc-300 leading-relaxed font-sans whitespace-pre-line mt-1">
                  {activePackage.fullScriptAct3}
                </p>
              </div>
            </div>
          </div>

          {/* Timestamps & Chapters */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              YouTube Chapters & Timestamps
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {activePackage.timestamps.map((t, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-surface border border-surface-border flex items-center justify-between">
                  <span className="text-zinc-300">{t.chapterTitle}</span>
                  <span className="text-red-400 font-bold">{t.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Layered Typography Thumbnail Canvas Engine */}
        <div className="lg:col-span-5 space-y-6">
          {/* Layered Thumbnail Studio */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-brand-coral" />
                <span>Layered Thumbnail Studio</span>
              </h3>
              <span className="text-[10px] font-mono text-zinc-400">16:9 Canvas</span>
            </div>
            <p className="text-xs text-zinc-400">
              Crisp typography is rendered via HTML/Canvas overlay rather than relying on blurry AI text generation.
            </p>

            {/* Live 16:9 Thumbnail Canvas Box */}
            <div className="w-full aspect-video rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl bg-black group">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=450&fit=crop&q=80"
                alt="Thumbnail background"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />

              {/* Layered High-Contrast Text Box */}
              <div className="absolute left-4 top-4 bottom-4 flex flex-col justify-between max-w-[65%] z-10">
                <span className="text-[9px] font-mono font-bold tracking-widest text-black bg-white px-2 py-0.5 rounded shadow-md w-max">
                  4K HDR EXCLUSIVE
                </span>

                <div className="space-y-1">
                  <div
                    className={`inline-block px-3 py-1 rounded-lg text-sm sm:text-base font-black tracking-tight uppercase shadow-2xl ${
                      thumbnailColor === "cyan"
                        ? "bg-brand-cyan text-black"
                        : thumbnailColor === "coral"
                        ? "bg-brand-coral text-white"
                        : "bg-amber-400 text-black"
                    }`}
                  >
                    {thumbnailText}
                  </div>
                  <div className="bg-black/90 text-white font-bold text-[10px] sm:text-xs px-2.5 py-0.5 rounded backdrop-blur-sm border border-white/10 w-max">
                    {thumbnailSubtitle}
                  </div>
                </div>

                <span className="text-[9px] font-mono text-zinc-300">
                  📍 Jubilee Hills, Hyderabad
                </span>
              </div>
            </div>

            {/* Thumbnail Text Customizer */}
            <div className="space-y-3 pt-2">
              <div>
                <label className="text-[11px] font-semibold text-zinc-400 block mb-1">Headline Text</label>
                <input
                  type="text"
                  value={thumbnailText}
                  onChange={(e) => setThumbnailText(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-surface border border-surface-border text-xs text-white font-bold"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-zinc-400 block mb-1">Sub-Banner Text</label>
                <input
                  type="text"
                  value={thumbnailSubtitle}
                  onChange={(e) => setThumbnailSubtitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-surface border border-surface-border text-xs text-white"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-zinc-400">Badge Color:</span>
                {(["cyan", "coral", "amber"] as const).map((col) => (
                  <button
                    key={col}
                    onClick={() => setThumbnailColor(col)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold capitalize ${
                      thumbnailColor === col
                        ? "bg-white text-black font-extrabold"
                        : "bg-surface text-zinc-400"
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Repurpose Button */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-brand-violet/20 to-surface-elevated border border-brand-violet/40 space-y-3 text-left">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-cyan" />
              <span>1-to-N Repurposing Engine</span>
            </h4>
            <p className="text-xs text-zinc-300">
              Transform this 1 long-form YouTube video into 5 Shorts, 5 Reels, 3 LinkedIn thought leadership posts, 1 Carousel, 10 Tweets, and an Email Newsletter with 1 click.
            </p>
            <a
              href="/repurposing"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all text-center block"
            >
              Launch Repurposing Engine (18x Assets) →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

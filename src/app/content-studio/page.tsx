"use client";

import React, { useState } from "react";
import {
  Layers,
  Sparkles,
  Instagram,
  Linkedin,
  Youtube,
  Share2,
  Copy,
  Check,
  Download,
  Plus,
  RefreshCw,
  Eye,
  Sliders,
  Send,
  MessageSquare,
  FileText,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SocialPlatform, ContentType, CarouselSlide } from "@/types";

export default function ContentStudioPage() {
  const { brandBrain, deductCredits, updateCalendarItem } = useApp();

  const [activeFormat, setActiveFormat] = useState<"POST" | "CAROUSEL" | "REEL" | "SHORT" | "STORY">("CAROUSEL");
  const [promptTopic, setPromptTopic] = useState("5 Architectural Secrets of Hyderabad's Ultra-Luxury Gated Enclaves");
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform>("Instagram");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Active Carousel State
  const [carouselSlides, setCarouselSlides] = useState<CarouselSlide[]>([
    {
      slideNumber: 1,
      headline: "6 Details of Generational Greatness",
      body: "Swipe to see inside the bespoke villas at Jubilee Enclave.",
      visualPrompt: "Dramatic twilight facade with warm glowing floor-to-ceiling glass and private pool",
      imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=800&fit=crop&q=80",
    },
    {
      slideNumber: 2,
      headline: "1. Flawless Statuario Bookmatched Marble",
      body: "Hand-quarried in Carrara, Italy and zero-joint installed across the 30-ft living space.",
      visualPrompt: "Close-up of marble floor reflecting chandelier light",
      imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=800&fit=crop&q=80",
    },
    {
      slideNumber: 3,
      headline: "2. Temperature-Regulated Private Lap Pool",
      body: "Cascades seamlessly into a biophilic sunken zen garden with tropical acoustic foliage.",
      visualPrompt: "Turquoise infinity pool beside tropical foliage",
      imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=800&fit=crop&q=80",
    },
    {
      slideNumber: 4,
      headline: "3. Sound-Damped Acoustic Master Suites",
      body: "Triple-glazed acoustic insulation keeping interior decibels below 22dB.",
      visualPrompt: "Ultra-sleek master bedroom with panoramic sunset view",
      imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=800&fit=crop&q=80",
    },
    {
      slideNumber: 5,
      headline: "4. Integrated EV Fast-Charge Car Vault",
      body: "Climate-controlled 4-car garage with dual Tesla and Mercedes fast-chargers.",
      visualPrompt: "Luxury sports cars parked in ambient illuminated garage",
      imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=800&fit=crop&q=80",
    },
    {
      slideNumber: 6,
      headline: "Experience It in Person",
      body: "WhatsApp our Concierge (+91 98490 12345) for an exclusive private helicopter site inspection.",
      visualPrompt: "Sunset helicopter landing near luxury clubhouse",
      imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=800&fit=crop&q=80",
    },
  ]);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const handleGenerate = () => {
    setIsGenerating(true);
    deductCredits("AI_CREDITS", 500, `Generated Content Studio Asset: ${promptTopic}`);
    setTimeout(() => {
      setIsGenerating(false);
    }, 800);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">AI Content Creation Studio</h1>
              <p className="text-xs text-zinc-400">
                Generate high-converting social posts, multi-slide carousels, stories, and short-form scripts tailored to platform algorithms.
              </p>
            </div>
          </div>
        </div>

        {/* Format Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-surface border border-surface-border overflow-x-auto">
          {[
            { id: "CAROUSEL", label: "Carousels (10x Save)" },
            { id: "POST", label: "Social Posts" },
            { id: "REEL", label: "Reels Script" },
            { id: "SHORT", label: "YouTube Shorts" },
            { id: "STORY", label: "Interactive Stories" },
          ].map((fmt) => (
            <button
              key={fmt.id}
              onClick={() => setActiveFormat(fmt.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeFormat === fmt.id
                  ? "bg-gradient-to-r from-brand-violet to-brand-cyan text-white shadow-glow"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {fmt.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI Topic Prompt Bar */}
      <div className="p-4 rounded-3xl bg-surface-elevated border border-surface-border flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          value={promptTopic}
          onChange={(e) => setPromptTopic(e.target.value)}
          placeholder="What topic, product feature or claim do you want to promote?"
          className="flex-1 p-3 rounded-2xl bg-surface border border-surface-border text-xs text-white focus:border-brand-violet"
        />
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all flex items-center gap-2 flex-shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isGenerating ? "Synthesizing..." : "Generate with AI"}</span>
        </button>
      </div>

      {/* Main Studio Workspace */}
      {activeFormat === "CAROUSEL" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Carousel Slide Navigator */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Slides ({carouselSlides.length})
              </span>
              <button
                onClick={() => {
                  const newSlide: CarouselSlide = {
                    slideNumber: carouselSlides.length + 1,
                    headline: `Slide ${carouselSlides.length + 1} Headline`,
                    body: "Key takeaway and architectural detail.",
                    visualPrompt: "Modern interior visual",
                    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=800&fit=crop&q=80",
                  };
                  setCarouselSlides([...carouselSlides, newSlide]);
                }}
                className="text-xs text-brand-cyan hover:underline font-semibold flex items-center gap-1"
              >
                + Add Slide
              </button>
            </div>

            <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
              {carouselSlides.map((slide, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveSlideIndex(idx)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer text-left ${
                    activeSlideIndex === idx
                      ? "bg-brand-violet/20 border-brand-violet shadow-glow"
                      : "bg-surface/70 border-surface-border hover:border-zinc-600"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-white">Slide {slide.slideNumber}</span>
                    <span className="text-[10px] font-mono text-zinc-400">
                      {idx === 0 ? "Hook" : idx === carouselSlides.length - 1 ? "CTA" : "Value"}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-zinc-200 truncate">{slide.headline}</p>
                  <p className="text-[11px] text-zinc-400 truncate mt-0.5">{slide.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Center: Live Square (1:1 / 4:5) Carousel Preview Canvas */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-3xl bg-surface-elevated/80 border border-surface-border relative">
            <div className="w-full max-w-sm aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative bg-surface flex flex-col justify-between p-6 group">
              {/* Background visual */}
              {carouselSlides[activeSlideIndex]?.imageUrl && (
                <img
                  src={carouselSlides[activeSlideIndex].imageUrl}
                  alt="Slide preview"
                  className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />

              {/* Slide Top Branding */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold tracking-widest text-brand-cyan bg-black/60 px-2 py-0.5 rounded-full border border-white/10">
                  VIVID HOMES
                </span>
                <span className="text-xs font-mono font-bold text-white bg-white/10 px-2 py-0.5 rounded-full backdrop-blur-sm">
                  {activeSlideIndex + 1} / {carouselSlides.length}
                </span>
              </div>

              {/* Slide Content Typography */}
              <div className="relative z-10 space-y-2 text-left my-auto">
                <h3 className="text-xl font-extrabold text-white tracking-tight leading-snug">
                  {carouselSlides[activeSlideIndex]?.headline}
                </h3>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  {carouselSlides[activeSlideIndex]?.body}
                </p>
              </div>

              {/* Slide Footer */}
              <div className="relative z-10 flex items-center justify-between text-[10px] text-zinc-400 font-mono pt-2 border-t border-white/10">
                <span>Swipe Left →</span>
                <span className="text-brand-purple">Jubilee Enclave</span>
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={() => setActiveSlideIndex(Math.max(0, activeSlideIndex - 1))}
                disabled={activeSlideIndex === 0}
                className="px-3 py-1.5 rounded-xl bg-surface border border-surface-border text-xs text-zinc-300 disabled:opacity-30"
              >
                Previous
              </button>
              <span className="text-xs font-mono text-zinc-400">
                {activeSlideIndex + 1} of {carouselSlides.length}
              </span>
              <button
                onClick={() => setActiveSlideIndex(Math.min(carouselSlides.length - 1, activeSlideIndex + 1))}
                disabled={activeSlideIndex === carouselSlides.length - 1}
                className="px-3 py-1.5 rounded-xl bg-surface border border-surface-border text-xs text-zinc-300 disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </div>

          {/* Right: Caption & Slide Text Editor */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <div className="p-4 rounded-2xl bg-surface-elevated border border-surface-border space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Edit Slide #{activeSlideIndex + 1}
              </h4>
              <div>
                <label className="text-[11px] font-semibold text-zinc-400 block mb-1">Headline</label>
                <input
                  type="text"
                  value={carouselSlides[activeSlideIndex]?.headline || ""}
                  onChange={(e) => {
                    const updated = [...carouselSlides];
                    updated[activeSlideIndex].headline = e.target.value;
                    setCarouselSlides(updated);
                  }}
                  className="w-full p-2.5 rounded-xl bg-surface border border-surface-border text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-zinc-400 block mb-1">Body Text</label>
                <textarea
                  rows={3}
                  value={carouselSlides[activeSlideIndex]?.body || ""}
                  onChange={(e) => {
                    const updated = [...carouselSlides];
                    updated[activeSlideIndex].body = e.target.value;
                    setCarouselSlides(updated);
                  }}
                  className="w-full p-2.5 rounded-xl bg-surface border border-surface-border text-xs text-white"
                />
              </div>
            </div>

            <button
              onClick={() => handleCopy(carouselSlides.map((s) => `${s.slideNumber}. ${s.headline}\n${s.body}`).join("\n\n"))}
              className="w-full py-2.5 rounded-xl bg-brand-violet hover:bg-brand-violet/90 text-white text-xs font-bold shadow-glow transition-all flex items-center justify-center gap-1.5"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied Carousel!" : "Copy Full Carousel Text"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Reel & Shorts Script Studio */}
      {(activeFormat === "REEL" || activeFormat === "SHORT") && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              {activeFormat === "REEL" ? "Instagram Reel Script Engine" : "YouTube Shorts Script Engine"}
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-brand-coral uppercase tracking-wider block mb-1">
                  0 - 3s Attention Hook (Auditory & Visual)
                </label>
                <div className="p-3.5 rounded-xl bg-surface border border-brand-coral/30 text-xs text-white italic">
                  "Most homes in Hyderabad are built for today. This villa is engineered for the next century."
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-brand-cyan uppercase tracking-wider block mb-1">
                  Scene 1 (3-12s): The 30-Foot Cathedral
                </label>
                <p className="text-xs text-zinc-300 p-3 rounded-xl bg-surface border border-surface-border">
                  <strong>Visual:</strong> Slow glide-cam entering 30-ft living space with Statuario Italian marble.<br />
                  <strong>Voiceover:</strong> Thirty-foot soaring ceilings, bathed in natural biophilic light and pure silence under 22dB.<br />
                  <strong>On-Screen Text:</strong> 30-FT CATHEDRAL OF SILENCE 🏛️
                </p>
              </div>

              <div>
                <label className="text-xs font-bold text-brand-cyan uppercase tracking-wider block mb-1">
                  Scene 2 (12-22s): Private Waterfall Oasis
                </label>
                <p className="text-xs text-zinc-300 p-3 rounded-xl bg-surface border border-surface-border">
                  <strong>Visual:</strong> Turquoise temperature-controlled infinity pool cascading into courtyard.<br />
                  <strong>Voiceover:</strong> A private temperature-controlled infinity pool in your secluded courtyard.<br />
                  <strong>On-Screen Text:</strong> PRIVATE WATERFALL POOL 🌊
                </p>
              </div>

              <div>
                <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                  Scene 3 (22-30s): Call to Action
                </label>
                <p className="text-xs text-zinc-300 p-3 rounded-xl bg-surface border border-surface-border">
                  <strong>Voiceover:</strong> Only 48 residences. Message our Concierge on WhatsApp to book a private helicopter preview.<br />
                  <strong>On-Screen Text:</strong> BOOK VIP HELICOPTER TOUR 🚁
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Ready for 1-Click Video Rendering
            </h3>
            <p className="text-xs text-zinc-400">
              Send this storyboard directly to the BrandOrbit Video Engine to assemble footage, motion subtitles, AI voiceover, and brand watermark into an exportable MP4 video.
            </p>
            <a
              href="/video-studio"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all text-center block"
            >
              Open in Video Studio →
            </a>
          </div>
        </div>
      )}

      {/* Social Post Studio */}
      {activeFormat === "POST" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              LinkedIn & X Thought Leadership Generator
            </h3>
            <textarea
              rows={8}
              defaultValue={`Over the past 36 months, Hyderabad's luxury real estate index has outperformed traditional metro assets by 24.8%.\n\nTech leaders aren't just buying residences; they are building private sanctuaries with complete data security, independent solar microgrids, and biophilic wellness.\n\nHere are 3 fundamental criteria top founders use when evaluating a ₹10 Cr+ generational estate:\n\n1. Energy & Water Independence (IGBC Platinum standard)\n2. Acoustic Isolation (< 22dB interior decibels)\n3. Generational Title Clarity & Vedic Vastu compliance\n\nHow is your family office evaluating prime real estate assets in 2026?\n\n#WealthManagement #Hyderabad #LuxuryLiving #VividHomes`}
              className="w-full p-4 rounded-2xl bg-surface border border-surface-border text-xs text-zinc-200 leading-relaxed font-mono focus:border-brand-violet"
            />
          </div>

          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              AI Engagement & Hashtags
            </h3>
            <div className="p-4 rounded-2xl bg-surface border border-surface-border space-y-2">
              <p className="text-xs text-zinc-300 font-semibold">Recommended Hashtags:</p>
              <div className="flex flex-wrap gap-1.5">
                {["#WealthManagement", "#RealEstateInvesting", "#Hyderabad", "#FamilyOffice", "#VividHomes", "#JubileeHills"].map((tag) => (
                  <span key={tag} className="text-[11px] px-2.5 py-1 rounded-lg bg-brand-violet/10 text-brand-purple border border-brand-violet/20 font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import {
  Repeat,
  Sparkles,
  Youtube,
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
  Mail,
  MessageSquare,
  Copy,
  Check,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowRight,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RepurposedPackage } from "@/types";

export default function RepurposingPage() {
  const { repurposedPackages, repurposeContent } = useApp();

  const [activePackage, setActivePackage] = useState<RepurposedPackage>(
    repurposedPackages[0] || {
      sourceVideoTitle: "Inside India's Most Exclusive ₹15 Cr Villa (Jubilee Hills, Hyderabad)",
      youtubeShorts: [],
      instagramReels: [],
      linkedInPosts: [],
      facebookPosts: [],
      carousel: { title: "6 Details of Greatness", slides: [] },
      shortTweets: [],
      emailNewsletter: { subject: "", previewText: "", body: "" },
      whatsappBroadcast: { message: "", ctaLink: "" },
    }
  );

  const [inputTitle, setInputTitle] = useState(
    "Inside India's Most Exclusive ₹15 Cr Villa (Jubilee Hills, Hyderabad)"
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<"shorts" | "reels" | "linkedin" | "carousel" | "tweets" | "email">("shorts");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleRepurpose = async () => {
    setIsProcessing(true);
    try {
      const rep = await repurposeContent(inputTitle);
      setActivePackage(rep);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
              <Repeat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">1-to-N Repurposing Engine</h1>
              <p className="text-xs text-zinc-400">
                Transform 1 long-form YouTube video into 18+ high-converting platform assets without duplicate copy.
              </p>
            </div>
          </div>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-brand-violet/10 border border-brand-violet/30 text-brand-purple text-xs font-mono font-bold">
          18x Multi-Asset Output Active
        </div>
      </div>

      {/* Input Source Video Bar */}
      <div className="p-4 rounded-3xl bg-surface-elevated border border-surface-border flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          value={inputTitle}
          onChange={(e) => setInputTitle(e.target.value)}
          placeholder="Paste YouTube Video Title or URL..."
          className="flex-1 p-3 rounded-2xl bg-surface border border-surface-border text-xs text-white focus:border-brand-violet"
        />
        <button
          onClick={handleRepurpose}
          disabled={isProcessing}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all flex items-center gap-2 flex-shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isProcessing ? "Repurposing into 18 Assets..." : "Repurpose Video"}</span>
        </button>
      </div>

      {/* Format Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-surface-border">
        {[
          { id: "shorts", label: "5 YouTube Shorts", icon: Youtube, count: activePackage.youtubeShorts?.length || 5 },
          { id: "reels", label: "5 Instagram Reels", icon: Instagram, count: activePackage.instagramReels?.length || 5 },
          { id: "linkedin", label: "3 LinkedIn Posts", icon: Linkedin, count: activePackage.linkedInPosts?.length || 3 },
          { id: "carousel", label: "1 Multi-Slide Carousel", icon: Layers, count: 6 },
          { id: "tweets", label: "10 Short Tweets", icon: Twitter, count: activePackage.shortTweets?.length || 10 },
          { id: "email", label: "Email Newsletter & WhatsApp", icon: Mail, count: 2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-gradient-to-r from-brand-violet/30 to-brand-cyan/20 text-white border border-brand-violet/40 shadow-glow"
                  : "text-zinc-400 hover:text-white hover:bg-surface-elevated"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-surface border border-surface-border font-mono text-zinc-400">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab: YouTube Shorts */}
      {activeTab === "shorts" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(activePackage.youtubeShorts || []).map((short, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border hover:border-red-500/40 transition-all flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-red-400">Short #{idx + 1}</span>
                  <span className="text-[10px] font-mono text-zinc-400">9:16 Vertical</span>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-surface-border text-xs text-white font-semibold italic mb-2">
                  "{short.hook}"
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">{short.script}</p>
              </div>

              <button
                onClick={() => handleCopy(`${short.hook}\n\n${short.script}`, `short_${idx}`)}
                className="w-full py-2 rounded-xl bg-surface hover:bg-surface-hover border border-surface-border text-xs text-zinc-300 font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                {copiedKey === `short_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === `short_${idx}` ? "Copied" : "Copy Short Script"}</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Instagram Reels */}
      {activeTab === "reels" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(activePackage.instagramReels || []).map((reel, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border hover:border-pink-500/40 transition-all flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-pink-400">Reel #{idx + 1}</span>
                  <span className="text-[10px] font-mono text-zinc-400">Viral Hook</span>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-surface-border text-xs text-white font-semibold italic mb-2">
                  "{reel.hook}"
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed mb-2">{reel.caption}</p>
                <div className="flex flex-wrap gap-1">
                  {reel.hashtags?.map((tag) => (
                    <span key={tag} className="text-[10px] text-pink-400 font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleCopy(`${reel.hook}\n\n${reel.caption}\n\n${reel.hashtags?.join(" ")}`, `reel_${idx}`)}
                className="w-full py-2 rounded-xl bg-surface hover:bg-surface-hover border border-surface-border text-xs text-zinc-300 font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                {copiedKey === `reel_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === `reel_${idx}` ? "Copied" : "Copy Reel Package"}</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab: LinkedIn Posts */}
      {activeTab === "linkedin" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {(activePackage.linkedInPosts || []).map((post, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-surface-elevated/90 border border-surface-border hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-blue-400">LinkedIn Post #{idx + 1}</span>
                  <span className="text-[10px] font-mono text-zinc-400">Thought Leadership</span>
                </div>
                <h4 className="text-xs font-bold text-white mb-2">{post.headline}</h4>
                <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-line font-sans">
                  {post.body}
                </p>
              </div>

              <button
                onClick={() => handleCopy(`${post.headline}\n\n${post.body}`, `li_${idx}`)}
                className="w-full py-2 rounded-xl bg-surface hover:bg-surface-hover border border-surface-border text-xs text-zinc-300 font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                {copiedKey === `li_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === `li_${idx}` ? "Copied" : "Copy LinkedIn Post"}</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Tweets */}
      {activeTab === "tweets" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(activePackage.shortTweets || []).map((tweet, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-surface-elevated/90 border border-surface-border hover:border-zinc-500 transition-all flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-zinc-400 font-bold block mb-1">
                  Tweet #{idx + 1}
                </span>
                <p className="text-xs text-zinc-200 leading-relaxed font-sans">{tweet}</p>
              </div>
              <button
                onClick={() => handleCopy(tweet, `tweet_${idx}`)}
                className="p-2 rounded-lg bg-surface hover:bg-surface-hover text-zinc-400 hover:text-white flex-shrink-0"
              >
                {copiedKey === `tweet_${idx}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Email & WhatsApp */}
      {activeTab === "email" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-purple" />
              <span>Email Investor Newsletter</span>
            </h3>
            <div className="p-3 rounded-xl bg-surface border border-surface-border text-xs font-semibold text-white">
              Subject: {activePackage.emailNewsletter?.subject}
            </div>
            <textarea
              rows={8}
              value={activePackage.emailNewsletter?.body}
              readOnly
              className="w-full p-4 rounded-2xl bg-surface border border-surface-border text-xs text-zinc-300 leading-relaxed font-mono"
            />
            <button
              onClick={() => handleCopy(activePackage.emailNewsletter?.body || "", "email")}
              className="w-full py-2.5 rounded-xl bg-brand-violet hover:bg-brand-violet/90 text-white text-xs font-bold transition-all shadow-glow"
            >
              {copiedKey === "email" ? "✓ Copied Email Template" : "Copy Email Newsletter"}
            </button>
          </div>

          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-3">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Direct Broadcast Message</span>
            </h3>
            <textarea
              rows={6}
              value={activePackage.whatsappBroadcast?.message}
              readOnly
              className="w-full p-4 rounded-2xl bg-surface border border-surface-border text-xs text-zinc-300 leading-relaxed font-mono"
            />
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-mono">
              CTA Link: {activePackage.whatsappBroadcast?.ctaLink}
            </div>
            <button
              onClick={() => handleCopy(`${activePackage.whatsappBroadcast?.message}\n\n${activePackage.whatsappBroadcast?.ctaLink}`, "wa")}
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all shadow-glow"
            >
              {copiedKey === "wa" ? "✓ Copied WhatsApp Broadcast" : "Copy WhatsApp Broadcast"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

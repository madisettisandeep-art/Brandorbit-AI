"use client";

import React, { useState } from "react";
import {
  BrainCircuit,
  FileText,
  UploadCloud,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  Sliders,
  Plus,
  Trash2,
  MessageSquare,
  Users,
  Target,
  FileUp,
  FileCheck,
  Search,
  BookOpen,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { VoiceTone } from "@/types";

export default function BrandBrainPage() {
  const {
    brandBrain,
    updateBrandBrain,
    calibrateVoice,
    uploadBrainDocument,
  } = useApp();

  const [activeTab, setActiveTab] = useState<"overview" | "calibration" | "rules" | "documents" | "personas">("overview");
  const [selectedStyle, setSelectedStyle] = useState<VoiceTone>(brandBrain.calibratedStyle);
  const [customInstructions, setCustomInstructions] = useState(brandBrain.customToneInstructions);
  const [isUploading, setIsUploading] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Calibration Sample Posts
  const samplePosts = [
    {
      style: "Professional" as VoiceTone,
      title: "Version A: Professional & Authoritative",
      tagline: "Data-driven, executive, disciplined",
      post: "Jubilee Enclave sets a new benchmark in sustainable real estate engineering. Every residence incorporates IGBC Platinum certified solar grids, acoustic triple-glazing under 22dB, and verified RERA compliance. Schedule a private technical briefing with our Estate Director.",
    },
    {
      style: "Friendly" as VoiceTone,
      title: "Version B: Warm, Friendly & Welcoming",
      tagline: "Approachable, community-focused, warm",
      post: "Imagine coming home to your own private waterfall pool and light-filled courtyard every evening. ✨ At Jubilee Enclave, we designed every villa to feel like your personal sanctuary. Send us a message on WhatsApp — we would love to show you around!",
    },
    {
      style: "Luxury" as VoiceTone,
      title: "Version C: Ultra-Luxury & Aspirational",
      tagline: "Cinematic, exclusive, generational prestige",
      post: "Most homes have ceilings. This is a 30-foot cathedral of silence and natural light. 🏛️ Built with hand-quarried Italian Statuario marble and surrounded by lush Jubilee Hills canopy. Only 48 bespoke estates available. Private helicopter site tours now open for verified leaders.",
    },
  ];

  const handleSaveCalibration = () => {
    calibrateVoice(selectedStyle);
    updateBrandBrain({ customToneInstructions: customInstructions });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSimulatedUpload = (fileType: "PDF" | "DOCX" | "IMAGE", fileName: string, size: number, summary: string) => {
    setIsUploading(true);
    setTimeout(() => {
      uploadBrainDocument({
        fileName,
        fileType,
        fileSize: size,
        summary,
      });
      setIsUploading(false);
    }, 1000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Brand Brain Knowledge Base</h1>
              <p className="text-xs text-zinc-400">
                Isolated vector memory & brand governance engine. All AI agents reference this context before generating content.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-surface border border-surface-border flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-zinc-400">Indexed Vectors:</span>
            <span className="font-mono font-bold text-brand-cyan">{brandBrain.indexedVectorCount}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-surface-border">
        {[
          { id: "overview", label: "Brand Profile & Core", icon: BookOpen },
          { id: "calibration", label: "Voice Calibration (3 Versions)", icon: Sliders, badge: "Important" },
          { id: "rules", label: "Claims & Vocabulary Rules", icon: ShieldAlert },
          { id: "personas", label: "Target Personas & Pain Points", icon: Users },
          { id: "documents", label: "Multi-Modal Documents", icon: FileText, badge: String(brandBrain.documents.length) },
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
              {tab.badge && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-brand-violet/20 text-brand-purple border border-brand-violet/30">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Company Description</h3>
              <textarea
                value={brandBrain.companyDescription}
                onChange={(e) => updateBrandBrain({ companyDescription: e.target.value })}
                rows={4}
                className="w-full p-3.5 rounded-2xl bg-surface border border-surface-border text-xs text-zinc-200 focus:outline-none focus:border-brand-violet"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Industry</label>
                  <input
                    type="text"
                    defaultValue="Real Estate & Ultra-Luxury Villas"
                    className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-zinc-200"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Primary Location</label>
                  <input
                    type="text"
                    defaultValue="Jubilee Hills & Financial District, Hyderabad"
                    className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-zinc-200"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Products & Services Catalog</h3>
              <div className="space-y-2">
                {brandBrain.productsAndServices.map((prod, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-surface/70 border border-surface-border flex items-center justify-between text-xs text-zinc-300">
                    <span>{prod}</span>
                    <span className="text-[10px] font-mono text-brand-cyan">Active Tier</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">High-Converting Offers & CTAs</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-zinc-400 mb-1">Primary Offers:</p>
                  {brandBrain.offers.map((offer, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-brand-violet/10 border border-brand-violet/20 text-xs text-brand-purple mb-1.5">
                      🎁 {offer}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-400 mb-1">Primary CTAs:</p>
                  {brandBrain.ctas.map((cta, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 text-xs text-brand-cyan mb-1.5">
                      💬 {cta}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Brand Voice Calibration */}
      {activeTab === "calibration" && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
            <h3 className="text-base font-bold text-white">Brand Voice Calibration Studio</h3>
            <p className="text-xs text-zinc-400 mt-1 max-w-3xl">
              Select which sample post best captures your brand's personality. The AI Marketing Department will calibrate all future copy, reels, and YouTube scripts according to this selected tone.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
              {samplePosts.map((sample) => {
                const isSelected = selectedStyle === sample.style;
                return (
                  <div
                    key={sample.style}
                    onClick={() => setSelectedStyle(sample.style)}
                    className={`p-5 rounded-3xl border transition-all cursor-pointer text-left flex flex-col justify-between ${
                      isSelected
                        ? "bg-gradient-to-b from-brand-violet/20 to-surface-elevated border-brand-violet shadow-glow"
                        : "bg-surface/70 border-surface-border hover:border-zinc-600"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-white">{sample.title}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-brand-cyan" />}
                      </div>
                      <p className="text-[11px] text-brand-purple font-mono mb-3">{sample.tagline}</p>
                      <div className="p-3.5 rounded-2xl bg-surface/90 border border-surface-border text-xs text-zinc-300 leading-relaxed italic">
                        "{sample.post}"
                      </div>
                    </div>

                    <button
                      className={`mt-4 w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                        isSelected
                          ? "bg-brand-violet text-white shadow-glow"
                          : "bg-surface-elevated hover:bg-surface-hover text-zinc-300"
                      }`}
                    >
                      {isSelected ? "✓ Preferred Style Active" : "Select This Tone"}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Custom Tone Instructions */}
            <div className="mt-8 pt-6 border-t border-surface-border space-y-3">
              <label className="text-xs font-bold text-white uppercase tracking-wider block">
                Custom Tone & Style Directives (System Prompt Override)
              </label>
              <textarea
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                rows={3}
                className="w-full p-3.5 rounded-2xl bg-surface border border-surface-border text-xs text-zinc-200 focus:outline-none focus:border-brand-violet"
                placeholder="E.g., Maintain an aspirational tone. Emphasize craftsmanship, silence, and exclusivity..."
              />
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-zinc-400 font-mono">
                  Calibrated to: <strong className="text-brand-cyan">{selectedStyle}</strong>
                </span>
                <button
                  onClick={handleSaveCalibration}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all"
                >
                  {savedSuccess ? "✓ Calibration Saved!" : "Save Voice Calibration"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Rules & Claims */}
      {activeTab === "rules" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Approved & Restricted Claims */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-emerald-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Approved Legal Claims</h3>
            </div>
            <p className="text-xs text-zinc-400">Claims the AI can freely use in marketing copy and advertisements.</p>
            <div className="space-y-2">
              {brandBrain.approvedClaims.map((claim, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>{claim}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-surface-border space-y-2">
              <h4 className="text-xs font-bold text-brand-coral uppercase tracking-wider flex items-center gap-2">
                <span>⚠️ Restricted Claims (Flags for Human Review)</span>
              </h4>
              {brandBrain.restrictedClaims.map((claim, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-300 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                  <span>{claim}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Vocabulary Whitelist & Blacklist */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Preferred vs. Forbidden Vocabulary</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-brand-cyan mb-2">Preferred Vocabulary (High Resonance):</p>
                <div className="flex flex-wrap gap-1.5">
                  {brandBrain.preferredVocabulary.map((word, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono">
                      + {word}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-brand-coral mb-2">Forbidden Words (Strict Brand Blacklist):</p>
                <div className="flex flex-wrap gap-1.5">
                  {brandBrain.forbiddenVocabulary.map((word, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono line-through">
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Target Personas */}
      {activeTab === "personas" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {brandBrain.customerPersonas.map((persona, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">{persona.name}</h3>
                  <p className="text-xs text-brand-cyan font-mono">{persona.role}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-violet/20 border border-brand-violet/40 flex items-center justify-center text-sm">
                  👤
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Core Pain Points:</p>
                <div className="space-y-1.5">
                  {persona.painPoints.map((point, pIdx) => (
                    <div key={pIdx} className="p-2.5 rounded-xl bg-surface/70 border border-surface-border text-xs text-zinc-300 flex items-start gap-2">
                      <span className="text-brand-coral font-bold">•</span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Buying Motivations:</p>
                <div className="space-y-1.5">
                  {persona.motivations.map((mot, mIdx) => (
                    <div key={mIdx} className="p-2.5 rounded-xl bg-surface/70 border border-surface-border text-xs text-zinc-300 flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{mot}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Documents & Vector Indexing */}
      {activeTab === "documents" && (
        <div className="space-y-6">
          {/* Upload Dropzone */}
          <div className="p-8 rounded-3xl bg-surface-elevated/80 border-2 border-dashed border-surface-border hover:border-brand-violet/50 transition-all text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-violet/10 border border-brand-violet/30 mx-auto flex items-center justify-center text-brand-purple">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Upload Multi-Modal Brand Documents</h3>
              <p className="text-xs text-zinc-400 mt-1 max-w-md mx-auto">
                Upload PDFs, brochures, floor plans, DOCX, CSVs, or architectural specifications. The system automatically chunks and indexes them into vector memory.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => handleSimulatedUpload("PDF", "Jubilee_Enclave_Vastu_Architecture_Report.pdf", 9800000, "Vedic Vastu compliance analysis and orientation diagrams.")}
                disabled={isUploading}
                className="px-4 py-2 rounded-xl bg-surface border border-surface-border hover:border-brand-cyan/40 text-xs font-semibold text-zinc-200 transition-colors"
              >
                + Upload Architectural Vastu PDF
              </button>
              <button
                onClick={() => handleSimulatedUpload("DOCX", "NRI_Tax_And_Escrow_Advisory.docx", 2400000, "Turnkey digital power of attorney protocols for US and Dubai investors.")}
                disabled={isUploading}
                className="px-4 py-2 rounded-xl bg-surface border border-surface-border hover:border-brand-cyan/40 text-xs font-semibold text-zinc-200 transition-colors"
              >
                + Upload NRI Escrow Guide (DOCX)
              </button>
            </div>

            {isUploading && (
              <div className="flex items-center justify-center gap-2 text-xs font-mono text-brand-cyan animate-pulse pt-2">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Chunking & Vector Indexing with pgvector...</span>
              </div>
            )}
          </div>

          {/* Indexed Documents List */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Indexed Knowledge Files</h3>
              <span className="text-xs text-zinc-400 font-mono">{brandBrain.documents.length} Files Vectorized</span>
            </div>

            <div className="space-y-3">
              {brandBrain.documents.map((doc) => (
                <div key={doc.id} className="p-4 rounded-2xl bg-surface/70 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-violet/10 border border-brand-violet/30 flex items-center justify-center text-brand-purple font-bold text-xs flex-shrink-0">
                      {doc.fileType}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold text-white">{doc.fileName}</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                          {doc.status}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">{doc.summary}</p>
                      <div className="flex items-center gap-4 text-[10px] text-zinc-400 font-mono mt-2">
                        <span>{doc.vectorChunksCount} Vector Chunks</span>
                        <span>{doc.extractedTokens.toLocaleString()} Tokens</span>
                        <span>{(doc.fileSize / 1000000).toFixed(1)} MB</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-xl">
                      ✓ In Context
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

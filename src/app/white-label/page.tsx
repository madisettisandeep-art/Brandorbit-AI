"use client";

import React, { useState } from "react";
import {
  Crown,
  Globe,
  CheckCircle2,
  Sliders,
  UploadCloud,
  FileText,
  Video,
  Eye,
  Lock,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function WhiteLabelPage() {
  const { whiteLabelConfig, updateWhiteLabelConfig } = useApp();

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [formData, setFormData] = useState({
    platformName: whiteLabelConfig.platformName,
    customDomain: whiteLabelConfig.customDomain || "marketing.orbitmedia.agency",
    primaryColor: whiteLabelConfig.primaryColor,
    secondaryColor: whiteLabelConfig.secondaryColor,
    emailSender: whiteLabelConfig.emailSender,
    supportEmail: whiteLabelConfig.supportEmail,
    hideBrandOrbitAttribution: whiteLabelConfig.hideBrandOrbitAttribution,
  });

  const handleSave = () => {
    updateWhiteLabelConfig(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-amber to-brand-violet flex items-center justify-center shadow-glow">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">White-Label Partner Platform</h1>
              <p className="text-xs text-zinc-400">
                Deploy your own fully branded AI Marketing Operating System on your custom domain with 100% white-labeled reports and videos.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>{savedSuccess ? "✓ Settings Saved!" : "Save White-Label Branding"}</span>
        </button>
      </div>

      {/* Grid: Custom Domain (Left) | Branding & Colors (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 6 Cols: Custom Domain & DNS Mapping */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Globe className="w-4 h-4 text-brand-cyan" />
                <span>Custom Domain & SSL Mapping</span>
              </h3>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-bold">
                ✓ SSL Active
              </span>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1.5">
                Your Branded Subdomain / CNAME
              </label>
              <input
                type="text"
                value={formData.customDomain}
                onChange={(e) => setFormData({ ...formData, customDomain: e.target.value })}
                className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-white font-mono focus:border-brand-violet"
                placeholder="E.g., marketing.youragency.com"
              />
            </div>

            {/* DNS Instructions */}
            <div className="p-4 rounded-2xl bg-surface/80 border border-surface-border space-y-2 text-xs">
              <p className="font-bold text-white">DNS Configuration Records:</p>
              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="p-2 rounded-lg bg-surface-elevated flex justify-between">
                  <span className="text-zinc-400">Type: CNAME</span>
                  <span className="text-zinc-200">Host: marketing</span>
                  <span className="text-brand-cyan">Value: cname.brandorbit.ai</span>
                </div>
                <div className="p-2 rounded-lg bg-surface-elevated flex justify-between">
                  <span className="text-zinc-400">Type: TXT</span>
                  <span className="text-zinc-200">Host: _verify</span>
                  <span className="text-brand-purple">Value: orbit-verify-991204</span>
                </div>
              </div>
            </div>
          </div>

          {/* White-Label Email Sender */}
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Branded Email & Support Sender
            </h3>
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Email Sender Name & Address</label>
              <input
                type="text"
                value={formData.emailSender}
                onChange={(e) => setFormData({ ...formData, emailSender: e.target.value })}
                className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Support Email</label>
              <input
                type="text"
                value={formData.supportEmail}
                onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-white"
              />
            </div>
          </div>
        </div>

        {/* Right 6 Cols: Brand Kit & Attribution */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border space-y-4 shadow-card">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Platform Name & Logo Customization
            </h3>
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Platform Display Name</label>
              <input
                type="text"
                value={formData.platformName}
                onChange={(e) => setFormData({ ...formData, platformName: e.target.value })}
                className="w-full p-3 rounded-xl bg-surface border border-surface-border text-xs text-white font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Primary Accent Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="w-10 h-10 rounded-xl bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="flex-1 p-2.5 rounded-xl bg-surface border border-surface-border text-xs font-mono text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-400 block mb-1.5">Secondary Accent Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                    className="w-10 h-10 rounded-xl bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                    className="flex-1 p-2.5 rounded-xl bg-surface border border-surface-border text-xs font-mono text-white"
                  />
                </div>
              </div>
            </div>

            {/* Zero-Branding Toggle */}
            <div className="p-4 rounded-2xl bg-surface/80 border border-surface-border flex items-center justify-between mt-4">
              <div>
                <p className="text-xs font-bold text-white">Hide BrandOrbit AI Attribution</p>
                <p className="text-[10px] text-zinc-400">Clients see only your agency name and logo across all screens & reports</p>
              </div>
              <input
                type="checkbox"
                checked={formData.hideBrandOrbitAttribution}
                onChange={(e) => setFormData({ ...formData, hideBrandOrbitAttribution: e.target.checked })}
                className="w-5 h-5 rounded border-zinc-700 text-brand-violet focus:ring-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Branded PDF Report Preview */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-surface-elevated to-surface border border-surface-border space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-cyan" />
              <span>Branded Executive PDF Reports</span>
            </h3>
            <p className="text-xs text-zinc-400">
              Generate 1-click executive marketing performance reports with your agency logo and client metrics for board meetings.
            </p>
            <button
              onClick={() => alert("Generating Branded Executive PDF Report for Vivid Homes...")}
              className="w-full py-2.5 rounded-xl bg-surface hover:bg-surface-hover border border-surface-border text-xs text-brand-cyan font-bold transition-colors"
            >
              📄 Download Sample Branded PDF Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

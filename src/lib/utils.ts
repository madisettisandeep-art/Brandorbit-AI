import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: "USD" | "INR" = "USD") {
  if (currency === "INR") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toLocaleString();
}

export function generateId(prefix: string = "id"): string {
  return `${prefix}_${Math.random().toString(36).substring(2, 9)}_${Date.now().toString(36)}`;
}

export function getPlatformColor(platform: string): { bg: string; text: string; border: string; glow: string } {
  switch (platform.toLowerCase()) {
    case "instagram":
      return {
        bg: "bg-pink-500/10",
        text: "text-pink-400",
        border: "border-pink-500/30",
        glow: "shadow-[0_0_15px_rgba(236,72,153,0.3)]",
      };
    case "youtube":
      return {
        bg: "bg-red-500/10",
        text: "text-red-400",
        border: "border-red-500/30",
        glow: "shadow-[0_0_15px_rgba(239,68,68,0.3)]",
      };
    case "linkedin":
      return {
        bg: "bg-blue-600/10",
        text: "text-blue-400",
        border: "border-blue-500/30",
        glow: "shadow-[0_0_15px_rgba(59,130,246,0.3)]",
      };
    case "facebook":
      return {
        bg: "bg-indigo-500/10",
        text: "text-indigo-400",
        border: "border-indigo-500/30",
        glow: "shadow-[0_0_15px_rgba(99,102,241,0.3)]",
      };
    case "tiktok":
      return {
        bg: "bg-cyan-500/10",
        text: "text-cyan-400",
        border: "border-cyan-500/30",
        glow: "shadow-[0_0_15px_rgba(6,182,212,0.3)]",
      };
    case "x":
      return {
        bg: "bg-zinc-800/60",
        text: "text-zinc-200",
        border: "border-zinc-700",
        glow: "shadow-[0_0_15px_rgba(255,255,255,0.1)]",
      };
    default:
      return {
        bg: "bg-brand-violet/10",
        text: "text-brand-violet",
        border: "border-brand-violet/30",
        glow: "shadow-[0_0_15px_rgba(139,92,246,0.3)]",
      };
  }
}

export function getStatusBadge(status: string): { bg: string; text: string; label: string } {
  switch (status.toUpperCase()) {
    case "APPROVED":
      return { bg: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", text: "text-emerald-400", label: "Approved" };
    case "SCHEDULED":
      return { bg: "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30", text: "text-cyan-400", label: "Scheduled" };
    case "PUBLISHED":
      return { bg: "bg-brand-violet/15 text-brand-purple border border-brand-violet/30", text: "text-brand-purple", label: "Published" };
    case "REVIEW":
      return { bg: "bg-amber-500/15 text-amber-400 border border-amber-500/30", text: "text-amber-400", label: "Needs Review" };
    case "REVISION":
      return { bg: "bg-orange-500/15 text-orange-400 border border-orange-500/30", text: "text-orange-400", label: "In Revision" };
    case "DRAFT":
      return { bg: "bg-zinc-800 text-zinc-400 border border-zinc-700", text: "text-zinc-400", label: "Draft" };
    case "FAILED":
      return { bg: "bg-red-500/15 text-red-400 border border-red-500/30", text: "text-red-400", label: "Failed" };
    default:
      return { bg: "bg-zinc-800 text-zinc-400 border border-zinc-700", text: "text-zinc-400", label: status };
  }
}

"use client";

import React, { useState } from "react";
import {
  Users,
  MessageSquare,
  Phone,
  Mail,
  Building,
  Plus,
  ArrowRight,
  CheckCircle2,
  Calendar,
  ExternalLink,
  Filter,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Lead, LeadStatus } from "@/types";
import { formatCurrency } from "@/lib/utils";

export default function LeadsCRMPage() {
  const { leads, updateLeadStatus, createLead } = useApp();

  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeLead, setActiveLead] = useState<Lead | null>(null);

  const [newLeadForm, setNewLeadForm] = useState({
    name: "",
    phone: "+91 ",
    email: "",
    company: "",
    dealValue: 75000000,
    source: "Instagram Reel #01",
    platform: "Instagram" as const,
    campaignName: "Jubilee Enclave: The Art of Living",
    contentTopic: "The 30-Foot Cathedral Walkthrough",
    status: "NEW" as LeadStatus,
    notes: "Interested in 4 BHK Signature Villa. Requested WhatsApp lookbook.",
    brandId: "brand_vivid_homes",
    workspaceId: "ws_vivid_homes",
  });

  const statuses: LeadStatus[] = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "LOST"];

  const filteredLeads = leads.filter((l) => {
    if (selectedStatus !== "ALL" && l.status !== selectedStatus) return false;
    return true;
  });

  const totalPipelineValue = leads
    .filter((l) => l.status !== "LOST")
    .reduce((sum, l) => sum + (l.dealValue || 0), 0);

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    createLead({
      ...newLeadForm,
      whatsAppClickUrl: `https://wa.me/${newLeadForm.phone.replace(/[^0-9]/g, "")}`,
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-amber to-brand-coral flex items-center justify-center shadow-glow">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Lead Intelligence & WhatsApp CRM</h1>
              <p className="text-xs text-zinc-400">
                Track full funnel attribution: Content → CTA → WhatsApp → VIP Site Visit → Closed Deal.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-surface border border-surface-border flex items-center gap-2">
            <span className="text-xs text-zinc-400">Total Pipeline:</span>
            <span className="font-mono font-bold text-emerald-400 text-sm">
              ₹{(totalPipelineValue / 10000000).toFixed(1)} Crores
            </span>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Lead</span>
          </button>
        </div>
      </div>

      {/* Kanban Pipeline View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {statuses.map((status) => {
          const statusLeads = leads.filter((l) => l.status === status);
          const stageValue = statusLeads.reduce((s, l) => s + (l.dealValue || 0), 0);

          return (
            <div key={status} className="p-4 rounded-3xl bg-surface-elevated/80 border border-surface-border flex flex-col space-y-3">
              {/* Column Header */}
              <div className="flex items-center justify-between border-b border-surface-border pb-2.5">
                <div>
                  <span className="text-xs font-bold text-white tracking-wider">{status}</span>
                  <p className="text-[10px] font-mono text-zinc-400">
                    ₹{(stageValue / 10000000).toFixed(1)} Cr
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-full">
                  {statusLeads.length}
                </span>
              </div>

              {/* Cards in stage */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[560px] pr-1">
                {statusLeads.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => setActiveLead(lead)}
                    className="p-3.5 rounded-2xl bg-surface/90 border border-surface-border hover:border-brand-violet/40 transition-all cursor-pointer space-y-2 text-left group"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white truncate">{lead.name}</span>
                      <span className="text-[9px] font-mono text-brand-purple font-bold">
                        {lead.platform}
                      </span>
                    </div>

                    <p className="text-[11px] font-mono font-bold text-emerald-400">
                      ₹{((lead.dealValue || 0) / 10000000).toFixed(2)} Cr
                    </p>

                    <p className="text-[10px] text-zinc-400 line-clamp-2">
                      {lead.notes}
                    </p>

                    <div className="pt-2 border-t border-surface-border/50 flex items-center justify-between">
                      <a
                        href={lead.whatsAppClickUrl || `https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold flex items-center gap-1 hover:bg-emerald-500/25 transition-colors"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>WhatsApp</span>
                      </a>

                      <span className="text-[9px] font-mono text-zinc-400">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-surface-elevated border border-surface-border p-6 rounded-3xl space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Create New Inbound Lead</h3>
            <form onSubmit={handleCreateLead} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-zinc-400 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={newLeadForm.name}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-surface border border-surface-border text-white"
                  placeholder="E.g., Anand Mahindra"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-zinc-400 block mb-1">WhatsApp / Phone</label>
                  <input
                    type="text"
                    required
                    value={newLeadForm.phone}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-surface border border-surface-border text-white"
                  />
                </div>
                <div>
                  <label className="font-semibold text-zinc-400 block mb-1">Deal Value (INR)</label>
                  <input
                    type="number"
                    value={newLeadForm.dealValue}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, dealValue: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl bg-surface border border-surface-border text-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-zinc-400 block mb-1">Notes / Requirement</label>
                <textarea
                  rows={2}
                  value={newLeadForm.notes}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, notes: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-surface border border-surface-border text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-surface text-zinc-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white font-bold"
                >
                  Add Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

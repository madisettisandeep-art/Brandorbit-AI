"use client";

import React, { useState } from "react";
import {
  FolderLock,
  UploadCloud,
  Search,
  Tag,
  Download,
  Trash2,
  Eye,
  Film,
  Image as ImageIcon,
  FileText,
  Music,
  Plus,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function MediaLibraryPage() {
  const [selectedFolder, setSelectedFolder] = useState<string>("All Media");
  const [searchQuery, setSearchQuery] = useState("");

  const folders = [
    "All Media",
    "Logos",
    "Product Images",
    "Videos",
    "Photos",
    "Generated Images",
    "Generated Videos",
    "Thumbnails",
    "Audio",
    "Brand Templates",
  ];

  const demoAssets = [
    {
      id: "med_1",
      name: "Jubilee_Enclave_Facade_Twilight_4K.jpg",
      folder: "Photos",
      url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop&q=80",
      size: "4.8 MB",
      dimensions: "3840x2160",
      tags: ["Villa", "Facade", "Twilight", "Jubilee Hills"],
      date: "2026-08-18",
    },
    {
      id: "med_2",
      name: "Cathedral_Living_Room_Double_Height.jpg",
      folder: "Product Images",
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80",
      size: "3.2 MB",
      dimensions: "3840x2160",
      tags: ["Living Room", "Marble", "Interior"],
      date: "2026-08-17",
    },
    {
      id: "med_3",
      name: "Private_Waterfall_Pool_Courtyard.jpg",
      folder: "Generated Images",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop&q=80",
      size: "5.1 MB",
      dimensions: "3840x2160",
      tags: ["Pool", "Courtyard", "Biophilic"],
      date: "2026-08-19",
    },
    {
      id: "med_4",
      name: "Master_Bed_Acoustic_Suite.jpg",
      folder: "Photos",
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop&q=80",
      size: "2.9 MB",
      dimensions: "3840x2160",
      tags: ["Master Bedroom", "Luxury", "Acoustic"],
      date: "2026-08-16",
    },
  ];

  const filteredAssets = demoAssets.filter((asset) => {
    if (selectedFolder !== "All Media" && asset.folder !== selectedFolder) return false;
    if (searchQuery && !asset.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center shadow-glow">
              <FolderLock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">Creative Media Asset Library</h1>
              <p className="text-xs text-zinc-400">
                Tenant-isolated S3/R2 storage vault for brand photography, 4K b-roll, generated videos, and master templates.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => alert("Uploading to tenant-isolated S3/R2 bucket...")}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-bold shadow-glow hover:opacity-95 transition-all"
        >
          <UploadCloud className="w-4 h-4" />
          <span>+ Upload Assets</span>
        </button>
      </div>

      {/* Folders & Search Bar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Folder Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
          {folders.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFolder(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedFolder === f
                  ? "bg-brand-violet text-white shadow-glow"
                  : "bg-surface text-zinc-400 hover:text-white border border-surface-border"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tags or filenames..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface border border-surface-border text-xs text-white focus:border-brand-violet"
          />
        </div>
      </div>

      {/* Asset Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredAssets.map((asset) => (
          <div
            key={asset.id}
            className="p-4 rounded-3xl bg-surface-elevated/90 border border-surface-border hover:border-brand-violet/40 transition-all space-y-3 group"
          >
            <div className="w-full h-44 rounded-2xl overflow-hidden relative bg-black border border-surface-border">
              <img
                src={asset.url}
                alt={asset.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-2 left-2 text-[9px] font-mono px-2 py-0.5 rounded-md bg-black/80 text-brand-cyan border border-white/10">
                {asset.folder}
              </span>
            </div>

            <div>
              <p className="text-xs font-bold text-white truncate">{asset.name}</p>
              <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono mt-1">
                <span>{asset.dimensions}</span>
                <span>{asset.size}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 pt-1 border-t border-surface-border/50">
              {asset.tags.map((tag) => (
                <span key={tag} className="text-[9px] px-2 py-0.5 rounded-md bg-surface text-zinc-300 font-mono">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

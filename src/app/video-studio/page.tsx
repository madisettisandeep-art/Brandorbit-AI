"use client";

import React, { useState, useEffect } from "react";
import {
  Video,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Layers,
  Music,
  Mic,
  Type,
  ShieldCheck,
  Download,
  Share2,
  CheckCircle2,
  RefreshCw,
  Sliders,
  Maximize2,
  Film,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { VideoProject, VideoScene } from "@/types";

export default function VideoStudioPage() {
  const { videoProjects, regenerateScene, renderVideo } = useApp();

  const [currentProject, setCurrentProject] = useState<VideoProject>(
    videoProjects[0] || {
      id: "vid_demo",
      brandId: "brand_vivid_homes",
      title: "5 Reasons Jubilee Hills is Unmatched",
      type: "REEL",
      aspectRatio: "9:16",
      totalDurationSeconds: 38,
      status: "READY",
      renderProgress: 100,
      scenes: [],
      voiceId: "voice_luxury_deep_en",
      voiceName: "Aiden - Deep Cinematic Luxury",
      backgroundMusicTrack: "Midnight Lounge",
      backgroundMusicVolume: 0.2,
      motionSubtitlePreset: "BOLD_CYBER",
      brandKitApplied: true,
      createdAt: new Date().toISOString(),
    }
  );

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<"9:16" | "1:1" | "16:9">("9:16");
  const [subtitleStyle, setSubtitleStyle] = useState<"BOLD_CYBER" | "KARAOKE_POP" | "CLEAN_MINIMAL">("BOLD_CYBER");
  const [selectedVoice, setSelectedVoice] = useState("Aiden - Deep Cinematic Luxury");
  const [isRegeneratingScene, setIsRegeneratingScene] = useState(false);

  const activeScene = currentProject.scenes[activeSceneIndex] || currentProject.scenes[0];

  // Simulated scene playback ticker
  useEffect(() => {
    let interval: any;
    if (isPlaying && currentProject.scenes.length > 0) {
      interval = setInterval(() => {
        setActiveSceneIndex((prev) => (prev + 1) % currentProject.scenes.length);
      }, (activeScene?.durationSeconds || 5) * 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentProject.scenes, activeScene]);

  const handleSingleSceneRegenerate = (sceneId: string) => {
    setIsRegeneratingScene(true);
    regenerateScene(currentProject.id, sceneId);
    setTimeout(() => {
      setIsRegeneratingScene(false);
      // Refresh current project from store
      const updated = videoProjects.find((p) => p.id === currentProject.id);
      if (updated) setCurrentProject(updated);
    }, 1000);
  };

  const handleRender = async () => {
    await renderVideo(currentProject.id);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-coral to-brand-violet flex items-center justify-center shadow-glow-coral">
              <Video className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white">AI Video Production Engine</h1>
              <p className="text-xs text-zinc-400">
                Remotion & Canvas rendering pipeline. Scene-by-scene storyboard, motion typography, and single-scene isolated regeneration.
              </p>
            </div>
          </div>
        </div>

        {/* Aspect Ratio & Render CTA */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center p-1 rounded-2xl bg-surface border border-surface-border">
            {(["9:16", "1:1", "16:9"] as const).map((ratio) => (
              <button
                key={ratio}
                onClick={() => setSelectedAspectRatio(ratio)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                  selectedAspectRatio === ratio
                    ? "bg-brand-coral text-white shadow-glow-coral"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>

          <button
            onClick={handleRender}
            disabled={currentProject.status === "RENDERING"}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-coral to-brand-violet text-white text-xs font-bold shadow-glow-coral hover:opacity-95 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {currentProject.status === "RENDERING"
                ? `Rendering (${currentProject.renderProgress}%)...`
                : "Render Video (MP4)"}
            </span>
          </button>
        </div>
      </div>

      {/* Main 3-Column Studio Grid: Scenes Storyboard (Left) | Canvas Player (Center) | Audio/Subtitle Controls (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 Cols: Scene-by-Scene Storyboard */}
        <div className="lg:col-span-4 space-y-4 text-left">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Storyboard Scenes ({currentProject.scenes.length})
            </h3>
            <span className="text-[10px] font-mono text-zinc-400">
              Total: {currentProject.totalDurationSeconds}s
            </span>
          </div>

          <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
            {currentProject.scenes.map((scene, idx) => (
              <div
                key={scene.id}
                onClick={() => setActiveSceneIndex(idx)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                  activeSceneIndex === idx
                    ? "bg-brand-coral/10 border-brand-coral shadow-glow-coral"
                    : "bg-surface-elevated/70 border-surface-border hover:border-zinc-600"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">Scene #{scene.sceneNumber}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-surface border border-surface-border text-zinc-400">
                    {scene.durationSeconds}s • {scene.transitionType}
                  </span>
                </div>

                <p className="text-xs text-zinc-200 line-clamp-2 italic">
                  "{scene.voiceoverScript}"
                </p>

                <div className="p-2 rounded-xl bg-surface/90 border border-surface-border text-[11px] text-zinc-400 flex items-center justify-between">
                  <span className="truncate">🎯 {scene.bRollKeyword}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSingleSceneRegenerate(scene.id);
                    }}
                    disabled={isRegeneratingScene}
                    className="text-[10px] font-mono font-bold text-brand-coral hover:underline flex items-center gap-1 flex-shrink-0"
                  >
                    <RefreshCw className={`w-3 h-3 ${isRegeneratingScene ? "animate-spin" : ""}`} />
                    <span>Regen Scene</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center 5 Cols: Live HTML5 Canvas / Video Preview Player */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-3xl bg-surface-elevated/90 border border-surface-border relative">
          <div
            className={`rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative bg-surface flex flex-col justify-between p-6 group transition-all duration-300 ${
              selectedAspectRatio === "9:16"
                ? "w-full max-w-[280px] aspect-[9/16]"
                : selectedAspectRatio === "1:1"
                ? "w-full max-w-[340px] aspect-square"
                : "w-full max-w-[420px] aspect-[16/9]"
            }`}
          >
            {/* Visual Scene Asset */}
            {activeScene?.generatedImageUrl && (
              <img
                src={activeScene.generatedImageUrl}
                alt="Scene frame"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 transform scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />

            {/* Top Brand Kit Watermark Overlay */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold tracking-widest text-white bg-black/60 px-2 py-0.5 rounded-full border border-white/20 backdrop-blur-md">
                VIVID HOMES
              </span>
              <span className="text-[10px] font-mono text-zinc-300 bg-black/50 px-2 py-0.5 rounded-full">
                Scene {activeScene?.sceneNumber} / {currentProject.scenes.length}
              </span>
            </div>

            {/* Center Animated Motion Subtitles (Karaoke / Cyber Style) */}
            <div className="relative z-10 my-auto text-center px-2">
              <div
                className={`inline-block px-3 py-1.5 rounded-xl font-extrabold text-sm tracking-wide text-white uppercase shadow-2xl ${
                  subtitleStyle === "BOLD_CYBER"
                    ? "bg-gradient-to-r from-brand-coral via-brand-violet to-brand-cyan text-white shadow-glow-coral border border-white/20"
                    : subtitleStyle === "KARAOKE_POP"
                    ? "bg-amber-400 text-black font-black"
                    : "bg-black/80 text-white border border-white/20"
                }`}
              >
                {activeScene?.onScreenSubtitle || "LUXURY REDEFINED ✨"}
              </div>
            </div>

            {/* Bottom Progress Bar & CTA */}
            <div className="relative z-10 space-y-1.5">
              <div className="flex justify-between text-[9px] text-zinc-300 font-mono">
                <span>{currentProject.voiceName}</span>
                <span>{activeScene?.durationSeconds}s</span>
              </div>
              <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-coral to-brand-cyan rounded-full transition-all duration-300"
                  style={{
                    width: `${((activeSceneIndex + 1) / currentProject.scenes.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Player Media Controls */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-11 h-11 rounded-full bg-brand-coral text-white flex items-center justify-center shadow-glow-coral hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2.5 rounded-full bg-surface border border-surface-border text-zinc-400 hover:text-white"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setActiveSceneIndex(0)}
              className="p-2.5 rounded-full bg-surface border border-surface-border text-zinc-400 hover:text-white"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right 3 Cols: AI Voice, Subtitles, Background Music */}
        <div className="lg:col-span-3 space-y-4 text-left">
          {/* Subtitle Motion Preset */}
          <div className="p-4 rounded-2xl bg-surface-elevated border border-surface-border space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Type className="w-4 h-4 text-brand-coral" />
              <span>Motion Subtitle Style</span>
            </h4>
            <div className="space-y-1.5">
              {[
                { id: "BOLD_CYBER", label: "Bold Cyber Gradient" },
                { id: "KARAOKE_POP", label: "Karaoke Yellow Pop" },
                { id: "CLEAN_MINIMAL", label: "Clean Minimalist" },
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => setSubtitleStyle(st.id as any)}
                  className={`w-full p-2 rounded-xl text-xs text-left font-semibold transition-all ${
                    subtitleStyle === st.id
                      ? "bg-brand-coral/20 text-brand-coral border border-brand-coral/40"
                      : "bg-surface text-zinc-400 hover:text-white"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* AI Voice Selection */}
          <div className="p-4 rounded-2xl bg-surface-elevated border border-surface-border space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Mic className="w-4 h-4 text-brand-violet" />
              <span>AI Voice Actor</span>
            </h4>
            <select
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-surface border border-surface-border text-xs text-white"
            >
              <option>Aiden - Deep Cinematic Luxury (English)</option>
              <option>Nandini - Elegant Warm Narrative (English/Telugu)</option>
              <option>Marcus - Dynamic Tech Visionary (English)</option>
              <option>Ananya - Polished Corporate Advisory (Hindi/English)</option>
            </select>
          </div>

          {/* Music Track Selection */}
          <div className="p-4 rounded-2xl bg-surface-elevated border border-surface-border space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Music className="w-4 h-4 text-brand-cyan" />
              <span>Background Royalty-Free Audio</span>
            </h4>
            <div className="p-3 rounded-xl bg-surface border border-surface-border text-xs text-zinc-300 flex items-center justify-between">
              <span>🎵 Midnight Lounge Chill</span>
              <span className="font-mono text-[10px] text-brand-cyan">18% Vol</span>
            </div>
          </div>

          {/* Brand Kit Watermark Switch */}
          <div className="p-4 rounded-2xl bg-surface-elevated border border-surface-border flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-white">Brand Kit Watermark</p>
              <p className="text-[10px] text-zinc-400">Apply logo overlay & outro</p>
            </div>
            <div className="w-8 h-4 rounded-full bg-emerald-500 flex items-center justify-end px-0.5">
              <div className="w-3 h-3 rounded-full bg-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

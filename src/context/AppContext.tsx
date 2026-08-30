"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  AppState,
  getInitialState,
  saveState,
} from "@/lib/storage";
import {
  BrandBrain,
  VoiceTone,
  Campaign,
  CampaignWizardState,
  ContentAsset,
  VideoProject,
  YouTubeProductionPackage,
  SocialPlatform,
  Lead,
  LeadStatus,
  WhiteLabelConfig,
  CreditLedgerEntry,
  CarouselSlide,
  RepurposedPackage,
} from "@/types";
import { generateId } from "@/lib/utils";

interface AppContextType extends AppState {
  switchWorkspace: (workspaceId: string) => void;
  switchBrand: (brandId: string) => void;
  updateBrandBrain: (data: Partial<BrandBrain>) => void;
  calibrateVoice: (tone: VoiceTone) => void;
  uploadBrainDocument: (doc: { fileName: string; fileType: "PDF" | "DOCX" | "TXT" | "CSV" | "IMAGE"; fileSize: number; summary: string }) => void;
  createCampaign: (wizard: CampaignWizardState) => Promise<Campaign>;
  updateCalendarItem: (id: string, updates: Partial<ContentAsset>) => void;
  approveCalendarItem: (id: string) => void;
  rejectCalendarItem: (id: string, reason: string) => void;
  requestChange: (id: string, changeInstruction: string) => void;
  rescheduleItem: (id: string, newDate: string, newTime?: string) => void;
  bulkApproveItems: (ids: string[]) => void;
  createVideoProject: (data: Partial<VideoProject>) => VideoProject;
  regenerateScene: (projectId: string, sceneId: string, customPrompt?: string) => void;
  renderVideo: (projectId: string) => Promise<void>;
  generateYouTubePackage: (topic: string, mode: "PRESENTER_ASSISTED" | "FACELESS_AI" | "AI_AVATAR") => Promise<YouTubeProductionPackage>;
  repurposeContent: (sourceTitle: string) => Promise<RepurposedPackage>;
  connectSocialAccount: (platform: SocialPlatform) => void;
  publishPostNow: (id: string) => Promise<void>;
  applyRecommendation: (recId: string) => void;
  createLead: (lead: Omit<Lead, "id" | "createdAt">) => void;
  updateLeadStatus: (leadId: string, status: LeadStatus) => void;
  updateWhiteLabelConfig: (config: Partial<WhiteLabelConfig>) => void;
  deductCredits: (type: "AI_CREDITS" | "CREATIVE_CREDITS" | "VIDEO_MINUTES", amount: number, reason: string, refId?: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(getInitialState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const switchWorkspace = (workspaceId: string) => {
    const ws = state.workspaces.find((w) => w.id === workspaceId);
    if (ws) {
      const brandId = ws.brandIds[0] || state.currentBrandId;
      setState((prev) => ({
        ...prev,
        currentWorkspaceId: workspaceId,
        currentBrandId: brandId,
      }));
    }
  };

  const switchBrand = (brandId: string) => {
    setState((prev) => ({
      ...prev,
      currentBrandId: brandId,
    }));
  };

  const updateBrandBrain = (data: Partial<BrandBrain>) => {
    setState((prev) => ({
      ...prev,
      brandBrain: {
        ...prev.brandBrain,
        ...data,
        lastUpdated: new Date().toISOString(),
      },
    }));
  };

  const calibrateVoice = (tone: VoiceTone) => {
    setState((prev) => ({
      ...prev,
      brandBrain: {
        ...prev.brandBrain,
        calibratedStyle: tone,
        lastUpdated: new Date().toISOString(),
      },
    }));
  };

  const uploadBrainDocument = (doc: { fileName: string; fileType: "PDF" | "DOCX" | "TXT" | "CSV" | "IMAGE"; fileSize: number; summary: string }) => {
    const newDoc = {
      id: generateId("doc"),
      brandId: state.currentBrandId,
      fileName: doc.fileName,
      fileType: doc.fileType,
      fileSize: doc.fileSize,
      uploadedAt: new Date().toISOString(),
      status: "INDEXED" as const,
      extractedTokens: Math.floor(doc.fileSize / 1200) + 1500,
      vectorChunksCount: Math.floor(doc.fileSize / 400000) + 8,
      summary: doc.summary,
    };

    setState((prev) => ({
      ...prev,
      brandBrain: {
        ...prev.brandBrain,
        documents: [newDoc, ...prev.brandBrain.documents],
        indexedVectorCount: prev.brandBrain.indexedVectorCount + newDoc.vectorChunksCount,
        lastUpdated: new Date().toISOString(),
      },
    }));
  };

  const deductCredits = (
    type: "AI_CREDITS" | "CREATIVE_CREDITS" | "VIDEO_MINUTES",
    amount: number,
    reason: string,
    refId?: string
  ): boolean => {
    const wallet = { ...state.creditWallet };
    let currentBal = 0;
    if (type === "AI_CREDITS") currentBal = wallet.aiCredits;
    else if (type === "CREATIVE_CREDITS") currentBal = wallet.creativeCredits;
    else if (type === "VIDEO_MINUTES") currentBal = wallet.videoMinutes;

    if (currentBal < amount) return false;

    const newBal = currentBal - amount;
    if (type === "AI_CREDITS") wallet.aiCredits = newBal;
    else if (type === "CREATIVE_CREDITS") wallet.creativeCredits = newBal;
    else if (type === "VIDEO_MINUTES") wallet.videoMinutes = newBal;
    wallet.updatedAt = new Date().toISOString();

    const entry: CreditLedgerEntry = {
      id: generateId("led"),
      organizationId: state.organization.id,
      walletType: type,
      amount: -amount,
      balanceAfter: newBal,
      reason,
      referenceId: refId,
      timestamp: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      creditWallet: wallet,
      creditLedger: [entry, ...prev.creditLedger],
    }));

    return true;
  };

  const createCampaign = async (wizard: CampaignWizardState): Promise<Campaign> => {
    deductCredits("AI_CREDITS", 1500, `Generated Campaign & Strategy: ${wizard.name}`);

    const startDate = new Date().toISOString().split("T")[0];
    const endDateObj = new Date();
    endDateObj.setDate(endDateObj.getDate() + wizard.durationDays);
    const endDate = endDateObj.toISOString().split("T")[0];

    const newCampaign: Campaign = {
      id: generateId("camp"),
      brandId: state.currentBrandId,
      workspaceId: state.currentWorkspaceId,
      name: wizard.name,
      goal: wizard.goal,
      targetAudience: wizard.targetAudience,
      location: wizard.location,
      offer: wizard.offer,
      cta: wizard.cta,
      durationDays: wizard.durationDays,
      startDate,
      endDate,
      platforms: wizard.platforms,
      languages: wizard.languages,
      status: "ACTIVE",
      totalPosts: wizard.durationDays,
      publishedPosts: 0,
      leadsGenerated: 0,
      strategy: {
        audienceSegments: [
          `Primary Segment: ${wizard.targetAudience.split(",")[0] || "Target Decision Makers"} in ${wizard.location}`,
          `High-Intent Inquirers seeking ${wizard.offer}`,
          `Cross-channel Mobile Users responsive to ${wizard.cta}`,
        ],
        customerPainPoints: [
          "Information asymmetry and lack of transparent pricing/walkthroughs",
          "Delayed inquiry responses on standard web forms",
          "High friction in booking personalized VIP previews",
        ],
        contentPillars: [
          { name: "Brand Proof & Product Excellence", percentage: 40, description: "Deep-dive feature breakdowns, 4K visuals, case studies." },
          { name: "Problem Solving & Educational Value", percentage: 30, description: "Addressing customer fears, ROI breakdowns, comparison guides." },
          { name: "Social Proof & Community Trust", percentage: 30, description: "Customer stories, founder insights, behind-the-scenes engineering." },
        ],
        campaignThemes: [
          "Phase 1: Awareness & Aspiration Hook",
          "Phase 2: Product Superiority & Trust Validation",
          "Phase 3: Direct VIP Conversion & WhatsApp Booking",
        ],
        weeklyThemes: [
          { week: 1, theme: "The Grand Reveal", focus: "Introduce the core proposition with high-impact visual hooks." },
          { week: 2, theme: "Engineering & Craftsmanship", focus: "Highlight exclusive features, certifications, and technical specs." },
          { week: 3, theme: "Lifestyle & Social Proof", focus: "Client testimonials, VIP perks, and concierge services." },
          { week: 4, theme: "Final Opportunity Call", focus: "Direct WhatsApp concierge outreach for verified decision-makers." },
        ],
        platformStrategy: wizard.platforms.map((p) => ({
          platform: p,
          frequency: p === "Instagram" ? "5x / week" : p === "YouTube" ? "2x / week" : "3x / week",
          format: p === "Instagram" ? "Reels & Carousels" : p === "YouTube" ? "Shorts & 4K Walkthrough" : "Thought Leadership Post",
        })),
        funnelStrategy: {
          topOfFunnel: "Viral short-form cinematic hooks capturing peak curiosity across Instagram & YouTube.",
          middleOfFunnel: "Detailed breakdown carousels and LinkedIn thought leadership providing undeniable rationale.",
          bottomOfFunnel: `Frictionless routing to ${wizard.cta} for immediate high-touch closing.`,
        },
        ctaStrategy: `High-conversion call-to-action: "${wizard.cta}" with instant response SLA.`,
        leadMagnet: `Exclusive 4K Architectural Lookbook & Private VIP Advisory Packet.`,
        contentMix: { educational: 35, promotional: 35, entertainment: 15, socialProof: 15 },
        kpis: [
          { metric: "Target Impressions", target: "350,000+" },
          { metric: "Qualified Leads", target: "45+" },
          { metric: "Direct Inquiries", target: "80+" },
        ],
        strategicReasoning: `Strategy synthesized using Brand Brain context for ${state.brandBrain.companyDescription.slice(0, 100)}... Focused on ${wizard.goal} in ${wizard.location}.`,
      },
    };

    // Auto-generate sample calendar items for this campaign
    const generatedItems: ContentAsset[] = [];
    const platformsToUse = wizard.platforms.length > 0 ? wizard.platforms : (["Instagram", "YouTube", "LinkedIn"] as SocialPlatform[]);

    for (let i = 1; i <= Math.min(wizard.durationDays, 14); i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const dateStr = d.toISOString().split("T")[0];
      const platform = platformsToUse[(i - 1) % platformsToUse.length];
      const isReel = platform === "Instagram" && i % 2 === 1;
      const isShort = platform === "YouTube";
      const isCarousel = platform === "Instagram" && i % 2 === 0;

      const asset: ContentAsset = {
        id: generateId("post"),
        campaignId: newCampaign.id,
        brandId: state.currentBrandId,
        workspaceId: state.currentWorkspaceId,
        date: dateStr,
        scheduledTime: i % 2 === 0 ? "11:00 AM" : "06:30 PM",
        platform,
        contentType: isReel ? "REEL" : isShort ? "YOUTUBE_SHORT" : isCarousel ? "CAROUSEL" : "SOCIAL_POST",
        contentPillar: i % 3 === 0 ? "Brand Proof & Product Excellence" : i % 3 === 1 ? "Problem Solving & Educational Value" : "Social Proof & Community Trust",
        topic: `${wizard.name}: Strategic Pillar Insight #${i}`,
        hook: `The #1 reason discerning buyers choose ${state.brandBrain.companyDescription.split(".")[0] || wizard.name}.`,
        objective: wizard.goal,
        cta: wizard.cta,
        language: wizard.languages[0] || "English",
        status: i <= 2 ? "APPROVED" : i <= 5 ? "REVIEW" : "DRAFT",
        caption: `Discover what makes ${wizard.name} the benchmark of excellence.\n\n✨ Key Highlights:\n- Engineered for generational impact\n- Verified certifications and craftsmanship\n\n💬 ${wizard.cta}`,
        hashtags: ["#BrandOrbitAI", "#Luxury", "#Innovation", `#${wizard.name.replace(/\s+/g, "")}`],
        visualUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=800&fit=crop&q=80",
        version: 1,
        versionHistory: [
          {
            versionNumber: 1,
            hook: `The #1 reason discerning buyers choose ${wizard.name}.`,
            caption: `Discover what makes ${wizard.name} the benchmark of excellence...`,
            cta: wizard.cta,
            createdAt: new Date().toISOString(),
          },
        ],
        riskChecked: true,
        requiresVerification: false,
      };

      generatedItems.push(asset);
    }

    setState((prev) => ({
      ...prev,
      campaigns: [newCampaign, ...prev.campaigns],
      calendarItems: [...generatedItems, ...prev.calendarItems],
    }));

    return newCampaign;
  };

  const updateCalendarItem = (id: string, updates: Partial<ContentAsset>) => {
    setState((prev) => ({
      ...prev,
      calendarItems: prev.calendarItems.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }));
  };

  const approveCalendarItem = (id: string) => {
    updateCalendarItem(id, { status: "APPROVED" });
  };

  const rejectCalendarItem = (id: string, reason: string) => {
    setState((prev) => ({
      ...prev,
      calendarItems: prev.calendarItems.map((item) => {
        if (item.id === id) {
          const comment = {
            id: generateId("comm"),
            authorName: "Marketing Director",
            authorRole: "Reviewer",
            content: `Rejected: ${reason}`,
            createdAt: new Date().toISOString(),
            type: "REJECTION" as const,
          };
          return {
            ...item,
            status: "REVISION" as const,
            approvalComments: [...(item.approvalComments || []), comment],
          };
        }
        return item;
      }),
    }));
  };

  const requestChange = (id: string, changeInstruction: string) => {
    deductCredits("AI_CREDITS", 200, `AI Revision: ${changeInstruction.slice(0, 40)}`);

    setState((prev) => ({
      ...prev,
      calendarItems: prev.calendarItems.map((item) => {
        if (item.id === id) {
          const newVersionNum = item.version + 1;
          let updatedCaption = item.caption;
          let updatedHook = item.hook;
          let updatedCta = item.cta;

          if (changeInstruction.toLowerCase().includes("whatsapp")) {
            updatedCta = "Connect instantly on WhatsApp for VIP booking.";
            updatedCaption += `\n\n📲 Direct WhatsApp: https://wa.me/919849012345`;
          }
          if (changeInstruction.toLowerCase().includes("hook")) {
            updatedHook = `🔥 Exclusive Preview: ${item.topic}`;
          }

          const newVersion = {
            versionNumber: newVersionNum,
            hook: updatedHook,
            caption: updatedCaption,
            cta: updatedCta,
            changeReason: `AI auto-revision based on: "${changeInstruction}"`,
            createdAt: new Date().toISOString(),
          };

          const comment = {
            id: generateId("comm"),
            authorName: "Reviewer (Client)",
            authorRole: "Client Owner",
            content: changeInstruction,
            createdAt: new Date().toISOString(),
            type: "CHANGE_REQUEST" as const,
          };

          return {
            ...item,
            version: newVersionNum,
            hook: updatedHook,
            caption: updatedCaption,
            cta: updatedCta,
            status: "REVIEW" as const,
            versionHistory: [...item.versionHistory, newVersion],
            approvalComments: [...(item.approvalComments || []), comment],
          };
        }
        return item;
      }),
    }));
  };

  const rescheduleItem = (id: string, newDate: string, newTime?: string) => {
    updateCalendarItem(id, {
      date: newDate,
      scheduledTime: newTime || "11:00 AM",
      status: "SCHEDULED",
    });
  };

  const bulkApproveItems = (ids: string[]) => {
    setState((prev) => ({
      ...prev,
      calendarItems: prev.calendarItems.map((item) =>
        ids.includes(item.id) ? { ...item, status: "APPROVED" as const } : item
      ),
    }));
  };

  const createVideoProject = (data: Partial<VideoProject>): VideoProject => {
    const proj: VideoProject = {
      id: generateId("vid"),
      brandId: state.currentBrandId,
      title: data.title || "Untitled Video Project",
      type: data.type || "REEL",
      aspectRatio: data.aspectRatio || "9:16",
      totalDurationSeconds: data.totalDurationSeconds || 30,
      status: "STORYBOARDED",
      renderProgress: 0,
      scenes: data.scenes || [],
      voiceId: data.voiceId || "voice_luxury_deep_en",
      voiceName: data.voiceName || "Aiden - Deep Cinematic Luxury",
      backgroundMusicTrack: data.backgroundMusicTrack || "Midnight Lounge",
      backgroundMusicVolume: data.backgroundMusicVolume || 0.2,
      motionSubtitlePreset: data.motionSubtitlePreset || "BOLD_CYBER",
      brandKitApplied: true,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      videoProjects: [proj, ...prev.videoProjects],
    }));

    return proj;
  };

  const regenerateScene = (projectId: string, sceneId: string, customPrompt?: string) => {
    deductCredits("AI_CREDITS", 300, `Regenerated Scene #${sceneId} in Video ${projectId}`);

    setState((prev) => ({
      ...prev,
      videoProjects: prev.videoProjects.map((proj) => {
        if (proj.id === projectId) {
          return {
            ...proj,
            scenes: proj.scenes.map((sc) => {
              if (sc.id === sceneId) {
                return {
                  ...sc,
                  visualPrompt: customPrompt || `Cinematic photorealistic 4K wide angle: ${sc.bRollKeyword} with dramatic lighting`,
                  voiceoverScript: sc.voiceoverScript + " (Enhanced)",
                  generatedImageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=1400&fit=crop&q=80",
                };
              }
              return sc;
            }),
          };
        }
        return proj;
      }),
    }));
  };

  const renderVideo = async (projectId: string): Promise<void> => {
    deductCredits("VIDEO_MINUTES", 1, `Rendered Video Project ${projectId}`);

    setState((prev) => ({
      ...prev,
      videoProjects: prev.videoProjects.map((p) =>
        p.id === projectId ? { ...p, status: "RENDERING", renderProgress: 15 } : p
      ),
    }));

    for (let progress = 30; progress <= 100; progress += 35) {
      await new Promise((r) => setTimeout(r, 400));
      setState((prev) => ({
        ...prev,
        videoProjects: prev.videoProjects.map((p) =>
          p.id === projectId ? { ...p, renderProgress: Math.min(progress, 100) } : p
        ),
      }));
    }

    setState((prev) => ({
      ...prev,
      videoProjects: prev.videoProjects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              status: "READY",
              renderProgress: 100,
              finalVideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
            }
          : p
      ),
    }));
  };

  const generateYouTubePackage = async (
    topic: string,
    mode: "PRESENTER_ASSISTED" | "FACELESS_AI" | "AI_AVATAR"
  ): Promise<YouTubeProductionPackage> => {
    deductCredits("AI_CREDITS", 2000, `Generated YouTube Studio Package: ${topic}`);

    const pack: YouTubeProductionPackage = {
      id: generateId("yt_pack"),
      brandId: state.currentBrandId,
      titleConcepts: [
        `Inside ${topic} (Full 4K Cinematic Tour)`,
        `Why Discerning Buyers Are Choosing ${topic}`,
        `The Architecture & Engineering of ${topic} Revealed`,
      ],
      selectedTitle: `Inside ${topic} (Full 4K Cinematic Tour)`,
      hookConcepts: [
        `Most homes in this category are just expensive. This one was engineered like a 5-star private eco-resort.`,
        `Would you believe this entire property produces more energy than it consumes?`,
        `Step behind the private gates of ${topic}.`,
      ],
      selectedHook: `Most homes in this category are just expensive. This one was engineered like a 5-star private eco-resort.`,
      contentGapAnalysis: `High search intent detected for ${topic} walkthroughs with low competition on ultra-high-definition 4K production.`,
      fullScriptAct1: `[Act 1: The Hook & Architectural Grandeur]\nWelcome to ${topic}. Today we take you on a complete private walkthrough...`,
      fullScriptAct2: `[Act 2: Interior Specifications & Biophilic Engineering]\nNotice the double-height cathedral ceiling and seamless indoor-outdoor water features...`,
      fullScriptAct3: `[Act 3: Rooftop Terrace, Private Pool & VIP Booking]\nHandover begins soon. Reserve your private helicopter inspection via the WhatsApp link below.`,
      timestamps: [
        { time: "00:00", chapterTitle: "The Architectural Vision" },
        { time: "02:15", chapterTitle: "Living Spaces & Italian Marble" },
        { time: "05:40", chapterTitle: "Private Waterfall Courtyard" },
        { time: "08:20", chapterTitle: "VIP Booking & Concierge" },
      ],
      bRollShots: [
        { timestamp: "00:30", shotDescription: "Drone fly-in at sunset", searchKeywords: "luxury real estate drone sunset" },
        { timestamp: "03:15", shotDescription: "Macro pan of marble textures", searchKeywords: "italian marble floor luxury" },
      ],
      seoDescription: `Full 4K Tour of ${topic}. Inquire via WhatsApp for private VIP viewings.`,
      tags: ["HouseTour", "LuxuryRealEstate", "Architecture", "4KTour"],
      pinnedComment: `✨ What is your favorite feature of this property? Comment below! WhatsApp Concierge: +91 98490 12345.`,
      communityPost: `We just published the full 4K tour of ${topic}! Watch now on our channel.`,
      thumbnailConcepts: [
        {
          conceptNumber: 1,
          headline: `INSIDE ${topic.toUpperCase()}`,
          layoutStyle: "Rule of Thirds with bold neon cyan text banner",
          backgroundPrompt: "Ultra-luxury modern interior with glowing twilight pool reflection",
          previewUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=450&fit=crop&q=80",
        },
      ],
      productionMode: mode,
    };

    setState((prev) => ({
      ...prev,
      youtubePackages: [pack, ...prev.youtubePackages],
    }));

    return pack;
  };

  const repurposeContent = async (sourceTitle: string): Promise<RepurposedPackage> => {
    deductCredits("AI_CREDITS", 2500, `1-to-N Repurposed Strategy: ${sourceTitle}`);

    const repurposed: RepurposedPackage = {
      sourceVideoTitle: sourceTitle,
      youtubeShorts: [
        {
          hook: "Most homes have ceilings. This one has a cathedral of light.",
          script: `30-second tour inside ${sourceTitle}...`,
          visualDesc: "Fast-paced montage with bass drops on each room transition.",
        },
        {
          hook: "Can a luxury home have zero electricity bills?",
          script: "Here is the solar roof engineering breakdown...",
          visualDesc: "Solar roof glide and smart dashboard.",
        },
      ],
      instagramReels: [
        {
          hook: "When your morning view looks like a Swiss 5-star resort.",
          script: `Step inside ${sourceTitle}.`,
          caption: `Your private sanctuary awaits. Tap link in bio for WhatsApp concierge.`,
          hashtags: ["#LuxuryLiving", "#Architecture", "#VividHomes"],
        },
      ],
      linkedInPosts: [
        {
          headline: `The Shift in Generational Wealth: Lessons from ${sourceTitle}`,
          body: `High-net-worth buyers are prioritizing biophilic wellness and energy independence over mere square footage...`,
        },
      ],
      facebookPosts: [
        {
          body: `Exclusive look inside ${sourceTitle}. Download our 4K Lookbook today.`,
          cta: "Download lookbook on WhatsApp",
        },
      ],
      carousel: {
        title: `6 Architectural Wonders of ${sourceTitle}`,
        slides: [
          { slideNumber: 1, headline: "6 Details of Greatness", body: "Swipe to explore.", visualPrompt: "Villa twilight" },
          { slideNumber: 2, headline: "Imported Italian Marble", body: "Bookmatched Carrara.", visualPrompt: "Marble close up" },
        ],
      },
      shortTweets: [
        `Most luxury homes are just big. A true sanctuary is quiet, energy-independent, and generational. 🏛️ #VividHomes`,
        `Experience the full 4K tour of ${sourceTitle} today! 📺`,
      ],
      emailNewsletter: {
        subject: `Private Lookbook: Inside ${sourceTitle}`,
        previewText: "Exclusive preview for verified investors.",
        body: `Dear Investor,\n\nWe are pleased to share the private architectural lookbook for ${sourceTitle}...\n\nWarm regards,\nVivid Real Estate Group`,
      },
      whatsappBroadcast: {
        message: `✨ *Private Invitation from Vivid Homes*\n\nExplore *${sourceTitle}*.\n\nTap below to chat with our Estate Director:`,
        ctaLink: "https://wa.me/919849012345",
      },
    };

    setState((prev) => ({
      ...prev,
      repurposedPackages: [repurposed, ...prev.repurposedPackages],
    }));

    return repurposed;
  };

  const connectSocialAccount = (platform: SocialPlatform) => {
    setState((prev) => ({
      ...prev,
      socialAccounts: prev.socialAccounts.map((acc) =>
        acc.platform === platform
          ? { ...acc, isConnected: true, lastSyncedAt: new Date().toISOString() }
          : acc
      ),
    }));
  };

  const publishPostNow = async (id: string): Promise<void> => {
    setState((prev) => ({
      ...prev,
      calendarItems: prev.calendarItems.map((item) =>
        item.id === id ? { ...item, status: "PUBLISHED" as const, publishedUrl: `https://${item.platform.toLowerCase()}.com/p/${generateId("post")}` } : item
      ),
    }));
  };

  const applyRecommendation = (recId: string) => {
    setState((prev) => ({
      ...prev,
      recommendations: prev.recommendations.map((r) =>
        r.id === recId ? { ...r, isApplied: true } : r
      ),
    }));
  };

  const createLead = (leadData: Omit<Lead, "id" | "createdAt">) => {
    const newLead: Lead = {
      ...leadData,
      id: generateId("lead"),
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      leads: [newLead, ...prev.leads],
    }));
  };

  const updateLeadStatus = (leadId: string, status: LeadStatus) => {
    setState((prev) => ({
      ...prev,
      leads: prev.leads.map((l) => (l.id === leadId ? { ...l, status } : l)),
    }));
  };

  const updateWhiteLabelConfig = (config: Partial<WhiteLabelConfig>) => {
    setState((prev) => ({
      ...prev,
      whiteLabelConfig: {
        ...prev.whiteLabelConfig,
        ...config,
      },
    }));
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        switchWorkspace,
        switchBrand,
        updateBrandBrain,
        calibrateVoice,
        uploadBrainDocument,
        createCampaign,
        updateCalendarItem,
        approveCalendarItem,
        rejectCalendarItem,
        requestChange,
        rescheduleItem,
        bulkApproveItems,
        createVideoProject,
        regenerateScene,
        renderVideo,
        generateYouTubePackage,
        repurposeContent,
        connectSocialAccount,
        publishPostNow,
        applyRecommendation,
        createLead,
        updateLeadStatus,
        updateWhiteLabelConfig,
        deductCredits,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

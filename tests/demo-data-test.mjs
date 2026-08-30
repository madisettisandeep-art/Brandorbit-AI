export const DEMO_ORGANIZATION = {
  id: "org_orbitmedia",
  name: "OrbitMedia Agency",
  slug: "orbit-media",
  mode: "AGENCY",
};

export const DEMO_WORKSPACES = [
  { id: "ws_vivid_homes", name: "Vivid Homes Hyderabad" },
  { id: "ws_zenith_tech", name: "Zenith Cloud AI" },
  { id: "ws_aura_couture", name: "Aura Luxury Couture" },
];

export const DEMO_BRAND = {
  id: "brand_vivid_homes",
  workspaceId: "ws_vivid_homes",
  organizationId: "org_orbitmedia",
  name: "VIVID HOMES",
};

export const DEMO_BRAND_BRAIN = {
  id: "brain_vivid_homes",
  indexedVectorCount: 70,
  documents: [{ id: "doc_1" }, { id: "doc_2" }],
  approvedClaims: ["100% IGBC Platinum Green Certified Homes"],
  restrictedClaims: ["Guaranteed 50% ROI in 12 months"],
  calibratedStyle: "Luxury",
};

export const DEMO_CAMPAIGN = {
  id: "camp_jubilee_enclave",
  strategy: {
    contentPillars: [
      { name: "Architectural Grandeur", percentage: 35 },
      { name: "Sustainability", percentage: 25 },
      { name: "Exclusivity", percentage: 20 },
      { name: "Investor Advisory", percentage: 20 },
    ],
  },
};

export const DEMO_CALENDAR_ITEMS = [
  { id: "p1", platform: "Instagram", status: "SCHEDULED" },
  { id: "p2", platform: "YouTube", status: "APPROVED" },
  { id: "p3", platform: "LinkedIn", status: "REVIEW" },
  { id: "p4", platform: "Instagram", status: "DRAFT" },
  { id: "p5", platform: "YouTube", status: "REVIEW" },
];

export const DEMO_VIDEO_PROJECT = {
  id: "vid_1",
  aspectRatio: "9:16",
  scenes: [
    { sceneNumber: 1, durationSeconds: 6, voiceoverScript: "Intro", onScreenSubtitle: "TEXT 1", transitionType: "ZOOM" },
    { sceneNumber: 2, durationSeconds: 8, voiceoverScript: "Ceiling", onScreenSubtitle: "TEXT 2", transitionType: "SLIDE" },
    { sceneNumber: 3, durationSeconds: 8, voiceoverScript: "Pool", onScreenSubtitle: "TEXT 3", transitionType: "FADE" },
    { sceneNumber: 4, durationSeconds: 8, voiceoverScript: "Solar", onScreenSubtitle: "TEXT 4", transitionType: "CUT" },
    { sceneNumber: 5, durationSeconds: 8, voiceoverScript: "CTA", onScreenSubtitle: "TEXT 5", transitionType: "ZOOM" },
  ],
};

export const DEMO_YOUTUBE_PACKAGE = {
  id: "yt_pack_1",
  fullScriptAct1: "Welcome to Jubilee Enclave...",
  timestamps: [
    { time: "00:00", chapterTitle: "Vision" },
    { time: "01:30", chapterTitle: "Living" },
    { time: "04:15", chapterTitle: "Kitchen" },
    { time: "07:00", chapterTitle: "Pool" },
    { time: "09:45", chapterTitle: "Lounge" },
  ],
  thumbnailConcepts: [
    { conceptNumber: 1, headline: "INSIDE ₹15 CR VILLA" },
    { conceptNumber: 2, headline: "MOST LUXURIOUS HOME?" },
    { conceptNumber: 3, headline: "30-FT CEILINGS" },
  ],
};

export const DEMO_REPURPOSED_PACKAGE = {
  youtubeShorts: [{}, {}, {}, {}, {}],
  instagramReels: [{}, {}, {}, {}, {}],
  linkedInPosts: [{}, {}, {}],
  shortTweets: Array(10).fill({}),
};

export const DEMO_CREDIT_WALLET = {
  aiCredits: 85400,
  videoMinutes: 185,
};

export const DEMO_CREDIT_LEDGER = [
  { id: "l1", walletType: "AI_CREDITS", amount: -1200, balanceAfter: 85400 },
  { id: "l2", walletType: "VIDEO_MINUTES", amount: -2, balanceAfter: 185 },
  { id: "l3", walletType: "AI_CREDITS", amount: 100000, balanceAfter: 86600 },
];

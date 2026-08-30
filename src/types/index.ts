// ============================================================
// BRANDORBIT AI - CORE TYPE SYSTEM & ARCHITECTURE
// ============================================================

export type CommercialMode = "DIRECT" | "AGENCY" | "WHITE_LABEL";

export type UserRole =
  // Platform
  | "SUPER_ADMIN"
  | "PLATFORM_ADMIN"
  | "SUPPORT_ADMIN"
  | "FINANCE_ADMIN"
  // Agency
  | "AGENCY_OWNER"
  | "AGENCY_ADMIN"
  | "MARKETING_MANAGER"
  | "CONTENT_MANAGER"
  | "VIDEO_EDITOR"
  | "BILLING_MANAGER"
  // Client
  | "CLIENT_OWNER"
  | "CLIENT_MARKETING_MANAGER"
  | "CONTENT_CREATOR"
  | "REVIEWER"
  | "VIEWER";

export interface Organization {
  id: string;
  name: string;
  slug: string;
  mode: CommercialMode;
  logoUrl?: string;
  planId: string;
  createdAt: string;
  updatedAt: string;
  whiteLabelConfig?: WhiteLabelConfig;
}

export interface Workspace {
  id: string;
  organizationId: string;
  name: string;
  slug: string;
  isClientWorkspace: boolean;
  clientName?: string;
  clientEmail?: string;
  clientContact?: string;
  createdAt: string;
  brandIds: string[];
}

export interface Brand {
  id: string;
  workspaceId: string;
  organizationId: string;
  name: string;
  tagline?: string;
  industry: string;
  website: string;
  location: string;
  logoUrl: string;
  brandColors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  brainId: string;
  createdAt: string;
}

// ============================================================
// BRAND BRAIN & VECTOR KNOWLEDGE
// ============================================================

export type VoiceTone =
  | "Professional"
  | "Friendly"
  | "Bold"
  | "Luxury"
  | "Educational"
  | "Conversational"
  | "Corporate"
  | "Inspirational"
  | "Humorous";

export interface BrandBrainDocument {
  id: string;
  brandId: string;
  fileName: string;
  fileType: "PDF" | "DOCX" | "TXT" | "CSV" | "IMAGE" | "AUDIO";
  fileSize: number;
  uploadedAt: string;
  status: "INDEXED" | "PROCESSING" | "FAILED";
  extractedTokens: number;
  vectorChunksCount: number;
  summary: string;
}

export interface BrandBrain {
  id: string;
  brandId: string;
  companyDescription: string;
  productsAndServices: string[];
  targetAudience: string;
  customerPersonas: {
    name: string;
    role: string;
    painPoints: string[];
    motivations: string[];
  }[];
  brandValues: string[];
  toneOfVoice: VoiceTone[];
  calibratedStyle: VoiceTone;
  customToneInstructions: string;
  preferredVocabulary: string[];
  forbiddenVocabulary: string[];
  approvedClaims: string[];
  restrictedClaims: string[];
  faqs: { question: string; answer: string }[];
  testimonials: { client: string; quote: string; result: string }[];
  competitors: string[];
  offers: string[];
  ctas: string[];
  documents: BrandBrainDocument[];
  indexedVectorCount: number;
  lastUpdated: string;
}

// ============================================================
// 22 AI AGENTS ORCHESTRATION
// ============================================================

export type AgentRoleType =
  | "MARKETING_DIRECTOR"
  | "BRAND_BRAIN_AGENT"
  | "RESEARCH_AGENT"
  | "AUDIENCE_INTELLIGENCE"
  | "MARKETING_STRATEGIST"
  | "CONTENT_STRATEGIST"
  | "COPYWRITING_AGENT"
  | "SOCIAL_MEDIA_AGENT"
  | "YOUTUBE_STRATEGIST"
  | "YOUTUBE_SCRIPT_AGENT"
  | "SHORT_VIDEO_AGENT"
  | "CREATIVE_DIRECTOR"
  | "VIDEO_PRODUCTION_AGENT"
  | "VOICEOVER_AGENT"
  | "THUMBNAIL_AGENT"
  | "REPURPOSING_AGENT"
  | "APPROVAL_AGENT"
  | "PUBLISHING_AGENT"
  | "ENGAGEMENT_AGENT"
  | "ANALYTICS_AGENT"
  | "OPTIMIZATION_AGENT"
  | "LEAD_INTELLIGENCE"
  | "WEEKLY_REPORT_AGENT";

export interface AIAgent {
  id: string;
  name: string;
  role: AgentRoleType;
  description: string;
  avatar: string;
  status: "IDLE" | "ACTIVE" | "THINKING" | "EXECUTING";
  lastAction?: string;
  confidenceScore: number;
}

// ============================================================
// CAMPAIGNS & 10-STEP WIZARD
// ============================================================

export type CampaignGoal =
  | "Lead Generation"
  | "Brand Awareness"
  | "Product Launch"
  | "Service Promotion"
  | "YouTube Growth"
  | "Subscriber Growth"
  | "Website Traffic"
  | "WhatsApp Enquiries"
  | "Appointment Bookings"
  | "Event Promotion"
  | "Property Promotion"
  | "Personal Brand Growth";

export type SocialPlatform =
  | "Instagram"
  | "Facebook"
  | "YouTube"
  | "LinkedIn"
  | "TikTok"
  | "X";

export type ContentLanguage = "English" | "Telugu" | "Hindi";

export interface CampaignWizardState {
  name: string;
  goal: CampaignGoal;
  targetAudience: string;
  location: string;
  offer: string;
  cta: string;
  durationDays: 7 | 14 | 30 | 90;
  platforms: SocialPlatform[];
  languages: ContentLanguage[];
}

export interface MarketingStrategy {
  audienceSegments: string[];
  customerPainPoints: string[];
  contentPillars: {
    name: string;
    percentage: number;
    description: string;
  }[];
  campaignThemes: string[];
  weeklyThemes: { week: number; theme: string; focus: string }[];
  platformStrategy: { platform: SocialPlatform; frequency: string; format: string }[];
  funnelStrategy: { topOfFunnel: string; middleOfFunnel: string; bottomOfFunnel: string };
  ctaStrategy: string;
  leadMagnet: string;
  contentMix: { educational: number; promotional: number; entertainment: number; socialProof: number };
  kpis: { metric: string; target: string }[];
  strategicReasoning: string;
}

export interface Campaign {
  id: string;
  brandId: string;
  workspaceId: string;
  name: string;
  goal: CampaignGoal;
  targetAudience: string;
  location: string;
  offer: string;
  cta: string;
  durationDays: number;
  startDate: string;
  endDate: string;
  platforms: SocialPlatform[];
  languages: ContentLanguage[];
  strategy: MarketingStrategy;
  status: "ACTIVE" | "PLANNING" | "COMPLETED" | "PAUSED";
  budget?: number;
  totalPosts: number;
  publishedPosts: number;
  leadsGenerated: number;
}

// ============================================================
// CONTENT CALENDAR & ASSETS
// ============================================================

export type ContentStatus =
  | "DRAFT"
  | "REVIEW"
  | "REVISION"
  | "APPROVED"
  | "SCHEDULED"
  | "PUBLISHED"
  | "FAILED";

export type ContentType =
  | "SOCIAL_POST"
  | "CAROUSEL"
  | "STORY"
  | "REEL"
  | "YOUTUBE_SHORT"
  | "YOUTUBE_LONG"
  | "NEWSLETTER"
  | "COMMUNITY_POST";

export interface CarouselSlide {
  slideNumber: number;
  headline: string;
  body: string;
  visualPrompt: string;
  imageUrl?: string;
}

export interface ContentAsset {
  id: string;
  campaignId: string;
  brandId: string;
  workspaceId: string;
  date: string;
  scheduledTime?: string;
  platform: SocialPlatform;
  contentType: ContentType;
  contentPillar: string;
  topic: string;
  hook: string;
  objective: string;
  cta: string;
  language: ContentLanguage;
  status: ContentStatus;
  caption: string;
  hashtags: string[];
  visualUrl?: string;
  videoUrl?: string;
  carouselSlides?: CarouselSlide[];
  script?: string;
  version: number;
  versionHistory: ContentVersion[];
  approvalComments?: ApprovalComment[];
  riskChecked: boolean;
  requiresVerification: boolean;
  publishedUrl?: string;
  metrics?: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
    clicks: number;
    leads: number;
  };
}

export interface ContentVersion {
  versionNumber: number;
  caption: string;
  hook: string;
  cta: string;
  visualPrompt?: string;
  createdAt: string;
  changeReason?: string;
}

export interface ApprovalComment {
  id: string;
  authorName: string;
  authorRole: string;
  content: string;
  createdAt: string;
  type: "COMMENT" | "CHANGE_REQUEST" | "APPROVAL" | "REJECTION";
}

// ============================================================
// VIDEO ENGINE & STORYBOARD PIPELINE
// ============================================================

export interface VideoScene {
  id: string;
  sceneNumber: number;
  durationSeconds: number;
  visualPrompt: string;
  generatedImageUrl?: string;
  customerFootageUrl?: string;
  voiceoverScript: string;
  voiceoverAudioUrl?: string;
  onScreenSubtitle: string;
  bRollKeyword: string;
  transitionType: "FADE" | "SLIDE" | "ZOOM" | "CUT";
  isRegenerating?: boolean;
}

export interface VideoProject {
  id: string;
  brandId: string;
  campaignId?: string;
  title: string;
  type: "REEL" | "YOUTUBE_SHORT" | "YOUTUBE_LONG" | "FACELESS_AI";
  aspectRatio: "9:16" | "1:1" | "16:9";
  totalDurationSeconds: number;
  status: "DRAFT" | "STORYBOARDED" | "RENDERING" | "READY" | "FAILED";
  renderProgress: number; // 0 - 100
  scenes: VideoScene[];
  voiceId: string;
  voiceName: string;
  backgroundMusicTrack: string;
  backgroundMusicVolume: number;
  motionSubtitlePreset: "KARAOKE_POP" | "CLEAN_MINIMAL" | "BOLD_CYBER" | "ELEGANT_FADE";
  brandKitApplied: boolean;
  watermarkUrl?: string;
  finalVideoUrl?: string;
  thumbnailUrl?: string;
  createdAt: string;
}

// ============================================================
// YOUTUBE STUDIO & THUMBNAILS
// ============================================================

export interface YouTubeProductionPackage {
  id: string;
  brandId: string;
  titleConcepts: string[];
  selectedTitle: string;
  hookConcepts: string[];
  selectedHook: string;
  contentGapAnalysis: string;
  fullScriptAct1: string;
  fullScriptAct2: string;
  fullScriptAct3: string;
  timestamps: { time: string; chapterTitle: string }[];
  bRollShots: { timestamp: string; shotDescription: string; searchKeywords: string }[];
  seoDescription: string;
  tags: string[];
  pinnedComment: string;
  communityPost: string;
  thumbnailConcepts: {
    conceptNumber: number;
    headline: string;
    layoutStyle: string;
    backgroundPrompt: string;
    previewUrl?: string;
  }[];
  productionMode: "PRESENTER_ASSISTED" | "FACELESS_AI" | "AI_AVATAR";
  videoProjectId?: string;
}

// ============================================================
// REPURPOSING ENGINE
// ============================================================

export interface RepurposedPackage {
  sourceVideoTitle: string;
  youtubeShorts: { hook: string; script: string; visualDesc: string }[];
  instagramReels: { hook: string; script: string; caption: string; hashtags: string[] }[];
  linkedInPosts: { headline: string; body: string; carouselOutline?: string[] }[];
  facebookPosts: { body: string; cta: string }[];
  carousel: { title: string; slides: CarouselSlide[] };
  shortTweets: string[];
  emailNewsletter: { subject: string; previewText: string; body: string };
  whatsappBroadcast: { message: string; ctaLink: string };
}

// ============================================================
// SOCIAL PUBLISHING & PLATFORM ADAPTERS
// ============================================================

export interface SocialAccountConnection {
  id: string;
  brandId: string;
  platform: SocialPlatform;
  accountName: string;
  accountId: string;
  avatarUrl: string;
  isConnected: boolean;
  tokenExpiresAt: string;
  scope: string[];
  lastSyncedAt: string;
}

export interface PublishingJob {
  id: string;
  contentAssetId: string;
  brandId: string;
  platform: SocialPlatform;
  scheduledFor: string;
  status: "QUEUED" | "PROCESSING" | "PUBLISHED" | "FAILED" | "CANCELLED";
  idempotencyKey: string;
  retryCount: number;
  errorMessage?: string;
  publishedUrl?: string;
}

// ============================================================
// UNIFIED ANALYTICS & CLOSED-LOOP OPTIMIZATION
// ============================================================

export interface PlatformMetricOverview {
  platform: SocialPlatform;
  reach: number;
  views: number;
  engagementRate: number;
  likes: number;
  comments: number;
  shares: number;
  followersGrowth: number;
}

export interface YouTubeAnalyticsDetail {
  totalViews: number;
  watchTimeHours: number;
  avgViewDuration: string;
  retentionPercentAt30s: number;
  subscribersGained: number;
  impressions: number;
  ctrPercent: number;
  topVideos: { title: string; views: number; watchTime: string; ctr: number }[];
  retentionCurvePoints: { percent: number; seconds: number }[];
}

export interface AIOptimizationRecommendation {
  id: string;
  brandId: string;
  category: "CONTENT" | "HOOK" | "TIMING" | "VIDEO_FORMAT" | "CTA";
  insight: string;
  actionableRecommendation: string;
  impactPotential: "HIGH" | "MEDIUM" | "MASSIVE";
  createdAt: string;
  isApplied: boolean;
}

// ============================================================
// SIMPLE CRM & LEAD TRACKING
// ============================================================

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "PROPOSAL"
  | "WON"
  | "LOST";

export interface Lead {
  id: string;
  brandId: string;
  workspaceId: string;
  name: string;
  phone: string;
  email: string;
  company?: string;
  source: string;
  platform: SocialPlatform;
  campaignName: string;
  contentTopic: string;
  status: LeadStatus;
  dealValue?: number;
  notes: string;
  followUpDate?: string;
  utmSource?: string;
  utmCampaign?: string;
  whatsAppClickUrl?: string;
  createdAt: string;
}

// ============================================================
// MEDIA ASSET LIBRARY
// ============================================================

export interface MediaAsset {
  id: string;
  brandId: string;
  folder:
    | "Logos"
    | "Product Images"
    | "Videos"
    | "Photos"
    | "Documents"
    | "Generated Images"
    | "Generated Videos"
    | "Thumbnails"
    | "Audio"
    | "Brand Templates";
  fileName: string;
  fileUrl: string;
  fileSize: number;
  tags: string[];
  dimensions?: string;
  uploadedAt: string;
}

// ============================================================
// AGENCY & WHITE-LABEL CONFIGURATION
// ============================================================

export interface WhiteLabelConfig {
  id: string;
  organizationId: string;
  platformName: string;
  customDomain?: string;
  isDomainVerified: boolean;
  logoUrl: string;
  faviconUrl: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  loginBackgroundUrl?: string;
  emailSender: string;
  supportEmail: string;
  supportUrl: string;
  privacyUrl: string;
  termsUrl: string;
  reportLogoUrl: string;
  videoWatermarkUrl?: string;
  videoIntroUrl?: string;
  videoOutroUrl?: string;
  hideBrandOrbitAttribution: boolean;
}

// ============================================================
// BILLING, PLANS & IMMUTABLE CREDIT WALLETS
// ============================================================

export interface CreditWallet {
  organizationId: string;
  aiCredits: number;
  creativeCredits: number;
  videoMinutes: number;
  updatedAt: string;
}

export interface CreditLedgerEntry {
  id: string;
  organizationId: string;
  walletType: "AI_CREDITS" | "CREATIVE_CREDITS" | "VIDEO_MINUTES";
  amount: number; // Positive for top-up, negative for deduction
  balanceAfter: number;
  reason: string;
  referenceId?: string; // Campaign ID, Video Project ID, etc.
  timestamp: string;
}

export interface SubscriptionPlan {
  id: string;
  tier:
    | "STARTER"
    | "GROWTH"
    | "PRO"
    | "AGENCY_STARTER"
    | "AGENCY_GROWTH"
    | "AGENCY_PRO"
    | "WHITE_LABEL_PRO"
    | "ENTERPRISE";
  name: string;
  monthlyPriceUSD: number;
  monthlyPriceINR: number;
  clientLimit: number;
  aiCreditsMonthly: number;
  creativeCreditsMonthly: number;
  videoMinutesMonthly: number;
  customDomainAllowed: boolean;
  whiteLabelAllowed: boolean;
  features: string[];
}

import {
  Organization,
  Workspace,
  Brand,
  BrandBrain,
  AIAgent,
  Campaign,
  ContentAsset,
  VideoProject,
  YouTubeProductionPackage,
  SocialAccountConnection,
  Lead,
  AIOptimizationRecommendation,
  WhiteLabelConfig,
  CreditWallet,
  CreditLedgerEntry,
  RepurposedPackage,
} from "@/types";
import {
  DEMO_ORGANIZATION,
  DEMO_WORKSPACES,
  DEMO_BRAND,
  DEMO_BRAND_BRAIN,
  DEMO_AGENTS,
  DEMO_CAMPAIGN,
  DEMO_CALENDAR_ITEMS,
  DEMO_VIDEO_PROJECT,
  DEMO_YOUTUBE_PACKAGE,
  DEMO_SOCIAL_ACCOUNTS,
  DEMO_LEADS,
  DEMO_AI_RECOMMENDATIONS,
  DEMO_WHITE_LABEL_CONFIG,
  DEMO_CREDIT_WALLET,
  DEMO_CREDIT_LEDGER,
  DEMO_REPURPOSED_PACKAGE,
} from "./demo-data";

export interface AppState {
  organization: Organization;
  workspaces: Workspace[];
  currentWorkspaceId: string;
  brands: Brand[];
  currentBrandId: string;
  brandBrain: BrandBrain;
  agents: AIAgent[];
  campaigns: Campaign[];
  calendarItems: ContentAsset[];
  videoProjects: VideoProject[];
  youtubePackages: YouTubeProductionPackage[];
  socialAccounts: SocialAccountConnection[];
  leads: Lead[];
  recommendations: AIOptimizationRecommendation[];
  whiteLabelConfig: WhiteLabelConfig;
  creditWallet: CreditWallet;
  creditLedger: CreditLedgerEntry[];
  repurposedPackages: RepurposedPackage[];
}

const STORAGE_KEY = "brandorbit_ai_state_v1";

export function getInitialState(): AppState {
  if (typeof window === "undefined") {
    return {
      organization: DEMO_ORGANIZATION,
      workspaces: DEMO_WORKSPACES,
      currentWorkspaceId: DEMO_WORKSPACES[0].id,
      brands: [DEMO_BRAND],
      currentBrandId: DEMO_BRAND.id,
      brandBrain: DEMO_BRAND_BRAIN,
      agents: DEMO_AGENTS,
      campaigns: [DEMO_CAMPAIGN],
      calendarItems: DEMO_CALENDAR_ITEMS,
      videoProjects: [DEMO_VIDEO_PROJECT],
      youtubePackages: [DEMO_YOUTUBE_PACKAGE],
      socialAccounts: DEMO_SOCIAL_ACCOUNTS,
      leads: DEMO_LEADS,
      recommendations: DEMO_AI_RECOMMENDATIONS,
      whiteLabelConfig: DEMO_WHITE_LABEL_CONFIG,
      creditWallet: DEMO_CREDIT_WALLET,
      creditLedger: DEMO_CREDIT_LEDGER,
      repurposedPackages: [DEMO_REPURPOSED_PACKAGE],
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error("Failed to parse stored state:", err);
  }

  const defaultState: AppState = {
    organization: DEMO_ORGANIZATION,
    workspaces: DEMO_WORKSPACES,
    currentWorkspaceId: DEMO_WORKSPACES[0].id,
    brands: [DEMO_BRAND],
    currentBrandId: DEMO_BRAND.id,
    brandBrain: DEMO_BRAND_BRAIN,
    agents: DEMO_AGENTS,
    campaigns: [DEMO_CAMPAIGN],
    calendarItems: DEMO_CALENDAR_ITEMS,
    videoProjects: [DEMO_VIDEO_PROJECT],
    youtubePackages: [DEMO_YOUTUBE_PACKAGE],
    socialAccounts: DEMO_SOCIAL_ACCOUNTS,
    leads: DEMO_LEADS,
    recommendations: DEMO_AI_RECOMMENDATIONS,
    whiteLabelConfig: DEMO_WHITE_LABEL_CONFIG,
    creditWallet: DEMO_CREDIT_WALLET,
    creditLedger: DEMO_CREDIT_LEDGER,
    repurposedPackages: [DEMO_REPURPOSED_PACKAGE],
  };

  saveState(defaultState);
  return defaultState;
}

export function saveState(state: AppState) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error("Failed to save state:", err);
    }
  }
}

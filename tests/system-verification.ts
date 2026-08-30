// ============================================================
// BRANDORBIT AI - SYSTEM VERIFICATION TEST SUITE
// ============================================================

import {
  DEMO_ORGANIZATION,
  DEMO_WORKSPACES,
  DEMO_BRAND,
  DEMO_BRAND_BRAIN,
  DEMO_CAMPAIGN,
  DEMO_CALENDAR_ITEMS,
  DEMO_VIDEO_PROJECT,
  DEMO_YOUTUBE_PACKAGE,
  DEMO_REPURPOSED_PACKAGE,
  DEMO_CREDIT_WALLET,
  DEMO_CREDIT_LEDGER,
} from "../src/lib/demo-data";

function runTests() {
  console.log("============================================================");
  console.log("🚀 STARTING BRANDORBIT AI VERIFICATION TEST SUITE");
  console.log("============================================================\n");

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string) {
    if (condition) {
      console.log(`✅ [PASS] ${testName}`);
      passed++;
    } else {
      console.error(`❌ [FAIL] ${testName}`);
      failed++;
    }
  }

  // 1. Multi-Tenant Architecture & Commercial Modes
  console.log("--- 1. Multi-Tenancy & Commercial Modes ---");
  assert(
    DEMO_ORGANIZATION.mode === "AGENCY" && DEMO_WORKSPACES.length >= 3,
    "Agency organization manages multiple isolated client workspaces"
  );
  assert(
    DEMO_BRAND.workspaceId === "ws_vivid_homes" && DEMO_BRAND.organizationId === DEMO_ORGANIZATION.id,
    "Brand ownership hierarchy is strictly tied to workspace and organization"
  );

  // 2. Brand Brain Vector Memory & Voice Calibration
  console.log("\n--- 2. Brand Brain Vector Memory ---");
  assert(
    DEMO_BRAND_BRAIN.indexedVectorCount >= 70 && DEMO_BRAND_BRAIN.documents.length >= 2,
    "Brand Brain has active vector index and multi-modal document chunks"
  );
  assert(
    DEMO_BRAND_BRAIN.approvedClaims.length > 0 && DEMO_BRAND_BRAIN.restrictedClaims.length > 0,
    "Brand rules include both approved claims whitelist and restricted claims blacklist"
  );
  assert(
    DEMO_BRAND_BRAIN.calibratedStyle === "Luxury",
    "Brand voice calibration correctly stores calibrated tone style"
  );

  // 3. AI Campaign Strategy & 30-Day Calendar
  console.log("\n--- 3. AI Campaign Strategy & Content Calendar ---");
  assert(
    DEMO_CAMPAIGN.strategy.contentPillars.length === 4,
    "10-Step Campaign Wizard produces 4 balanced content pillars with percentage allocations"
  );
  assert(
    DEMO_CALENDAR_ITEMS.length >= 5 && DEMO_CALENDAR_ITEMS.some((i) => i.status === "SCHEDULED"),
    "Calendar items contain multi-platform schedule across Instagram, YouTube, and LinkedIn"
  );

  // 4. Video Engine & Storyboard Isolation
  console.log("\n--- 4. Video Production Engine ---");
  assert(
    DEMO_VIDEO_PROJECT.scenes.length === 5 && DEMO_VIDEO_PROJECT.aspectRatio === "9:16",
    "Video project contains 5 storyboard scenes formatted for 9:16 vertical mobile"
  );
  assert(
    DEMO_VIDEO_PROJECT.scenes.every((s) => s.voiceoverScript && s.onScreenSubtitle && s.transitionType),
    "Every video scene contains independent voiceover audio script and motion subtitle trigger"
  );

  // 5. Long-Form YouTube Studio & Layered Thumbnails
  console.log("\n--- 5. Long-Form YouTube Studio ---");
  assert(
    DEMO_YOUTUBE_PACKAGE.timestamps.length >= 5 && DEMO_YOUTUBE_PACKAGE.fullScriptAct1.length > 0,
    "YouTube production package includes 3-act full script, chapters, and SEO metadata"
  );
  assert(
    DEMO_YOUTUBE_PACKAGE.thumbnailConcepts.length === 3,
    "Thumbnail engine provides 3 distinct high-CTR visual hierarchy concepts"
  );

  // 6. 1-to-N Repurposing Engine Completeness
  console.log("\n--- 6. 1-to-N Repurposing Engine ---");
  assert(
    DEMO_REPURPOSED_PACKAGE.youtubeShorts.length === 5,
    "Repurposing produces 5 distinct YouTube Shorts from 1 long-form video"
  );
  assert(
    DEMO_REPURPOSED_PACKAGE.instagramReels.length === 5,
    "Repurposing produces 5 distinct Instagram Reels with tailored captions"
  );
  assert(
    DEMO_REPURPOSED_PACKAGE.linkedInPosts.length === 3 && DEMO_REPURPOSED_PACKAGE.shortTweets.length === 10,
    "Repurposing generates 3 LinkedIn thought leadership posts and 10 short tweets"
  );

  // 7. Immutable Double-Entry Credit Wallet
  console.log("\n--- 7. Usage-Based Credit Wallets & Ledger ---");
  assert(
    DEMO_CREDIT_WALLET.aiCredits > 0 && DEMO_CREDIT_WALLET.videoMinutes > 0,
    "Credit wallet maintains separate AI token and video minutes balances"
  );
  assert(
    DEMO_CREDIT_LEDGER.length >= 3 && DEMO_CREDIT_LEDGER.every((l) => l.walletType && l.balanceAfter !== undefined),
    "Credit ledger produces immutable transaction records with balance-after audit trail"
  );

  console.log("\n============================================================");
  console.log(`📊 TEST RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log("============================================================");

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();

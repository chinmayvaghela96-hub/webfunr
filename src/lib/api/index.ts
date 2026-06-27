// ──────────────────────────────────────────────
// WebFurn — API Barrel Export
// ──────────────────────────────────────────────
//
// Single import point for all API services:
//
//   import { fetchProducts, generateDesignBrief, submitRoomScan } from "@/lib/api";
//

export { API_BASE_URL, IS_BACKEND_CONNECTED, ApiError, apiFetch } from "./client";
export { fetchProducts } from "./products";
export type { GenerateDesignBriefRequest } from "./design-briefs";
export { generateDesignBrief } from "./design-briefs";
export type { ScanAnalyzeResponse, SubmitScanParams } from "./rooms";
export { submitRoomScan } from "./rooms";

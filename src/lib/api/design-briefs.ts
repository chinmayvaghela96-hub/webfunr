// ──────────────────────────────────────────────
// WebFurn — Design Brief Service
// ──────────────────────────────────────────────
//
// POST /api/v1/ai/design-brief
//

import type { AIDesignBrief, RoomType, DesignStyle } from "@/lib/types";
import { apiFetch, IS_BACKEND_CONNECTED } from "./client";
import { MOCK_DESIGN_BRIEF } from "@/lib/mock-data";

/** Request body for the design-brief endpoint */
export interface GenerateDesignBriefRequest {
  room_type: RoomType;
  room_size: number;
  style: DesignStyle;
  budget: number;
  currency: string;
  location?: string;
  household_needs?: string;
  must_haves?: string[];
  avoid?: string[];
  constraints?: string;
}

/** POST /ai/design-brief — Generate an AI design brief */
export async function generateDesignBrief(
  params: GenerateDesignBriefRequest,
): Promise<AIDesignBrief> {
  if (!IS_BACKEND_CONNECTED) {
    // Return mock brief with requested overrides
    return {
      ...MOCK_DESIGN_BRIEF,
      id: `brief-${Date.now()}`,
      roomType: params.room_type,
      style: params.style,
      estimatedBudget: params.budget,
      currency: params.currency,
    };
  }

  return apiFetch<AIDesignBrief>("/ai/design-brief", {
    method: "POST",
    body: JSON.stringify(params),
  });
}

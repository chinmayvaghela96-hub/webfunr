// ──────────────────────────────────────────────
// WebFurn — Room 3D Scan Service
// ──────────────────────────────────────────────
//
// POST /api/v1/room3d/scans/analyze
//   multipart/form-data
//

import type { RoomType, DesignStyle } from "@/lib/types";
import { API_BASE_URL, IS_BACKEND_CONNECTED, ApiError } from "./client";
import { MOCK_ROOM_3D } from "@/lib/mock-data";

/** Response shape from the scan/analyze endpoint */
export interface ScanAnalyzeResponse {
  roomId: string;
  status: string;
  [key: string]: unknown; // backend may return additional fields
}

/** Parameters for submitting a room scan */
export interface SubmitScanParams {
  files: File[];
  room_type: RoomType;
  style: DesignStyle;
  budget: number;
  currency: string;
}

/**
 * POST /room3d/scans/analyze
 *
 * Uploads room images with metadata for 3D scan processing.
 * Uses multipart/form-data — Content-Type header is set
 * automatically by the browser for FormData bodies.
 */
export async function submitRoomScan(
  params: SubmitScanParams,
): Promise<ScanAnalyzeResponse> {
  if (!IS_BACKEND_CONNECTED) {
    // Simulate scan response
    return {
      roomId: MOCK_ROOM_3D.id,
      status: "completed",
    };
  }

  const formData = new FormData();
  params.files.forEach((file) => formData.append("files", file));
  formData.append("room_type", params.room_type);
  formData.append("style", params.style);
  formData.append("budget", String(params.budget));
  formData.append("currency", params.currency);

  const url = `${API_BASE_URL}/room3d/scans/analyze`;

  const response = await fetch(url, {
    method: "POST",
    body: formData,
    // No Content-Type header — browser sets it with boundary for FormData
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new ApiError(response.status, response.statusText, body || undefined);
  }

  return response.json() as Promise<ScanAnalyzeResponse>;
}

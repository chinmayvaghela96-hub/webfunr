// ──────────────────────────────────────────────
// WebFurn — Product Service
// ──────────────────────────────────────────────
//
// GET /api/v1/catalog/products
//   Query params: ?room_type=&category=
//

import type { Product } from "@/lib/types";
import { apiFetch, IS_BACKEND_CONNECTED } from "./client";
import { PRODUCTS } from "@/lib/mock-data";

interface FetchProductsParams {
  roomType?: string;
  category?: string;
}

/** GET /catalog/products — Fetch products with optional filters */
export async function fetchProducts(
  params: FetchProductsParams = {},
): Promise<Product[]> {
  if (!IS_BACKEND_CONNECTED) {
    // Apply filters against mock data
    let result = PRODUCTS;
    if (params.category) {
      result = result.filter((p) => p.category === params.category);
    }
    return result;
  }

  const query = new URLSearchParams();
  if (params.roomType) query.set("room_type", params.roomType);
  if (params.category) query.set("category", params.category);

  const qs = query.toString();
  return apiFetch<Product[]>(`/catalog/products${qs ? `?${qs}` : ""}`);
}

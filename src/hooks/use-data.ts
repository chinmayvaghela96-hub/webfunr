"use client";

// ──────────────────────────────────────────────
// WebFurn — Data Fetching Hooks
// ──────────────────────────────────────────────
//
// Custom hooks wrapping the real backend endpoints.
//

import { useState, useEffect, useCallback } from "react";
import type { Product, AIDesignBrief } from "@/lib/types";
import { fetchProducts } from "@/lib/api";
import { generateDesignBrief } from "@/lib/api";
import type { GenerateDesignBriefRequest, ScanAnalyzeResponse, SubmitScanParams } from "@/lib/api";
import { submitRoomScan } from "@/lib/api";

// ── Generic async state ──

interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

function useAsync<T>(fetcher: () => Promise<T>): AsyncState<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(() => {
    setIsLoading(true);
    setError(null);
    fetcher()
      .then(setData)
      .catch((err: Error) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [fetcher]);

  useEffect(() => {
    execute();
  }, [execute]);

  return { data, isLoading, error, refetch: execute };
}

// ── Product Hooks ──

/** Fetch products with optional room_type and category filters */
export function useProducts(params?: {
  roomType?: string;
  category?: string;
}): AsyncState<Product[]> {
  const fetcher = useCallback(
    () => fetchProducts(params ?? {}),
    [params],
  );
  return useAsync(fetcher);
}

// ── Design Brief Hook ──

/** Generate an AI design brief (POST) */
export function useGenerateDesignBrief() {
  const [data, setData] = useState<AIDesignBrief | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(
    async (params: GenerateDesignBriefRequest) => {
      setIsLoading(true);
      setError(null);
      try {
        const brief = await generateDesignBrief(params);
        setData(brief);
        return brief;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        setError(message);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  return { data, isLoading, error, generate };
}

// ── Room Scan Hook ──

/** Submit a room scan for 3D analysis (POST, multipart) */
export function useSubmitRoomScan() {
  const [data, setData] = useState<ScanAnalyzeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (params: SubmitScanParams) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await submitRoomScan(params);
      setData(result);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { data, isLoading, error, submit };
}

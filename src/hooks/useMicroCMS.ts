/**
 * useMicroCMS Hook
 * microCMSのAPIからデータを取得するカスタムフック
 *
 * 使い方:
 * 1. microCMSのサービスドメインとAPIキーを環境変数に設定
 *    VITE_MICROCMS_SERVICE_DOMAIN=your-service-domain
 *    VITE_MICROCMS_API_KEY=your-api-key
 *
 * 2. microCMSのAPIエンドポイント名を指定してフックを使用
 *    const { data, loading, error } = useMicroCMS<WorkItem[]>('works');
 */

import { useState, useEffect } from "react";

interface MicroCMSResponse<T> {
  contents: T;
  totalCount: number;
  offset: number;
  limit: number;
}

interface UseMicroCMSOptions {
  limit?: number;
  offset?: number;
  orders?: string;
  q?: string;
  fields?: string;
  filters?: string;
}

interface FetchResult<R> {
  url: string;
  data: R | null;
  error: string | null;
}

const CONFIG_ERROR =
  "microCMSの設定が見つかりません。環境変数を確認してください。";

function buildQuery(options: UseMicroCMSOptions): string {
  const params = new URLSearchParams();
  if (options.limit) params.set("limit", String(options.limit));
  if (options.offset) params.set("offset", String(options.offset));
  if (options.orders) params.set("orders", options.orders);
  if (options.q) params.set("q", options.q);
  if (options.fields) params.set("fields", options.fields);
  if (options.filters) params.set("filters", options.filters);
  return params.toString();
}

// path（例: "blogs?limit=3"）を受け取り、microCMSから取得する共通処理
function useMicroCMSRequest<R>(path: string) {
  const serviceDomain = import.meta.env.VITE_MICROCMS_SERVICE_DOMAIN;
  const apiKey = import.meta.env.VITE_MICROCMS_API_KEY;
  const url =
    serviceDomain && apiKey
      ? `https://${serviceDomain}.microcms.io/api/v1/${path}`
      : null;

  const [result, setResult] = useState<FetchResult<R> | null>(null);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    fetch(url, {
      headers: { "X-MICROCMS-API-KEY": apiKey },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json() as Promise<R>;
      })
      .then((json) => {
        setResult({ url, data: json, error: null });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : String(err);
        setResult({ url, data: null, error: message });
      });

    return () => controller.abort();
  }, [url, apiKey]);

  if (!url) {
    return { data: null, loading: false, error: CONFIG_ERROR };
  }

  // URLが変わった直後は前回の結果を使わない
  const current = result?.url === url ? result : null;
  return {
    data: current?.data ?? null,
    loading: current === null,
    error: current?.error ?? null,
  };
}

export function useMicroCMS<T>(
  endpoint: string,
  options: UseMicroCMSOptions = {}
) {
  const query = buildQuery(options);
  const { data, loading, error } = useMicroCMSRequest<MicroCMSResponse<T[]>>(
    query ? `${endpoint}?${query}` : endpoint
  );

  return { data: data?.contents ?? null, loading, error };
}

// microCMSの単一コンテンツ取得
export function useMicroCMSItem<T>(endpoint: string, contentId: string) {
  return useMicroCMSRequest<T>(`${endpoint}/${contentId}`);
}

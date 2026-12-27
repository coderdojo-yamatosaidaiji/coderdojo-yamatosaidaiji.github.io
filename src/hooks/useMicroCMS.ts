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
import { getInitialData } from "@/lib/initialData";
import {
  buildPath,
  fetchMicroCMS,
  isMicroCMSConfigured,
  type MicroCMSQuery,
  type MicroCMSResponse,
} from "@/lib/microcms";

interface FetchResult<R> {
  path: string;
  data: R | null;
  error: string | null;
}

const CONFIG_ERROR =
  "microCMSの設定が見つかりません。環境変数を確認してください。";

function useMicroCMSRequest<R>(path: string) {
  const [result, setResult] = useState<FetchResult<R> | null>(() => {
    const data = getInitialData<R>(path);
    return data && { path, data, error: null };
  });

  useEffect(() => {
    if (!isMicroCMSConfigured) return;

    const controller = new AbortController();

    fetchMicroCMS<R>(path, controller.signal)
      .then((data) => {
        setResult({ path, data, error: null });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : String(err);
        setResult((prev) =>
          prev?.path === path && prev.data
            ? prev
            : { path, data: null, error: message }
        );
      });

    return () => controller.abort();
  }, [path]);

  if (!isMicroCMSConfigured) {
    return { data: null, loading: false, error: CONFIG_ERROR };
  }

  // パスが変わった直後は前回の結果を使わない
  const current = result?.path === path ? result : null;
  return {
    data: current?.data ?? null,
    loading: current === null,
    error: current?.error ?? null,
  };
}

export function useMicroCMS<T>(endpoint: string, query: MicroCMSQuery = {}) {
  const { data, loading, error } = useMicroCMSRequest<MicroCMSResponse<T[]>>(
    buildPath(endpoint, query)
  );

  return { data: data?.contents ?? null, loading, error };
}

// microCMSの単一コンテンツ取得
export function useMicroCMSItem<T>(endpoint: string, contentId: string) {
  return useMicroCMSRequest<T>(`${endpoint}/${contentId}`);
}

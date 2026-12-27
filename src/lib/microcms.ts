export interface MicroCMSResponse<T> {
  contents: T;
  totalCount: number;
  offset: number;
  limit: number;
}

export interface MicroCMSQuery {
  limit?: number;
  offset?: number;
  orders?: string;
  q?: string;
  fields?: string;
  filters?: string;
}

const serviceDomain = import.meta.env.VITE_MICROCMS_SERVICE_DOMAIN;
const apiKey = import.meta.env.VITE_MICROCMS_API_KEY;

export const isMicroCMSConfigured = Boolean(serviceDomain && apiKey);

export function buildPath(endpoint: string, query: MicroCMSQuery = {}): string {
  const params = new URLSearchParams();
  if (query.limit) params.set("limit", String(query.limit));
  if (query.offset) params.set("offset", String(query.offset));
  if (query.orders) params.set("orders", query.orders);
  if (query.q) params.set("q", query.q);
  if (query.fields) params.set("fields", query.fields);
  if (query.filters) params.set("filters", query.filters);
  const search = params.toString();
  return search ? `${endpoint}?${search}` : endpoint;
}

// path（例: "blogs?limit=3"）を受け取り、microCMSから取得する
export async function fetchMicroCMS<R>(
  path: string,
  signal?: AbortSignal
): Promise<R> {
  const res = await fetch(
    `https://${serviceDomain}.microcms.io/api/v1/${path}`,
    { headers: { "X-MICROCMS-API-KEY": apiKey }, signal }
  );
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json() as Promise<R>;
}

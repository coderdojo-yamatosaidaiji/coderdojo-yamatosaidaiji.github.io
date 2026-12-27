export type InitialData = Record<string, unknown>;

export const INITIAL_DATA_ID = "initial-data";

let initialData: InitialData = {};

export function setInitialData(data: InitialData) {
  initialData = data;
}

export function getInitialData<R>(path: string): R | null {
  return (initialData[path] as R | undefined) ?? null;
}

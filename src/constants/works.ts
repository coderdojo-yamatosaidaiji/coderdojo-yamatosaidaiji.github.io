export interface Work {
  id: number;
  title: string;
  author: string;
  age?: number;
  tool: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
}

export const WORKS: Work[] = [];

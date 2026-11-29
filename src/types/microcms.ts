// microCMSのレスポンスに共通する型
// 参考: https://document.microcms.io/content-api/get-list-contents

export interface MicroCMSImage {
  url: string;
  height?: number;
  width?: number;
}

export interface MicroCMSListContent {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  revisedAt?: string;
}

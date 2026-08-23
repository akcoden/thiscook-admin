export type Banner = {
  id: string;
  fileName: string; // 0000_1.jpg (내부) or 2501021.jpg (제품/광고, YYMMDD+순번)
  imageUrl: string;
  type: "internal" | "product" | "ad";
  title: string;
  description: string;
  linkUrl?: string;
  order: number;
  active: boolean;
  createdAt: number;
};

export type Product = {
  id: string;
  imageUrl: string;
  title: string;
  company: string;
  price: number;
  purchaseUrl: string;
  mapColor: string; // 방향(색상, hue)
  mapDistance: number; // 중심에서 거리 (0~100)
  likesCount: number;
  createdAt: number;
};

export type AppUser = {
  uid: string;
  displayName: string;
  email: string;
  skinColor: string; // 본인 아바타 색 (지도 중심)
  mapColor: string;
  mapDistance: number;
  recommendedProductIds: string[];
  friends: string[];
  createdAt: number;
};

export type GuestbookEntry = {
  id: string;
  houseUid: string;
  authorUid: string;
  authorName: string;
  message: string;
  createdAt: number;
};

export type Inquiry = {
  id: string;
  productId: string;
  authorTag: string; // #닉네임
  message: string;
  createdAt: number;
};

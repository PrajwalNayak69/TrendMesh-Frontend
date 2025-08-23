// types/index.ts - Type definitions for the application

export interface HotTopic {
  id: string;
  title: string;
  momentum: number; // 0-100, affects animation intensity
  imageUrl: string;
  category: string;
}

export interface RecommendedTile {
  id: string;
  title: string;
  description: string;
  source: string;
  category: string;
  query: string; // The search term to use when clicked
}

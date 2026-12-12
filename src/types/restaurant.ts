export type Restaurant = {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
  cuisines: string[];
  dietaryOptions: string[];
  priceTier: number;
  rating: number;
  deliveryTimeMinutes: number;
  isOpen: boolean;
};

export type Sort = 'Rating' | 'DeliveryTime' | 'Price';

export type Filters = {
  cuisine: string[];
  priceTier?: number;
  minRating?: number;
  dietary?: string;
  openNow: boolean;
};

export const PRICE_TIER_RANGES: Record<number, string> = {
  1: 'Up to ₦2,000',
  2: '₦2,001–₦5,000',
  3: '₦5,001–₦10,000',
  4: 'Over ₦10,000',
};

export function getPriceTierRange(tier: number): string {
  return PRICE_TIER_RANGES[tier] ?? 'Price varies';
}

export const noFilters: Filters = { cuisine: [], openNow: false };

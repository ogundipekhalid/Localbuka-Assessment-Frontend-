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

export const noFilters: Filters = { cuisine: [], openNow: false };

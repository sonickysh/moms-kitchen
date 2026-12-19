export type Category = 'pasta' | 'pinoy delicacies' | 'dessert';

export type Size = { label: string; price: number | null; serves?: string };
export type Variant = { id: string; name: string; sizes: Size[]; image?: string };

export type Item = {
  id: string;
  name: string;
  category: Category;
  description: string;
  images: string[];
  sizes?: Size[];
  variants?: Variant[];
  leadTime: string;
  allergens: string[];
  featured: boolean;
  available: boolean;
};

export type Business = {
  name: string;
  tagline: string;
  location: string;
  messengerUsername: string; // m.me/<messengerPage>
  phone: string;         // e.g. +639170000000
  hours: string;
  leadTime: string;
  delivery: string;
  payments: string[];
};

export type MenuData = { business: Business; items: Item[] };
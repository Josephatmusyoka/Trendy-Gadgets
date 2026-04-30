export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'customer' | 'admin';
  createdAt: string;
  profileImage?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string; // Lucide icon name
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  features: string[];
  specs?: Record<string, string>;
  isHotDeals?: boolean;
  stockStatus: 'In Stock' | 'Limited Stock' | 'Out of Stock';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

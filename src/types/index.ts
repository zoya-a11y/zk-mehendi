// ==========================================
// ENTERPRISE DATA TYPES
// ==========================================

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  startingPrice: number;
  duration: string;
  image: string;
  benefits: string[];
  faqs: FAQ[];
  seoTitle: string;
  seoDescription: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  categories: string[];
  style: string;
  occasion: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  timeRequired: string;
  colorResult: string;
  artistNotes: string;
  likes: number;
}

export interface LocationDetails {
  slug: string;
  name: string;
  landmarks: string[];
  travelInfo: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readingTime: string;
  excerpt: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
}

export interface Review {
  name: string;
  type: string;
  rating: number;
  text: string;
  verified: boolean;
  hasPhoto: boolean;
}

export interface Booking {
  id: string;
  client?: string;
  phone?: string;
  service: string;
  date: string;
  time?: string;
  status: "Pending" | "Confirmed" | "In Progress" | "Completed" | "Cancelled" | "Refunded";
  payment?: string;
  amount: string;
}

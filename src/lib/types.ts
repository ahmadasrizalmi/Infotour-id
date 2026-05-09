/**
 * Shared TypeScript interfaces and types for infotour-directory.
 */

import type { Locale } from "./i18n/config";

// Re-export for convenience
export type { Locale } from "./i18n/config";
export type { LocalizedString } from "./i18n/config";

import type { LocalizedString } from "./i18n/config";

// --- Destination Types ---

export interface GalleryImage {
  url: string;
  alt: LocalizedString;
  order: number;
}

export interface ServicePackage {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  price: string;
  features: LocalizedString[];
}

export interface Testimonial {
  id: string;
  author: string;
  content: LocalizedString;
  rating: number;
}

export interface FaqEntry {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
  order: number;
}

export interface Destination {
  id: string;
  slug: string;
  title: LocalizedString;
  tagline: LocalizedString;
  heroImage: string;
  aboutText: LocalizedString;
  galleryImages: GalleryImage[];
  services: ServicePackage[];
  testimonials: Testimonial[];
  faqEntries: FaqEntry[];
  whatsappNumber: string;
  status: "published" | "draft";
  createdAt: string;
  updatedAt: string;
}

// --- Blog Types ---

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  language: Locale;
  thumbnailUrl: string;
  metaDescription: string;
  ogImage: string;
  relatedDestinationIds: string[];
  pairedArticleId: string | null;
  status: "published" | "draft";
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// --- Auth Types ---

export interface Session {
  id: string;
  adminId: string;
  expiresAt: string;
}

export interface AuthResult {
  success: boolean;
  session?: Session;
  error?: string;
}

// --- API Types ---

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

// --- SEO Types ---

export interface HreflangEntry {
  locale: Locale;
  url: string;
}

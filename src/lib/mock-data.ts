/**
 * Mock/seed data for development and preview.
 * Mirrors the complete data in 0003_reseed_complete.sql.
 * Used when the database is empty or for static rendering.
 */

import type { Destination, BlogArticle } from "./types";

export const mockDestinations: Destination[] = [
  {
    id: "dest-raja-ampat",
    slug: "raja-ampat",
    title: { id: "Raja Ampat", en: "Raja Ampat" },
    tagline: { id: "Surga karang & laguna pirus", en: "Coral paradise & turquoise lagoons" },
    heroImage: "/assets/dest-rajaampat.jpg",
    aboutText: {
      id: "Gugusan kepulauan karst dengan biodiversitas laut tertinggi di dunia. Cocok untuk diving, island hopping, dan honeymoon.",
      en: "A karst archipelago with the world's highest marine biodiversity. Perfect for diving, island hopping, and honeymoons.",
    },
    galleryImages: [
      { url: "/assets/dest-rajaampat.jpg", alt: { id: "Raja Ampat dari atas", en: "Raja Ampat aerial view" }, order: 1 },
    ],
    services: [
      {
        id: "svc-ra-open",
        name: { id: "Open Trip", en: "Open Trip" },
        description: { id: "Gabung grup, lebih hemat", en: "Join a group, more affordable" },
        price: "Rp 4.500.000",
        features: [
          { id: "Transport pulang-pergi", en: "Round-trip transport" },
          { id: "Guide lokal", en: "Local guide" },
          { id: "Snorkeling gear", en: "Snorkeling gear" },
        ],
      },
    ],
    testimonials: [
      { id: "test-ra-1", author: "Sarah W.", content: { id: "Tripnya rapi banget, partner lokalnya ramah!", en: "The trip was well organized, local partners were friendly!" }, rating: 5 },
    ],
    faqEntries: [
      { id: "faq-ra-1", question: { id: "Apakah harga termasuk tiket pesawat?", en: "Does the price include airfare?" }, answer: { id: "Belum. Harga di atas adalah harga land tour.", en: "No. The price above is for the land tour only." }, order: 1 },
    ],
    whatsappNumber: "6281200000000",
    status: "published",
    createdAt: "2026-01-15 10:00:00",
    updatedAt: "2026-01-15 10:00:00",
  },
  {
    id: "dest-bromo",
    slug: "bromo",
    title: { id: "Gunung Bromo", en: "Mount Bromo" },
    tagline: { id: "Lautan awan di kawah aktif", en: "Sea of clouds at an active crater" },
    heroImage: "/assets/dest-bromo.jpg",
    aboutText: {
      id: "Trekking sunrise menuju puncak dengan pemandangan kaldera dan padang pasir vulkanik yang ikonik.",
      en: "Sunrise trekking to the summit with views of the caldera and iconic volcanic sand plains.",
    },
    galleryImages: [
      { url: "/assets/dest-bromo.jpg", alt: { id: "Gunung Bromo sunrise", en: "Mount Bromo sunrise" }, order: 1 },
    ],
    services: [
      {
        id: "svc-br-open",
        name: { id: "Open Trip", en: "Open Trip" },
        description: { id: "Gabung grup sunrise trip", en: "Join group sunrise trip" },
        price: "Rp 850.000",
        features: [
          { id: "Jeep 4x4", en: "4x4 Jeep" },
          { id: "Guide lokal", en: "Local guide" },
          { id: "Tiket masuk", en: "Entrance ticket" },
        ],
      },
    ],
    testimonials: [
      { id: "test-br-1", author: "Andi K.", content: { id: "Gampang booking lewat WA, worth it.", en: "Easy booking via WA, worth it." }, rating: 5 },
    ],
    faqEntries: [
      { id: "faq-br-1", question: { id: "Berapa minimal peserta?", en: "Minimum participants?" }, answer: { id: "Minimal 4 peserta.", en: "Minimum 4 participants." }, order: 1 },
    ],
    whatsappNumber: "6281200000000",
    status: "published",
    createdAt: "2026-01-20 10:00:00",
    updatedAt: "2026-01-20 10:00:00",
  },
  {
    id: "dest-komodo",
    slug: "komodo",
    title: { id: "Pulau Komodo", en: "Komodo Island" },
    tagline: { id: "Pink beach & naga purba", en: "Pink beach & ancient dragons" },
    heroImage: "/assets/dest-komodo.jpg",
    aboutText: {
      id: "Sailing trip dari Labuan Bajo menjelajahi pulau-pulau eksotis, snorkeling, dan trekking di antara komodo.",
      en: "Sailing trip from Labuan Bajo exploring exotic islands, snorkeling, and trekking among Komodo dragons.",
    },
    galleryImages: [
      { url: "/assets/dest-komodo.jpg", alt: { id: "Pulau Komodo", en: "Komodo Island" }, order: 1 },
    ],
    services: [
      {
        id: "svc-km-open",
        name: { id: "Sailing Trip 3D2N", en: "Sailing Trip 3D2N" },
        description: { id: "Sailing dari Labuan Bajo", en: "Sailing from Labuan Bajo" },
        price: "Rp 3.200.000",
        features: [
          { id: "Kapal phinisi", en: "Phinisi boat" },
          { id: "Snorkeling gear", en: "Snorkeling gear" },
          { id: "Makan 3x sehari", en: "3 meals/day" },
        ],
      },
    ],
    testimonials: [
      { id: "test-km-1", author: "Lina M.", content: { id: "Honeymoon paling berkesan. Setiap detail diurus.", en: "Most memorable honeymoon. Every detail was taken care of." }, rating: 5 },
    ],
    faqEntries: [
      { id: "faq-km-1", question: { id: "Pembayaran lewat apa?", en: "Payment methods?" }, answer: { id: "Transfer bank, e-wallet, atau kartu kredit. DP 30%.", en: "Bank transfer, e-wallet, or credit card. 30% deposit." }, order: 1 },
    ],
    whatsappNumber: "6281200000000",
    status: "published",
    createdAt: "2026-02-01 10:00:00",
    updatedAt: "2026-02-01 10:00:00",
  },
  {
    id: "dest-borobudur",
    slug: "borobudur",
    title: { id: "Candi Borobudur", en: "Borobudur Temple" },
    tagline: { id: "Sunrise di candi Buddha terbesar", en: "Sunrise at the largest Buddhist temple" },
    heroImage: "/assets/dest-borobudur.jpg",
    aboutText: {
      id: "Warisan dunia UNESCO dengan 504 arca Buddha dan relief naratif terpanjang. Pengalaman spiritual & sejarah.",
      en: "UNESCO World Heritage with 504 Buddha statues and the longest narrative relief. A spiritual & historical experience.",
    },
    galleryImages: [
      { url: "/assets/dest-borobudur.jpg", alt: { id: "Candi Borobudur", en: "Borobudur Temple" }, order: 1 },
    ],
    services: [
      {
        id: "svc-bb-open",
        name: { id: "Sunrise Tour", en: "Sunrise Tour" },
        description: { id: "Tour sunrise dari Bukit Setumbu", en: "Sunrise tour from Setumbu Hill" },
        price: "Rp 650.000",
        features: [
          { id: "Transport hotel", en: "Hotel transport" },
          { id: "Tiket masuk", en: "Entrance ticket" },
          { id: "Guide berlisensi", en: "Licensed guide" },
        ],
      },
    ],
    testimonials: [],
    faqEntries: [],
    whatsappNumber: "6281200000000",
    status: "published",
    createdAt: "2026-02-10 10:00:00",
    updatedAt: "2026-02-10 10:00:00",
  },
  {
    id: "dest-ubud",
    slug: "ubud",
    title: { id: "Ubud Bali", en: "Ubud Bali" },
    tagline: { id: "Sawah terasering & seni tradisi", en: "Terraced rice fields & traditional arts" },
    heroImage: "/assets/dest-ubud.jpg",
    aboutText: {
      id: "Pusat budaya Bali dengan pengalaman yoga, kelas memasak, dan keindahan sawah hijau berundak.",
      en: "Bali's cultural center with yoga, cooking classes, and beautiful green terraced rice fields.",
    },
    galleryImages: [
      { url: "/assets/dest-ubud.jpg", alt: { id: "Ubud Bali", en: "Ubud Bali" }, order: 1 },
    ],
    services: [
      {
        id: "svc-ub-open",
        name: { id: "Culture Tour 3D2N", en: "Culture Tour 3D2N" },
        description: { id: "Eksplorasi budaya Ubud", en: "Explore Ubud culture" },
        price: "Rp 1.200.000",
        features: [
          { id: "Villa stay", en: "Villa stay" },
          { id: "Kelas memasak", en: "Cooking class" },
          { id: "Tirta Empul", en: "Tirta Empul" },
        ],
      },
    ],
    testimonials: [],
    faqEntries: [],
    whatsappNumber: "6281200000000",
    status: "published",
    createdAt: "2026-02-15 10:00:00",
    updatedAt: "2026-02-15 10:00:00",
  },
  {
    id: "dest-danau-toba",
    slug: "danau-toba",
    title: { id: "Danau Toba", en: "Lake Toba" },
    tagline: { id: "Danau vulkanik terbesar dunia", en: "World's largest volcanic lake" },
    heroImage: "/assets/dest-toba.jpg",
    aboutText: {
      id: "Danau kaldera megah dengan budaya Batak yang kaya. Cocok untuk slow travel & kuliner tradisional.",
      en: "A magnificent caldera lake with rich Batak culture. Perfect for slow travel & traditional cuisine.",
    },
    galleryImages: [
      { url: "/assets/dest-toba.jpg", alt: { id: "Danau Toba", en: "Lake Toba" }, order: 1 },
    ],
    services: [
      {
        id: "svc-tb-open",
        name: { id: "Samosir Explorer 3D2N", en: "Samosir Explorer 3D2N" },
        description: { id: "Jelajahi Pulau Samosir", en: "Explore Samosir Island" },
        price: "Rp 1.800.000",
        features: [
          { id: "Ferry Samosir", en: "Samosir ferry" },
          { id: "Penginapan tradisional", en: "Traditional lodging" },
          { id: "Tour budaya Batak", en: "Batak culture tour" },
        ],
      },
    ],
    testimonials: [],
    faqEntries: [],
    whatsappNumber: "6281200000000",
    status: "published",
    createdAt: "2026-03-01 10:00:00",
    updatedAt: "2026-03-01 10:00:00",
  },
];

export const mockBlogArticles: BlogArticle[] = [
  {
    id: "blog-raja-ampat-2026",
    slug: "panduan-raja-ampat-2026",
    title: "Panduan Lengkap Raja Ampat 2026",
    excerpt: "Itinerary 5 hari, biaya, transportasi, dan tips terbaik untuk menjelajahi Raja Ampat tahun ini.",
    content: "<p>Raja Ampat adalah surga bawah laut yang wajib dikunjungi...</p>",
    language: "id",
    thumbnailUrl: "/assets/dest-rajaampat.jpg",
    metaDescription: "Panduan lengkap wisata Raja Ampat 2026 - itinerary, biaya, dan tips.",
    ogImage: "/assets/dest-rajaampat.jpg",
    relatedDestinationIds: ["dest-raja-ampat"],
    pairedArticleId: null,
    status: "published",
    publishedAt: "2026-05-02 10:00:00",
    createdAt: "2026-05-01 10:00:00",
    updatedAt: "2026-05-02 10:00:00",
  },
  {
    id: "blog-bromo-tips",
    slug: "tips-sunrise-bromo",
    title: "10 Tips Sunrise Bromo Anti Gagal",
    excerpt: "Persiapan, jam berangkat, dan spot tersembunyi yang sepi turis.",
    content: "<p>Bromo adalah destinasi sunrise paling populer di Indonesia...</p>",
    language: "id",
    thumbnailUrl: "/assets/dest-bromo.jpg",
    metaDescription: "Tips sunrise Bromo - persiapan dan spot terbaik.",
    ogImage: "/assets/dest-bromo.jpg",
    relatedDestinationIds: ["dest-bromo"],
    pairedArticleId: null,
    status: "published",
    publishedAt: "2026-04-28 10:00:00",
    createdAt: "2026-04-27 10:00:00",
    updatedAt: "2026-04-28 10:00:00",
  },
  {
    id: "blog-labuan-bajo",
    slug: "labuan-bajo-budget",
    title: "Labuan Bajo dengan Budget Backpacker",
    excerpt: "Sailing open trip mulai 1.5 juta — semua yang perlu kamu tahu.",
    content: "<p>Labuan Bajo bisa dijelajahi dengan budget terbatas...</p>",
    language: "id",
    thumbnailUrl: "/assets/dest-komodo.jpg",
    metaDescription: "Panduan budget backpacker ke Labuan Bajo.",
    ogImage: "/assets/dest-komodo.jpg",
    relatedDestinationIds: ["dest-komodo"],
    pairedArticleId: null,
    status: "published",
    publishedAt: "2026-04-20 10:00:00",
    createdAt: "2026-04-19 10:00:00",
    updatedAt: "2026-04-20 10:00:00",
  },
];

/**
 * Format number as Indonesian Rupiah.
 */
export function formatIDR(n: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

/**
 * Extract price number from a price string like "Rp 4.500.000"
 */
export function parsePriceFromString(priceStr: string): number {
  const cleaned = priceStr.replace(/[^\d]/g, "");
  return parseInt(cleaned, 10) || 0;
}

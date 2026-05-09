-- Migration: 0004_site_settings
-- Description: Add site_settings SSOT table and login_attempts rate-limit table
-- Additive only: does not modify existing tables

CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY CHECK(id = 1),
  -- Branding
  brand_name_id TEXT NOT NULL DEFAULT 'infotour.id',
  brand_name_en TEXT NOT NULL DEFAULT 'infotour.id',
  tagline_id TEXT NOT NULL DEFAULT 'Direktori wisata Indonesia terkurasi',
  tagline_en TEXT NOT NULL DEFAULT 'Curated Indonesia travel directory',
  logo_url TEXT,
  favicon_url TEXT,
  -- Contact
  primary_whatsapp_number TEXT NOT NULL DEFAULT '6281200000000',
  support_email TEXT NOT NULL DEFAULT 'halo@infotour.id',
  address TEXT,
  social_instagram_url TEXT,
  social_youtube_url TEXT,
  social_facebook_url TEXT,
  social_tiktok_url TEXT,
  -- Hero
  hero_image_url TEXT NOT NULL DEFAULT '/assets/hero-bali.jpg',
  hero_title_id TEXT NOT NULL DEFAULT 'Jelajahi Indonesia, satu cerita dalam satu waktu.',
  hero_title_en TEXT NOT NULL DEFAULT 'Explore Indonesia, one story at a time.',
  hero_subtitle_id TEXT NOT NULL DEFAULT 'Direktori wisata terkurasi dengan partner lokal terpercaya.',
  hero_subtitle_en TEXT NOT NULL DEFAULT 'Curated travel directory with trusted local partners.',
  hero_cta_text_id TEXT NOT NULL DEFAULT 'Cari Destinasi',
  hero_cta_text_en TEXT NOT NULL DEFAULT 'Find Destinations',
  -- Stats
  destinations_count_override INTEGER,
  destinations_count_auto INTEGER NOT NULL DEFAULT 1 CHECK(destinations_count_auto IN (0, 1)),
  partners_count INTEGER NOT NULL DEFAULT 0,
  happy_tourists_count INTEGER NOT NULL DEFAULT 0,
  average_rating REAL NOT NULL DEFAULT 0,
  -- SEO
  default_og_image TEXT,
  default_meta_description_template_id TEXT NOT NULL DEFAULT 'Temukan destinasi wisata terbaik di Indonesia.',
  default_meta_description_template_en TEXT NOT NULL DEFAULT 'Discover the best travel destinations in Indonesia.',
  -- Footer
  copyright_text TEXT NOT NULL DEFAULT '© infotour.id. Semua hak dilindungi.',
  footer_tagline_id TEXT,
  footer_tagline_en TEXT,
  -- Analytics
  gtm_container_id TEXT,
  ga4_measurement_id TEXT,
  custom_head_html TEXT,
  -- Audit
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Seed default row (idempotent via INSERT OR IGNORE)
INSERT OR IGNORE INTO site_settings (id) VALUES (1);

-- Login attempts table for rate limiting
CREATE TABLE IF NOT EXISTS login_attempts (
  id TEXT PRIMARY KEY,
  ip TEXT NOT NULL,
  attempted_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_login_attempts_ip_time
  ON login_attempts(ip, attempted_at);

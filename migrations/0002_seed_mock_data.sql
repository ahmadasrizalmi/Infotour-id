-- Migration: 0002_seed_mock_data
-- Description: Seed mock data for development preview

-- Destinations
INSERT INTO destinations (id, slug, title_id, title_en, tagline_id, tagline_en, hero_image, about_text_id, about_text_en, whatsapp_number, status, created_at, updated_at)
VALUES
  ('dest-raja-ampat', 'raja-ampat', 'Raja Ampat', 'Raja Ampat', 'Surga karang & laguna pirus', 'Coral paradise & turquoise lagoons', '/assets/dest-rajaampat.jpg', 'Gugusan kepulauan karst dengan biodiversitas laut tertinggi di dunia. Cocok untuk diving, island hopping, dan honeymoon.', 'A karst archipelago with the world''s highest marine biodiversity. Perfect for diving, island hopping, and honeymoons.', '6281200000000', 'published', '2026-01-15 10:00:00', '2026-01-15 10:00:00'),
  ('dest-bromo', 'bromo', 'Gunung Bromo', 'Mount Bromo', 'Lautan awan di kawah aktif', 'Sea of clouds at an active crater', '/assets/dest-bromo.jpg', 'Trekking sunrise menuju puncak dengan pemandangan kaldera dan padang pasir vulkanik yang ikonik.', 'Sunrise trekking to the summit with views of the caldera and iconic volcanic sand plains.', '6281200000000', 'published', '2026-01-20 10:00:00', '2026-01-20 10:00:00'),
  ('dest-komodo', 'komodo', 'Pulau Komodo', 'Komodo Island', 'Pink beach & naga purba', 'Pink beach & ancient dragons', '/assets/dest-komodo.jpg', 'Sailing trip dari Labuan Bajo menjelajahi pulau-pulau eksotis, snorkeling, dan trekking di antara komodo.', 'Sailing trip from Labuan Bajo exploring exotic islands, snorkeling, and trekking among Komodo dragons.', '6281200000000', 'published', '2026-02-01 10:00:00', '2026-02-01 10:00:00'),
  ('dest-borobudur', 'borobudur', 'Candi Borobudur', 'Borobudur Temple', 'Sunrise di candi Buddha terbesar', 'Sunrise at the largest Buddhist temple', '/assets/dest-borobudur.jpg', 'Warisan dunia UNESCO dengan 504 arca Buddha dan relief naratif terpanjang. Pengalaman spiritual & sejarah.', 'UNESCO World Heritage with 504 Buddha statues and the longest narrative relief. A spiritual & historical experience.', '6281200000000', 'published', '2026-02-10 10:00:00', '2026-02-10 10:00:00'),
  ('dest-ubud', 'ubud', 'Ubud Bali', 'Ubud Bali', 'Sawah terasering & seni tradisi', 'Terraced rice fields & traditional arts', '/assets/dest-ubud.jpg', 'Pusat budaya Bali dengan pengalaman yoga, kelas memasak, dan keindahan sawah hijau berundak.', 'Bali''s cultural center with yoga, cooking classes, and beautiful green terraced rice fields.', '6281200000000', 'published', '2026-02-15 10:00:00', '2026-02-15 10:00:00'),
  ('dest-danau-toba', 'danau-toba', 'Danau Toba', 'Lake Toba', 'Danau vulkanik terbesar dunia', 'World''s largest volcanic lake', '/assets/dest-toba.jpg', 'Danau kaldera megah dengan budaya Batak yang kaya. Cocok untuk slow travel & kuliner tradisional.', 'A magnificent caldera lake with rich Batak culture. Perfect for slow travel & traditional cuisine.', '6281200000000', 'published', '2026-03-01 10:00:00', '2026-03-01 10:00:00');

-- Gallery images
INSERT INTO gallery_images (id, destination_id, url, alt_id, alt_en, sort_order)
VALUES
  ('gal-ra-1', 'dest-raja-ampat', '/assets/dest-rajaampat.jpg', 'Raja Ampat dari atas', 'Raja Ampat aerial view', 1),
  ('gal-br-1', 'dest-bromo', '/assets/dest-bromo.jpg', 'Gunung Bromo sunrise', 'Mount Bromo sunrise', 1),
  ('gal-km-1', 'dest-komodo', '/assets/dest-komodo.jpg', 'Pulau Komodo', 'Komodo Island', 1),
  ('gal-bb-1', 'dest-borobudur', '/assets/dest-borobudur.jpg', 'Candi Borobudur', 'Borobudur Temple', 1),
  ('gal-ub-1', 'dest-ubud', '/assets/dest-ubud.jpg', 'Ubud Bali', 'Ubud Bali', 1),
  ('gal-tb-1', 'dest-danau-toba', '/assets/dest-toba.jpg', 'Danau Toba', 'Lake Toba', 1);

-- Service packages
INSERT INTO service_packages (id, destination_id, name_id, name_en, description_id, description_en, price, features_id, features_en)
VALUES
  ('svc-ra-open', 'dest-raja-ampat', 'Open Trip', 'Open Trip', 'Gabung grup, lebih hemat', 'Join a group, more affordable', 'Rp 4.500.000', '["Transport pulang-pergi","Guide lokal","Snorkeling gear"]', '["Round-trip transport","Local guide","Snorkeling gear"]'),
  ('svc-br-open', 'dest-bromo', 'Open Trip', 'Open Trip', 'Gabung grup sunrise trip', 'Join group sunrise trip', 'Rp 850.000', '["Jeep 4x4","Guide lokal","Tiket masuk"]', '["4x4 Jeep","Local guide","Entrance ticket"]'),
  ('svc-km-open', 'dest-komodo', 'Sailing Trip 3D2N', 'Sailing Trip 3D2N', 'Sailing dari Labuan Bajo', 'Sailing from Labuan Bajo', 'Rp 3.200.000', '["Kapal phinisi","Snorkeling gear","Makan 3x sehari"]', '["Phinisi boat","Snorkeling gear","3 meals/day"]'),
  ('svc-bb-open', 'dest-borobudur', 'Sunrise Tour', 'Sunrise Tour', 'Tour sunrise dari Bukit Setumbu', 'Sunrise tour from Setumbu Hill', 'Rp 650.000', '["Transport hotel","Tiket masuk","Guide berlisensi"]', '["Hotel transport","Entrance ticket","Licensed guide"]'),
  ('svc-ub-open', 'dest-ubud', 'Culture Tour 3D2N', 'Culture Tour 3D2N', 'Eksplorasi budaya Ubud', 'Explore Ubud culture', 'Rp 1.200.000', '["Villa stay","Kelas memasak","Tirta Empul"]', '["Villa stay","Cooking class","Tirta Empul"]'),
  ('svc-tb-open', 'dest-danau-toba', 'Samosir Explorer 3D2N', 'Samosir Explorer 3D2N', 'Jelajahi Pulau Samosir', 'Explore Samosir Island', 'Rp 1.800.000', '["Ferry Samosir","Penginapan tradisional","Tour budaya Batak"]', '["Samosir ferry","Traditional lodging","Batak culture tour"]');

-- Testimonials
INSERT INTO testimonials (id, destination_id, author, content_id, content_en, rating)
VALUES
  ('test-ra-1', 'dest-raja-ampat', 'Sarah W.', 'Tripnya rapi banget, partner lokalnya ramah. Highly recommended!', 'The trip was well organized, local partners were friendly. Highly recommended!', 5),
  ('test-br-1', 'dest-bromo', 'Andi K.', 'Gampang booking lewat WA, ga perlu transfer aneh-aneh. Worth it.', 'Easy booking via WA, no complicated transfers. Worth it.', 5),
  ('test-km-1', 'dest-komodo', 'Lina M.', 'Honeymoon paling berkesan. Setiap detail diurus.', 'Most memorable honeymoon. Every detail was taken care of.', 5);

-- FAQ entries
INSERT INTO faq_entries (id, destination_id, question_id, question_en, answer_id, answer_en, sort_order)
VALUES
  ('faq-ra-1', 'dest-raja-ampat', 'Apakah harga termasuk tiket pesawat?', 'Does the price include airfare?', 'Belum. Harga di atas adalah harga land tour. Kami bisa bantu carikan tiket promo.', 'No. The price above is for the land tour only. We can help find promo tickets.', 1),
  ('faq-br-1', 'dest-bromo', 'Berapa minimal peserta open trip?', 'Minimum participants for open trip?', 'Minimal 4 peserta. Jika kuota tidak terpenuhi, kami akan menawarkan reschedule.', 'Minimum 4 participants. If quota is not met, we will offer a reschedule.', 1),
  ('faq-km-1', 'dest-komodo', 'Pembayaran lewat apa?', 'Payment methods?', 'Transfer bank, e-wallet, atau kartu kredit. DP 30% untuk konfirmasi.', 'Bank transfer, e-wallet, or credit card. 30% deposit for confirmation.', 1);

-- Blog articles
INSERT INTO blog_articles (id, slug, language, title, excerpt, content, thumbnail_url, meta_description, og_image, paired_article_id, status, published_at, created_at, updated_at)
VALUES
  ('blog-raja-ampat-2026', 'panduan-raja-ampat-2026', 'id', 'Panduan Lengkap Raja Ampat 2026', 'Itinerary 5 hari, biaya, transportasi, dan tips terbaik untuk menjelajahi Raja Ampat tahun ini.', '<h2>Persiapan Menuju Raja Ampat</h2><p>Raja Ampat adalah surga bawah laut yang wajib dikunjungi setidaknya sekali seumur hidup. Gugusan kepulauan di Papua Barat ini menawarkan biodiversitas laut tertinggi di dunia.</p><h2>Itinerary 5 Hari</h2><p><strong>Hari 1:</strong> Tiba di Sorong, transfer ke Waisai.<br><strong>Hari 2:</strong> Pianemo Viewpoint & snorkeling.<br><strong>Hari 3:</strong> Manta Point & Pulau Wayag.<br><strong>Hari 4:</strong> Island hopping & relax.<br><strong>Hari 5:</strong> Kembali ke Sorong.</p><h2>Estimasi Biaya</h2><p>Budget mulai dari Rp 4.5 juta per orang (land tour). Tiket pesawat Jakarta-Sorong sekitar Rp 2-3 juta PP.</p>', '/assets/dest-rajaampat.jpg', 'Panduan lengkap wisata Raja Ampat 2026 - itinerary, biaya, dan tips.', '/assets/dest-rajaampat.jpg', NULL, 'published', '2026-05-02 10:00:00', '2026-05-01 10:00:00', '2026-05-02 10:00:00'),
  ('blog-bromo-tips', 'tips-sunrise-bromo', 'id', '10 Tips Sunrise Bromo Anti Gagal', 'Persiapan, jam berangkat, dan spot tersembunyi yang sepi turis.', '<h2>Persiapan Sebelum Berangkat</h2><p>Sunrise di Bromo adalah pengalaman yang tak terlupakan, tapi butuh persiapan matang agar tidak gagal.</p><h2>Tips Utama</h2><ol><li>Berangkat dari hotel jam 2-3 pagi</li><li>Pakai jaket tebal, suhu bisa 5°C</li><li>Bawa senter/headlamp</li><li>Pilih spot King Kong Hill untuk view terbaik</li><li>Hindari weekend dan libur nasional</li></ol>', '/assets/dest-bromo.jpg', 'Tips sunrise Bromo - persiapan dan spot terbaik.', '/assets/dest-bromo.jpg', NULL, 'published', '2026-04-28 10:00:00', '2026-04-27 10:00:00', '2026-04-28 10:00:00'),
  ('blog-labuan-bajo', 'labuan-bajo-budget', 'id', 'Labuan Bajo dengan Budget Backpacker', 'Sailing open trip mulai 1.5 juta — semua yang perlu kamu tahu.', '<h2>Budget Breakdown</h2><p>Labuan Bajo bisa dijelajahi dengan budget terbatas. Open trip sailing 3D2N mulai dari Rp 1.5 juta sudah termasuk kapal, makan, dan snorkeling gear.</p><h2>Tips Hemat</h2><ul><li>Pilih open trip daripada private</li><li>Bawa dry bag sendiri</li><li>Booking jauh hari untuk harga early bird</li></ul>', '/assets/dest-komodo.jpg', 'Panduan budget backpacker ke Labuan Bajo.', '/assets/dest-komodo.jpg', NULL, 'published', '2026-04-20 10:00:00', '2026-04-19 10:00:00', '2026-04-20 10:00:00');

-- Blog-destination links
INSERT INTO blog_destination_links (blog_id, destination_id)
VALUES
  ('blog-raja-ampat-2026', 'dest-raja-ampat'),
  ('blog-bromo-tips', 'dest-bromo'),
  ('blog-labuan-bajo', 'dest-komodo');

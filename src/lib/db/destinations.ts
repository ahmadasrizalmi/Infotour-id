/**
 * Destination CRUD operations for Cloudflare D1.
 * Maps between D1 row format (bilingual _id/_en columns) and application Destination interface.
 */

import type { Destination, GalleryImage, ServicePackage, Testimonial, FaqEntry } from "../types";
import type {
  DestinationRow,
  GalleryImageRow,
  ServicePackageRow,
  TestimonialRow,
  FaqEntryRow,
} from "./schema";
import { generateSlug } from "../seo/slug";

/**
 * Input type for creating a new destination (no id, slug, timestamps).
 */
export type CreateDestinationInput = Omit<
  Destination,
  "id" | "slug" | "createdAt" | "updatedAt"
>;

/**
 * Input type for updating an existing destination.
 */
export type UpdateDestinationInput = Partial<
  Omit<Destination, "id" | "slug" | "createdAt" | "updatedAt">
>;

// --- Row-to-Model Mappers ---

function mapDestinationRow(row: DestinationRow): Omit<Destination, "galleryImages" | "services" | "testimonials" | "faqEntries"> {
  return {
    id: row.id,
    slug: row.slug,
    title: { id: row.title_id, en: row.title_en },
    tagline: { id: row.tagline_id, en: row.tagline_en },
    heroImage: row.hero_image,
    aboutText: { id: row.about_text_id, en: row.about_text_en },
    whatsappNumber: row.whatsapp_number,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapGalleryImageRow(row: GalleryImageRow): GalleryImage {
  return {
    url: row.url,
    alt: { id: row.alt_id, en: row.alt_en },
    order: row.sort_order,
  };
}

function mapServicePackageRow(row: ServicePackageRow): ServicePackage {
  return {
    id: row.id,
    name: { id: row.name_id, en: row.name_en },
    description: { id: row.description_id, en: row.description_en },
    price: row.price,
    features: mapFeatures(row.features_id, row.features_en),
  };
}

/**
 * Maps JSON-encoded feature arrays from D1 into LocalizedString[].
 * features_id and features_en are parallel arrays stored as JSON TEXT.
 */
function mapFeatures(featuresIdJson: string, featuresEnJson: string): { id: string; en: string }[] {
  const featuresId: string[] = JSON.parse(featuresIdJson || "[]");
  const featuresEn: string[] = JSON.parse(featuresEnJson || "[]");
  const maxLen = Math.max(featuresId.length, featuresEn.length);
  const result: { id: string; en: string }[] = [];
  for (let i = 0; i < maxLen; i++) {
    result.push({
      id: featuresId[i] ?? "",
      en: featuresEn[i] ?? "",
    });
  }
  return result;
}

function mapTestimonialRow(row: TestimonialRow): Testimonial {
  return {
    id: row.id,
    author: row.author,
    content: { id: row.content_id, en: row.content_en },
    rating: row.rating,
  };
}

function mapFaqEntryRow(row: FaqEntryRow): FaqEntry {
  return {
    id: row.id,
    question: { id: row.question_id, en: row.question_en },
    answer: { id: row.answer_id, en: row.answer_en },
    order: row.sort_order,
  };
}

// --- Helper to load related records for a destination ---

async function loadRelatedRecords(
  db: D1Database,
  destinationId: string
): Promise<Pick<Destination, "galleryImages" | "services" | "testimonials" | "faqEntries">> {
  const [galleryResult, servicesResult, testimonialsResult, faqResult] = await db.batch([
    db.prepare("SELECT * FROM gallery_images WHERE destination_id = ? ORDER BY sort_order ASC").bind(destinationId),
    db.prepare("SELECT * FROM service_packages WHERE destination_id = ?").bind(destinationId),
    db.prepare("SELECT * FROM testimonials WHERE destination_id = ?").bind(destinationId),
    db.prepare("SELECT * FROM faq_entries WHERE destination_id = ? ORDER BY sort_order ASC").bind(destinationId),
  ]);

  return {
    galleryImages: (galleryResult.results as unknown as GalleryImageRow[]).map(mapGalleryImageRow),
    services: (servicesResult.results as unknown as ServicePackageRow[]).map(mapServicePackageRow),
    testimonials: (testimonialsResult.results as unknown as TestimonialRow[]).map(mapTestimonialRow),
    faqEntries: (faqResult.results as unknown as FaqEntryRow[]).map(mapFaqEntryRow),
  };
}

// --- CRUD Operations ---

/**
 * Create a new destination with bilingual fields and related records.
 */
export async function createDestination(
  db: D1Database,
  input: CreateDestinationInput
): Promise<Destination> {
  const id = crypto.randomUUID();
  const slug = generateSlug(input.title.id);
  const now = new Date().toISOString().replace("T", " ").slice(0, 19);

  // Build batch of statements
  const statements: D1PreparedStatement[] = [];

  // Insert main destination record
  statements.push(
    db.prepare(
      `INSERT INTO destinations (id, slug, title_id, title_en, tagline_id, tagline_en, hero_image, about_text_id, about_text_en, whatsapp_number, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      id,
      slug,
      input.title.id,
      input.title.en,
      input.tagline.id,
      input.tagline.en,
      input.heroImage,
      input.aboutText.id,
      input.aboutText.en,
      input.whatsappNumber,
      input.status,
      now,
      now
    )
  );

  // Insert gallery images
  for (const image of input.galleryImages) {
    const imageId = crypto.randomUUID();
    statements.push(
      db.prepare(
        `INSERT INTO gallery_images (id, destination_id, url, alt_id, alt_en, sort_order)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).bind(imageId, id, image.url, image.alt.id, image.alt.en, image.order)
    );
  }

  // Insert service packages
  for (const service of input.services) {
    const serviceId = service.id || crypto.randomUUID();
    const featuresId = JSON.stringify(service.features.map((f) => f.id));
    const featuresEn = JSON.stringify(service.features.map((f) => f.en));
    statements.push(
      db.prepare(
        `INSERT INTO service_packages (id, destination_id, name_id, name_en, description_id, description_en, price, features_id, features_en)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        serviceId,
        id,
        service.name.id,
        service.name.en,
        service.description.id,
        service.description.en,
        service.price,
        featuresId,
        featuresEn
      )
    );
  }

  // Insert testimonials
  for (const testimonial of input.testimonials) {
    const testimonialId = testimonial.id || crypto.randomUUID();
    statements.push(
      db.prepare(
        `INSERT INTO testimonials (id, destination_id, author, content_id, content_en, rating)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).bind(
        testimonialId,
        id,
        testimonial.author,
        testimonial.content.id,
        testimonial.content.en,
        testimonial.rating
      )
    );
  }

  // Insert FAQ entries
  for (const faq of input.faqEntries) {
    const faqId = faq.id || crypto.randomUUID();
    statements.push(
      db.prepare(
        `INSERT INTO faq_entries (id, destination_id, question_id, question_en, answer_id, answer_en, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        faqId,
        id,
        faq.question.id,
        faq.question.en,
        faq.answer.id,
        faq.answer.en,
        faq.order
      )
    );
  }

  // Execute all statements atomically
  await db.batch(statements);

  // Return the full destination object
  const destination = await getDestinationById(db, id);
  return destination!;
}

/**
 * Get a destination by its URL slug.
 */
export async function getDestinationBySlug(
  db: D1Database,
  slug: string
): Promise<Destination | null> {
  const row = await db
    .prepare("SELECT * FROM destinations WHERE slug = ?")
    .bind(slug)
    .first<DestinationRow>();

  if (!row) return null;

  const base = mapDestinationRow(row);
  const related = await loadRelatedRecords(db, row.id);

  return { ...base, ...related };
}

/**
 * Get a destination by its ID.
 */
export async function getDestinationById(
  db: D1Database,
  id: string
): Promise<Destination | null> {
  const row = await db
    .prepare("SELECT * FROM destinations WHERE id = ?")
    .bind(id)
    .first<DestinationRow>();

  if (!row) return null;

  const base = mapDestinationRow(row);
  const related = await loadRelatedRecords(db, row.id);

  return { ...base, ...related };
}

/**
 * List all published destinations.
 */
export async function listPublishedDestinations(
  db: D1Database
): Promise<Destination[]> {
  const { results } = await db
    .prepare("SELECT * FROM destinations WHERE status = 'published' ORDER BY created_at DESC")
    .all<DestinationRow>();

  const destinations: Destination[] = [];
  for (const row of results) {
    const base = mapDestinationRow(row);
    const related = await loadRelatedRecords(db, row.id);
    destinations.push({ ...base, ...related });
  }

  return destinations;
}

/**
 * List all destinations (published and draft) for admin management.
 */
export async function listAllDestinations(
  db: D1Database
): Promise<Destination[]> {
  const { results } = await db
    .prepare("SELECT * FROM destinations ORDER BY created_at DESC")
    .all<DestinationRow>();

  const destinations: Destination[] = [];
  for (const row of results) {
    const base = mapDestinationRow(row);
    const related = await loadRelatedRecords(db, row.id);
    destinations.push({ ...base, ...related });
  }

  return destinations;
}

/**
 * Update an existing destination and its related records.
 */
export async function updateDestination(
  db: D1Database,
  id: string,
  input: UpdateDestinationInput
): Promise<Destination> {
  const existing = await getDestinationById(db, id);
  if (!existing) {
    throw new Error(`Destination not found: ${id}`);
  }

  const now = new Date().toISOString().replace("T", " ").slice(0, 19);
  const statements: D1PreparedStatement[] = [];

  // Build SET clause for destination fields
  const updates: string[] = [];
  const values: unknown[] = [];

  if (input.title) {
    updates.push("title_id = ?", "title_en = ?");
    values.push(input.title.id, input.title.en);
  }
  if (input.tagline) {
    updates.push("tagline_id = ?", "tagline_en = ?");
    values.push(input.tagline.id, input.tagline.en);
  }
  if (input.heroImage !== undefined) {
    updates.push("hero_image = ?");
    values.push(input.heroImage);
  }
  if (input.aboutText) {
    updates.push("about_text_id = ?", "about_text_en = ?");
    values.push(input.aboutText.id, input.aboutText.en);
  }
  if (input.whatsappNumber !== undefined) {
    updates.push("whatsapp_number = ?");
    values.push(input.whatsappNumber);
  }
  if (input.status !== undefined) {
    updates.push("status = ?");
    values.push(input.status);
  }

  // Always update updated_at
  updates.push("updated_at = ?");
  values.push(now);

  if (updates.length > 0) {
    statements.push(
      db.prepare(
        `UPDATE destinations SET ${updates.join(", ")} WHERE id = ?`
      ).bind(...values, id)
    );
  }

  // Sync gallery images: delete existing and re-insert
  if (input.galleryImages !== undefined) {
    statements.push(
      db.prepare("DELETE FROM gallery_images WHERE destination_id = ?").bind(id)
    );
    for (const image of input.galleryImages) {
      const imageId = crypto.randomUUID();
      statements.push(
        db.prepare(
          `INSERT INTO gallery_images (id, destination_id, url, alt_id, alt_en, sort_order)
           VALUES (?, ?, ?, ?, ?, ?)`
        ).bind(imageId, id, image.url, image.alt.id, image.alt.en, image.order)
      );
    }
  }

  // Sync service packages: delete existing and re-insert
  if (input.services !== undefined) {
    statements.push(
      db.prepare("DELETE FROM service_packages WHERE destination_id = ?").bind(id)
    );
    for (const service of input.services) {
      const serviceId = service.id || crypto.randomUUID();
      const featuresId = JSON.stringify(service.features.map((f) => f.id));
      const featuresEn = JSON.stringify(service.features.map((f) => f.en));
      statements.push(
        db.prepare(
          `INSERT INTO service_packages (id, destination_id, name_id, name_en, description_id, description_en, price, features_id, features_en)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          serviceId,
          id,
          service.name.id,
          service.name.en,
          service.description.id,
          service.description.en,
          service.price,
          featuresId,
          featuresEn
        )
      );
    }
  }

  // Sync testimonials: delete existing and re-insert
  if (input.testimonials !== undefined) {
    statements.push(
      db.prepare("DELETE FROM testimonials WHERE destination_id = ?").bind(id)
    );
    for (const testimonial of input.testimonials) {
      const testimonialId = testimonial.id || crypto.randomUUID();
      statements.push(
        db.prepare(
          `INSERT INTO testimonials (id, destination_id, author, content_id, content_en, rating)
           VALUES (?, ?, ?, ?, ?, ?)`
        ).bind(
          testimonialId,
          id,
          testimonial.author,
          testimonial.content.id,
          testimonial.content.en,
          testimonial.rating
        )
      );
    }
  }

  // Sync FAQ entries: delete existing and re-insert
  if (input.faqEntries !== undefined) {
    statements.push(
      db.prepare("DELETE FROM faq_entries WHERE destination_id = ?").bind(id)
    );
    for (const faq of input.faqEntries) {
      const faqId = faq.id || crypto.randomUUID();
      statements.push(
        db.prepare(
          `INSERT INTO faq_entries (id, destination_id, question_id, question_en, answer_id, answer_en, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          faqId,
          id,
          faq.question.id,
          faq.question.en,
          faq.answer.id,
          faq.answer.en,
          faq.order
        )
      );
    }
  }

  // Execute all statements atomically
  if (statements.length > 0) {
    await db.batch(statements);
  }

  // Return the updated destination
  const updated = await getDestinationById(db, id);
  return updated!;
}

/**
 * Update a destination's publish status.
 */
export async function updateDestinationStatus(
  db: D1Database,
  id: string,
  status: "published" | "draft"
): Promise<void> {
  const now = new Date().toISOString().replace("T", " ").slice(0, 19);
  await db
    .prepare("UPDATE destinations SET status = ?, updated_at = ? WHERE id = ?")
    .bind(status, now, id)
    .run();
}

/**
 * Delete a destination and all related records.
 * Related records are deleted via ON DELETE CASCADE in the schema.
 */
export async function deleteDestination(
  db: D1Database,
  id: string
): Promise<void> {
  await db
    .prepare("DELETE FROM destinations WHERE id = ?")
    .bind(id)
    .run();
}

/**
 * Count the number of published destinations.
 * Used by the homepage stats display when `destinations_count_auto = 1`.
 */
export async function getDestinationsCount(db: D1Database): Promise<number> {
  const row = await db
    .prepare("SELECT COUNT(*) as count FROM destinations WHERE status = 'published'")
    .first<{ count: number }>();
  return row?.count ?? 0;
}

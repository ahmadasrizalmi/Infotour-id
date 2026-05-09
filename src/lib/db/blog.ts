/**
 * Blog article CRUD operations for Cloudflare D1.
 * Handles single-language articles with optional translation pairing
 * and blog-destination link management.
 */

import type { Locale } from "../i18n/config";
import type { BlogArticle } from "../types";
import type { BlogArticleRow, BlogDestinationLinkRow } from "./schema";
import { generateSlug } from "../seo/slug";

/**
 * Input type for creating a new blog article.
 */
export type CreateArticleInput = Omit<
  BlogArticle,
  "id" | "slug" | "createdAt" | "updatedAt"
>;

/**
 * Input type for updating an existing blog article.
 */
export type UpdateArticleInput = Partial<
  Omit<BlogArticle, "id" | "slug" | "createdAt" | "updatedAt">
>;

// --- Row-to-Model Mapper ---

function mapArticleRow(
  row: BlogArticleRow,
  relatedDestinationIds: string[]
): BlogArticle {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    language: row.language as Locale,
    thumbnailUrl: row.thumbnail_url ?? "",
    metaDescription: row.meta_description,
    ogImage: row.og_image ?? "",
    relatedDestinationIds,
    pairedArticleId: row.paired_article_id,
    status: row.status,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// --- Helper to load related destination IDs ---

async function loadRelatedDestinationIds(
  db: D1Database,
  blogId: string
): Promise<string[]> {
  const { results } = await db
    .prepare("SELECT destination_id FROM blog_destination_links WHERE blog_id = ?")
    .bind(blogId)
    .all<BlogDestinationLinkRow>();

  return results.map((row) => row.destination_id);
}

// --- Helper to sync blog_destination_links ---

function buildDestinationLinkStatements(
  db: D1Database,
  blogId: string,
  destinationIds: string[]
): D1PreparedStatement[] {
  const statements: D1PreparedStatement[] = [];

  // Delete existing links
  statements.push(
    db.prepare("DELETE FROM blog_destination_links WHERE blog_id = ?").bind(blogId)
  );

  // Re-insert new links
  for (const destinationId of destinationIds) {
    statements.push(
      db
        .prepare(
          "INSERT INTO blog_destination_links (blog_id, destination_id) VALUES (?, ?)"
        )
        .bind(blogId, destinationId)
    );
  }

  return statements;
}

// --- CRUD Operations ---

/**
 * Create a new blog article.
 */
export async function createArticle(
  db: D1Database,
  input: CreateArticleInput
): Promise<BlogArticle> {
  const id = crypto.randomUUID();
  const slug = generateSlug(input.title);
  const now = new Date().toISOString().replace("T", " ").slice(0, 19);

  const statements: D1PreparedStatement[] = [];

  // Insert main article record
  statements.push(
    db
      .prepare(
        `INSERT INTO blog_articles (id, slug, language, title, excerpt, content, thumbnail_url, meta_description, og_image, paired_article_id, status, published_at, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        id,
        slug,
        input.language,
        input.title,
        input.excerpt,
        input.content,
        input.thumbnailUrl || null,
        input.metaDescription,
        input.ogImage || null,
        input.pairedArticleId,
        input.status,
        input.publishedAt,
        now,
        now
      )
  );

  // Insert blog_destination_links
  for (const destinationId of input.relatedDestinationIds) {
    statements.push(
      db
        .prepare(
          "INSERT INTO blog_destination_links (blog_id, destination_id) VALUES (?, ?)"
        )
        .bind(id, destinationId)
    );
  }

  await db.batch(statements);

  // Return the full article object
  const article = await getArticleById(db, id);
  return article!;
}

/**
 * Get a blog article by its URL slug.
 */
export async function getArticleBySlug(
  db: D1Database,
  slug: string
): Promise<BlogArticle | null> {
  const row = await db
    .prepare("SELECT * FROM blog_articles WHERE slug = ?")
    .bind(slug)
    .first<BlogArticleRow>();

  if (!row) return null;

  const relatedDestinationIds = await loadRelatedDestinationIds(db, row.id);
  return mapArticleRow(row, relatedDestinationIds);
}

/**
 * Get a blog article by its ID.
 */
export async function getArticleById(
  db: D1Database,
  id: string
): Promise<BlogArticle | null> {
  const row = await db
    .prepare("SELECT * FROM blog_articles WHERE id = ?")
    .bind(id)
    .first<BlogArticleRow>();

  if (!row) return null;

  const relatedDestinationIds = await loadRelatedDestinationIds(db, row.id);
  return mapArticleRow(row, relatedDestinationIds);
}

/**
 * List published articles filtered by language.
 */
export async function listPublishedArticles(
  db: D1Database,
  language: Locale
): Promise<BlogArticle[]> {
  const { results } = await db
    .prepare(
      "SELECT * FROM blog_articles WHERE language = ? AND status = 'published' ORDER BY published_at DESC"
    )
    .bind(language)
    .all<BlogArticleRow>();

  const articles: BlogArticle[] = [];
  for (const row of results) {
    const relatedDestinationIds = await loadRelatedDestinationIds(db, row.id);
    articles.push(mapArticleRow(row, relatedDestinationIds));
  }

  return articles;
}

/**
 * List all articles (published and draft) for admin management.
 */
export async function listAllArticles(
  db: D1Database
): Promise<BlogArticle[]> {
  const { results } = await db
    .prepare("SELECT * FROM blog_articles ORDER BY created_at DESC")
    .all<BlogArticleRow>();

  const articles: BlogArticle[] = [];
  for (const row of results) {
    const relatedDestinationIds = await loadRelatedDestinationIds(db, row.id);
    articles.push(mapArticleRow(row, relatedDestinationIds));
  }

  return articles;
}

/**
 * Update an existing blog article.
 */
export async function updateArticle(
  db: D1Database,
  id: string,
  input: UpdateArticleInput
): Promise<BlogArticle> {
  const existing = await getArticleById(db, id);
  if (!existing) {
    throw new Error(`Article not found: ${id}`);
  }

  const now = new Date().toISOString().replace("T", " ").slice(0, 19);
  const statements: D1PreparedStatement[] = [];

  // Build SET clause dynamically
  const updates: string[] = [];
  const values: unknown[] = [];

  if (input.title !== undefined) {
    updates.push("title = ?");
    values.push(input.title);
  }
  if (input.excerpt !== undefined) {
    updates.push("excerpt = ?");
    values.push(input.excerpt);
  }
  if (input.content !== undefined) {
    updates.push("content = ?");
    values.push(input.content);
  }
  if (input.language !== undefined) {
    updates.push("language = ?");
    values.push(input.language);
  }
  if (input.thumbnailUrl !== undefined) {
    updates.push("thumbnail_url = ?");
    values.push(input.thumbnailUrl || null);
  }
  if (input.metaDescription !== undefined) {
    updates.push("meta_description = ?");
    values.push(input.metaDescription);
  }
  if (input.ogImage !== undefined) {
    updates.push("og_image = ?");
    values.push(input.ogImage || null);
  }
  if (input.pairedArticleId !== undefined) {
    updates.push("paired_article_id = ?");
    values.push(input.pairedArticleId);
  }
  if (input.status !== undefined) {
    updates.push("status = ?");
    values.push(input.status);
  }
  if (input.publishedAt !== undefined) {
    updates.push("published_at = ?");
    values.push(input.publishedAt);
  }

  // Always update updated_at
  updates.push("updated_at = ?");
  values.push(now);

  statements.push(
    db
      .prepare(`UPDATE blog_articles SET ${updates.join(", ")} WHERE id = ?`)
      .bind(...values, id)
  );

  // Sync blog_destination_links if provided
  if (input.relatedDestinationIds !== undefined) {
    statements.push(
      ...buildDestinationLinkStatements(db, id, input.relatedDestinationIds)
    );
  }

  await db.batch(statements);

  // Return the updated article
  const updated = await getArticleById(db, id);
  return updated!;
}

/**
 * Publish a blog article (set status to published and publishedAt timestamp).
 */
export async function publishArticle(
  db: D1Database,
  id: string
): Promise<BlogArticle> {
  const existing = await getArticleById(db, id);
  if (!existing) {
    throw new Error(`Article not found: ${id}`);
  }

  const now = new Date().toISOString().replace("T", " ").slice(0, 19);

  await db
    .prepare(
      "UPDATE blog_articles SET status = 'published', published_at = ?, updated_at = ? WHERE id = ?"
    )
    .bind(now, now, id)
    .run();

  const updated = await getArticleById(db, id);
  return updated!;
}

/**
 * Pair two articles as translations of each other.
 * Sets paired_article_id on both articles (bidirectional).
 */
export async function pairArticles(
  db: D1Database,
  articleId: string,
  pairedArticleId: string
): Promise<void> {
  const now = new Date().toISOString().replace("T", " ").slice(0, 19);

  await db.batch([
    db
      .prepare(
        "UPDATE blog_articles SET paired_article_id = ?, updated_at = ? WHERE id = ?"
      )
      .bind(pairedArticleId, now, articleId),
    db
      .prepare(
        "UPDATE blog_articles SET paired_article_id = ?, updated_at = ? WHERE id = ?"
      )
      .bind(articleId, now, pairedArticleId),
  ]);
}

/**
 * Delete a blog article.
 * Related blog_destination_links are deleted via ON DELETE CASCADE in the schema.
 */
export async function deleteArticle(
  db: D1Database,
  id: string
): Promise<void> {
  await db
    .prepare("DELETE FROM blog_articles WHERE id = ?")
    .bind(id)
    .run();
}

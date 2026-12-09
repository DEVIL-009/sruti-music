import type { BlogArticle } from './blogTypes';

function unquote(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"'))
    || (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseRelated(value: string): string[] {
  const trimmed = value.trim();
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return trimmed.slice(1, -1).split(',').map(unquote).filter(Boolean);
  }
  return [];
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function parseFrontmatter(source: string): { metadata: Record<string, string | string[]>; body: string } {
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)([\s\S]*)$/);
  if (!match) throw new Error('Missing YAML frontmatter.');

  const metadata: Record<string, string | string[]> = {};
  const lines = match[1].split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const field = lines[index].match(/^([a-zA-Z]+):\s*(.*)$/);
    if (!field) continue;

    const [, key, rawValue] = field;
    if (key === 'related') {
      const related = parseRelated(rawValue);
      if (related.length) {
        metadata.related = related;
      } else {
        const values: string[] = [];
        while (index + 1 < lines.length && /^\s+-\s+/.test(lines[index + 1])) {
          values.push(unquote(lines[index + 1].replace(/^\s+-\s+/, '')));
          index += 1;
        }
        metadata.related = values;
      }
    } else {
      metadata[key] = unquote(rawValue);
    }
  }

  return { metadata, body: match[2].trim() };
}

export function parseBlogMarkdown(source: string, filePath: string): BlogArticle {
  const { metadata, body } = parseFrontmatter(source);
  const requiredFields = ['title', 'slug', 'description', 'category', 'published', 'updated'];
  for (const field of requiredFields) {
    if (typeof metadata[field] !== 'string' || !metadata[field]) {
      throw new Error(`Missing required frontmatter field "${field}" in ${filePath}.`);
    }
  }

  const title = metadata.title as string;
  const slug = metadata.slug as string;
  const description = metadata.description as string;
  const published = metadata.published as string;
  const updated = metadata.updated as string;
  const category = metadata.category as string;
  const related = metadata.related;
  const fileSlug = filePath.split('/').pop()?.replace(/\.md$/, '');
  const wordCount = body.trim().split(/\s+/).filter(Boolean).length;

  if (slug !== fileSlug) throw new Error(`Frontmatter slug "${slug}" must match ${fileSlug}.`);
  if (description.length < 140 || description.length > 160) {
    throw new Error(`Description in ${filePath} must be 140-160 characters.`);
  }
  if (!isValidDate(published) || !isValidDate(updated)) {
    throw new Error(`Published and updated dates in ${filePath} must use YYYY-MM-DD.`);
  }
  if (!Array.isArray(related) || related.length < 2 || related.length > 3) {
    throw new Error(`Related in ${filePath} must list 2-3 other article slugs.`);
  }
  if (related.includes(slug)) throw new Error(`Related in ${filePath} cannot include its own slug.`);
  if (/^#\s/m.test(body)) throw new Error(`Article body in ${filePath} must not contain an H1.`);

  return {
    title,
    slug,
    description,
    category,
    published,
    updated,
    related,
    body,
    wordCount,
    readingMinutes: Math.max(1, Math.ceil(wordCount / 200)),
  };
}

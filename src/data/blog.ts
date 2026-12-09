import { parseBlogMarkdown } from './blogMarkdown';
import type { BlogArticle } from './blogTypes';

export type { BlogArticle } from './blogTypes';

const markdownFiles = import.meta.glob('../content/blog/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

export const blogArticles = Object.entries(markdownFiles)
  .filter(([filePath]) => !filePath.split('/').pop()?.startsWith('_'))
  .map(([filePath, source]) => parseBlogMarkdown(source, filePath))
  .sort((left, right) => right.published.localeCompare(left.published));

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}

export function getRelatedBlogArticles(article: BlogArticle): BlogArticle[] {
  return article.related
    .map((slug) => getBlogArticle(slug))
    .filter((related): related is BlogArticle => Boolean(related));
}

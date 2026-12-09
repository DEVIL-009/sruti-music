import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { BlogArticle } from '../data/blog';

type ArticleHeading = { id: string; title: string; level: 2 | 3 };

function headingId(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function inlineMarkdown(value: string): ReactNode[] {
  const tokenPattern = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let tokenIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenPattern.exec(value))) {
    if (match.index > cursor) nodes.push(value.slice(cursor, match.index));
    const key = `inline-${tokenIndex}`;
    const [, token, linkText, href, bold, italic, code] = match;
    if (linkText && href) {
      if (href.startsWith('/') && !href.startsWith('//')) {
        nodes.push(<Link key={key} to={href}>{linkText}</Link>);
      } else if (/^https:\/\//i.test(href)) {
        nodes.push(<a key={key} href={href}>{linkText}</a>);
      } else {
        nodes.push(token);
      }
    } else if (bold) {
      nodes.push(<strong key={key}>{bold}</strong>);
    } else if (italic) {
      nodes.push(<em key={key}>{italic}</em>);
    } else if (code) {
      nodes.push(<code key={key}>{code}</code>);
    }
    cursor = match.index + match[0].length;
    tokenIndex += 1;
  }
  if (cursor < value.length) nodes.push(value.slice(cursor));
  return nodes;
}

function startsBlock(line: string): boolean {
  return /^#{2,3}\s|^[-*]\s+|^\d+[.)]\s+|^>\s?/.test(line);
}

function parseBlocks(body: string): { content: ReactNode[]; headings: ArticleHeading[] } {
  const lines = body.split(/\r?\n/);
  const content: ReactNode[] = [];
  const headings: ArticleHeading[] = [];
  const headingCounts = new Map<string, number>();
  let index = 0;
  let key = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const heading = line.match(/^(##|###)\s+(.+)$/);
    if (heading) {
      const title = heading[2].trim();
      const level = heading[1].length as 2 | 3;
      const baseId = headingId(title);
      const count = headingCounts.get(baseId) ?? 0;
      headingCounts.set(baseId, count + 1);
      const id = count ? `${baseId}-${count + 1}` : baseId;
      headings.push({ id, title, level });
      const HeadingTag = level === 2 ? 'h2' : 'h3';
      content.push(<HeadingTag id={id} key={`block-${key++}`}>{inlineMarkdown(title)}</HeadingTag>);
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote: string[] = [];
      while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
        quote.push(lines[index].trim().replace(/^>\s?/, ''));
        index += 1;
      }
      content.push(
        <blockquote key={`block-${key++}`}>
          <p>{inlineMarkdown(quote.join(' '))}</p>
        </blockquote>,
      );
      continue;
    }

    const listItem = line.match(/^([-*]|\d+[.)])\s+(.+)$/);
    if (listItem) {
      const ordered = /^\d/.test(listItem[1]);
      const items: string[] = [];
      const listPattern = ordered ? /^\d+[.)]\s+/ : /^[-*]\s+/;
      while (index < lines.length && listPattern.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(listPattern, ''));
        index += 1;
      }
      const ListTag = ordered ? 'ol' : 'ul';
      content.push(
        <ListTag key={`block-${key++}`}>
          {items.map((item, itemIndex) => <li key={itemIndex}>{inlineMarkdown(item)}</li>)}
        </ListTag>,
      );
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !startsBlock(lines[index].trim())) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    content.push(<p key={`block-${key++}`}>{inlineMarkdown(paragraph.join(' '))}</p>);
  }

  return { content, headings };
}

export function BlogArticleBody({ article }: { article: BlogArticle }) {
  const { content } = parseBlocks(article.body);
  return <div className="blog-article__body">{content}</div>;
}

export function BlogArticleTableOfContents({ article }: { article: BlogArticle }) {
  const { headings } = parseBlocks(article.body);
  const navRef = useRef<HTMLElement>(null);
  const [activeHeadingId, setActiveHeadingId] = useState<string | null>(null);

  useEffect(() => {
    const nav = navRef.current;
    const articleElement = nav?.closest<HTMLElement>('.blog-article-content');
    const headingElements = articleElement
      ? Array.from(articleElement.querySelectorAll<HTMLElement>('.blog-article__body h2[id], .blog-article__body h3[id]'))
      : [];
    if (!headingElements.length) return;

    let frame = 0;
    const updateActiveHeading = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const passedHeadings = headingElements.filter(
          (heading) => heading.getBoundingClientRect().top <= window.innerHeight * 0.28,
        );
        const activeId = passedHeadings[passedHeadings.length - 1]?.id ?? headingElements[0].id;
        setActiveHeadingId((current) => current === activeId ? current : activeId);
      });
    };

    updateActiveHeading();
    window.addEventListener('scroll', updateActiveHeading, { passive: true });
    window.addEventListener('resize', updateActiveHeading);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveHeading);
      window.removeEventListener('resize', updateActiveHeading);
    };
  }, [article.slug, article.body]);

  if (article.wordCount < 1000 || headings.length < 3) return null;

  return (
    <nav className="blog-toc" aria-label="Table of contents" ref={navRef}>
      <h2>On this page</h2>
      <ol>
        {headings.map((heading) => (
          <li className={heading.level === 3 ? 'blog-toc__subheading' : undefined} key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={activeHeadingId === heading.id ? 'is-active' : undefined}
              aria-current={activeHeadingId === heading.id ? 'location' : undefined}
            >
              {heading.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

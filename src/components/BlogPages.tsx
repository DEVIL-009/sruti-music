import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BlogArticleBody, BlogArticleTableOfContents } from './BlogContent';
import { ContentLayout } from './ContentLayout';
import { PageIntro } from './PageIntro';
import { PageMeta } from './PageMeta';
import { site } from '../config/site';
import { getBlogArticleSeo, pageSeo } from '../config/seo';
import {
  blogArticles,
  getBlogArticle,
  getRelatedBlogArticles,
  type BlogArticle,
} from '../data/blog';

function ArticleCard({ article }: { article: BlogArticle }) {
  return (
    <article className="blog-card" data-reveal>
      <span className="eyebrow">{article.category}</span>
      <h2><Link to={`/blog/${article.slug}`}>{article.title}</Link></h2>
      <p>{article.description}</p>
      <div className="blog-card__meta">
        <time dateTime={article.published}>{article.published}</time>
        <span>{article.readingMinutes} min read</span>
      </div>
      <Link to={`/blog/${article.slug}`} className="text-link">
        Read guide <ArrowRight size={16} />
      </Link>
    </article>
  );
}

export function BlogIndex() {
  return (
    <>
      <PageMeta page={pageSeo.blog} />
      <main id="main-content">
        <PageIntro
          eyebrow="Sruti blog"
          title={<>Guides for your<br /><span>music and Android.</span></>}
          description="Helpful, practical notes on listening, organizing music and using Sruti."
        />
        <ContentLayout>
          {blogArticles.length ? (
            <section className="blog-grid section-pad" aria-label="Sruti guides">
              {blogArticles.map((article) => <ArticleCard key={article.slug} article={article} />)}
            </section>
          ) : (
            <section className="blog-empty section-pad">
              <h2>Guides are on their way.</h2>
              <p>There are no published articles yet. Check back for practical guides about Sruti and listening on Android.</p>
            </section>
          )}
        </ContentLayout>
      </main>
    </>
  );
}

function ArticleBreadcrumbs({ article }: { article: BlogArticle }) {
  return (
    <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/blog">Blog</Link></li>
        <li aria-current="page">{article.title}</li>
      </ol>
    </nav>
  );
}

function ArticleLayout({ article }: { article: BlogArticle }) {
  const updatedDate = article.updated;
  const relatedArticles = getRelatedBlogArticles(article);
  const contentRef = useRef<HTMLElement>(null);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const contentTop = content.getBoundingClientRect().top + window.scrollY;
        const scrollableHeight = Math.max(1, content.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(100, Math.round(
          ((window.scrollY - contentTop) / scrollableHeight) * 100,
        )));
        setReadingProgress((current) => current === progress ? current : progress);
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [article.slug]);

  return (
    <>
      <PageMeta page={getBlogArticleSeo(article)} />
      <div
        className="blog-reading-progress"
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={readingProgress}
        aria-valuetext={`${readingProgress}% read`}
      >
        <span style={{ width: `${readingProgress}%` }} />
      </div>
      <main id="main-content" className="blog-article-page">
        <header className="blog-article-header container">
          <ArticleBreadcrumbs article={article} />
          <span className="eyebrow">{article.category}</span>
          <h1>{article.title}</h1>
          <p className="blog-article-header__description">{article.description}</p>
          <p className="blog-article-header__byline">
            By {site.authorName.trim() || 'Sruti team'}
            <span aria-hidden="true"> · </span>
            <time dateTime={article.published}>{article.published}</time>
            <span aria-hidden="true"> · </span>
            <span>{article.readingMinutes} min read</span>
          </p>
          <p className="blog-article-header__updated">
            Last updated <time dateTime={updatedDate}>{updatedDate}</time>
          </p>
        </header>
        <ContentLayout>
          <article className="blog-article-content" ref={contentRef}>
            <BlogArticleTableOfContents article={article} />
            <BlogArticleBody article={article} />
            {relatedArticles.length > 0 && (
              <section className="blog-related" aria-labelledby="blog-related-title">
                <h2 id="blog-related-title">Related guides</h2>
                <ul>
                  {relatedArticles.map((related) => (
                    <li key={related.slug}>
                      <Link to={`/blog/${related.slug}`}>{related.title}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <aside className="blog-article-cta">
              <h2>Ready to explore Sruti?</h2>
              <p>Learn more about the player and its available features.</p>
              <Link to="/download" className="text-link">Visit the download page <ArrowRight size={16} /></Link>
            </aside>
          </article>
        </ContentLayout>
      </main>
    </>
  );
}

export function BlogArticlePage({ slug }: { slug: string }) {
  const article = getBlogArticle(slug);
  if (!article) {
    return (
      <>
        <PageMeta page={pageSeo.notFound} />
        <main id="main-content" className="not-found container">
          <span className="eyebrow">404 · off the track</span>
          <h1>This page<br /><span>isn’t here.</span></h1>
          <p>Looks like this link took a detour. Let’s get you back to the music.</p>
          <Link to="/" className="button button--primary button--large">Back to home <ArrowRight size={16} /></Link>
        </main>
      </>
    );
  }
  return <ArticleLayout article={article} />;
}

export function FromTheBlog() {
  const latestArticles = blogArticles.slice(0, 3);
  return (
    <section className="from-blog-section container section-pad" aria-labelledby="from-blog-title">
      <div className="from-blog-heading">
        <div>
          <span className="eyebrow">Practical notes</span>
          <h2 id="from-blog-title">From the blog</h2>
        </div>
        <Link to="/blog" className="text-link">All guides <ArrowRight size={16} /></Link>
      </div>
      {latestArticles.length > 0 ? (
        <div className="from-blog-grid">
          {latestArticles.map((article) => (
            <article key={article.slug}>
              <span className="eyebrow">{article.category}</span>
              <h3><Link to={`/blog/${article.slug}`}>{article.title}</Link></h3>
              <p>{article.description}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="from-blog-empty">No guides have been published yet. Visit the blog later for practical listening tips.</p>
      )}
    </section>
  );
}

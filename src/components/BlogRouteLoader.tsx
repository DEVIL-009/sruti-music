import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useParams } from 'react-router-dom';

type BlogPagesModule = typeof import('./BlogPages');

let loadedBlogPages: BlogPagesModule | null = null;
let loadingBlogPages: Promise<BlogPagesModule> | null = null;

export function preloadBlogPages(): Promise<BlogPagesModule> {
  if (loadedBlogPages) return Promise.resolve(loadedBlogPages);
  if (!loadingBlogPages) {
    loadingBlogPages = import('./BlogPages')
      .then((module) => {
        loadedBlogPages = module;
        return module;
      })
      .catch((error: unknown) => {
        loadingBlogPages = null;
        throw error;
      });
  }
  return loadingBlogPages;
}

function BlogPagesLoader({
  renderPage,
}: {
  renderPage: (module: BlogPagesModule) => ReactNode;
}) {
  const [blogPages, setBlogPages] = useState(loadedBlogPages);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (blogPages) return;
    let active = true;
    void preloadBlogPages()
      .then((module) => {
        if (active) setBlogPages(module);
      })
      .catch((error: unknown) => {
        if (!active) return;
        console.error('Unable to load blog pages.', error);
        setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [blogPages]);

  if (blogPages) return <>{renderPage(blogPages)}</>;
  if (failed) {
    return (
      <main id="main-content" className="container section-pad" role="alert">
        <h1>Blog pages are unavailable.</h1>
        <p>Please try again later.</p>
      </main>
    );
  }
  return (
    <main id="main-content" className="container section-pad" aria-busy="true">
      <p role="status">Loading guides…</p>
    </main>
  );
}

export function BlogIndexRoute() {
  return <BlogPagesLoader renderPage={({ BlogIndex }) => <BlogIndex />} />;
}

export function BlogArticleRoute() {
  const { slug = '' } = useParams();
  return <BlogPagesLoader renderPage={({ BlogArticlePage }) => <BlogArticlePage slug={slug} />} />;
}

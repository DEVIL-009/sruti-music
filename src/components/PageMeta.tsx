import { useEffect } from 'react';
import { site } from '../config/site';

export function PageMeta({
  title,
  description,
  path,
  noindex = false,
}: { title: string; description: string; path: string; noindex?: boolean }) {
  useEffect(() => {
    document.title = `${title} — ${site.name}`;
    function setMeta(selector: string, key: 'name' | 'property', value: string, content: string) {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(key, value);
        document.head.append(tag);
      }
      tag.content = content;
    }

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', document.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    if (noindex) setMeta('meta[name="robots"]', 'name', 'robots', 'noindex,follow');
    else document.querySelector('meta[name="robots"]')?.remove();

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (site.url) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.append(canonical);
      }
      canonical.href = new URL(path, site.url).toString();
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonical.href);
    } else {
      canonical?.remove();
      document.querySelector('meta[property="og:url"]')?.remove();
    }
  }, [description, path, title]);

  return null;
}

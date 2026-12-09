import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const blogSlugs = new Set([
  'install-apk-android-safely-verify-sha256',
  'import-spotify-playlist-into-sruti',
  'how-offline-music-works-on-android',
  'organize-large-local-music-library',
  'what-to-look-for-in-free-android-music-player',
  'artwork-adaptive-colors-music-player',
  'fix-apk-installation-problems-android',
  'manage-offline-music-storage-android',
]);

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'prerendered-preview-routes',
      configurePreviewServer(server) {
        const routeFiles = new Map([
          ['/features', '/features/index.html'],
          ['/download', '/download/index.html'],
          ['/download/start', '/download/start/index.html'],
          ['/changelog', '/changelog/index.html'],
          ['/faq', '/faq/index.html'],
          ['/privacy', '/privacy/index.html'],
          ['/terms', '/terms/index.html'],
          ['/about', '/about/index.html'],
          ['/contact', '/contact/index.html'],
          ['/blog', '/blog/index.html'],
        ]);
        server.middlewares.use((request, _response, next) => {
          const requestUrl = Reflect.get(request, 'url');
          if (typeof requestUrl !== 'string') {
            next();
            return;
          }

          const [rawRoutePath, query = ''] = requestUrl.split('?');
          const routePath = rawRoutePath.length > 1
            ? rawRoutePath.replace(/\/+$/, '')
            : rawRoutePath;
          let prerenderedFile = routeFiles.get(routePath);
          const articleRoute = routePath.match(/^\/blog\/([^/]+)$/);
          if (!prerenderedFile && articleRoute) {
            const slug = articleRoute[1];
            prerenderedFile = blogSlugs.has(slug)
              ? `/blog/${slug}/index.html`
              : '/404.html';
          }
          if (!prerenderedFile) {
            next();
            return;
          }

          Reflect.set(request, 'url', `${prerenderedFile}${query ? `?${query}` : ''}`);
          next();
        });
      },
    },
  ],
});

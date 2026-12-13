import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { preloadBlogPages } from './components/BlogRouteLoader';
import './styles.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Unable to find the application root element.');
const root = rootElement;

function hydrateApplication() {
  hydrateRoot(root,
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>,
    {
      onRecoverableError(error, info) {
        console.error(
          'Hydration recovery:',
          error instanceof Error ? error.message : String(error),
          info.componentStack,
        );
      },
    },
  );
}

if (/^\/blog(?:\/|$)/.test(window.location.pathname)) {
  void preloadBlogPages()
    .then(hydrateApplication)
    .catch((error: unknown) => {
      console.error('Unable to preload the blog route before hydration.', error);
      hydrateApplication();
    });
} else {
  hydrateApplication();
}

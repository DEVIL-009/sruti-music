import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Unable to find the application root element.');

hydrateRoot(rootElement,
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

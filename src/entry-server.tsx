import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { canonicalUrl, NOT_FOUND, PAGES } from './data/seo';
import { renderHead } from './lib/head';

export const pagePaths: readonly string[] = PAGES.map((page) => page.path);
export const notFoundPath = NOT_FOUND.path;
export const sitemapUrls: readonly string[] = pagePaths.map(canonicalUrl);
export { renderHead };

export const renderBody = (path: string): string =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>
  );

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { matchRoute } from './routes';
import './styles/global.css';
import { initAnalytics } from './lib/analytics';

const container = document.getElementById('root')!;
const app = <StrictMode><App path={matchRoute(location.pathname).path} /></StrictMode>;

// No build o HTML já vem pré-renderizado (hydrate); no `npm run dev`, renderiza do zero.
if (container.hasChildNodes() && container.firstChild?.nodeType !== Node.COMMENT_NODE) hydrateRoot(container, app);
else createRoot(container).render(app);

window.__SITE_READY__ = true;
initAnalytics();

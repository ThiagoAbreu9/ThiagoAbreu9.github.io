import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { RoutePath } from './routes';
export { routes } from './routes';

/** Usado só no build (scripts/prerender.mjs) para gerar o HTML em inglês. */
export function render(path: RoutePath = '/') {
  return renderToString(<StrictMode><App path={path} /></StrictMode>);
}

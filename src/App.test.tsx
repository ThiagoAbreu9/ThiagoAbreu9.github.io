import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { matchRoute, routes } from './routes';

const html = (path: Parameters<typeof App>[0]['path']) => renderToString(<App path={path} />);

describe('páginas (HTML do build)', () => {
  it('home tem o topo e o Agora, em inglês por padrão', () => {
    const h = html('/');
    expect(h).toContain('id="now"');
    expect(h).toContain('Follow what I’m');
    expect(h).not.toContain('id="roadmap"');
  });

  it('cada página tem a sua seção e um h1', () => {
    expect(html('/roadmap')).toMatch(/<h1[^>]*>Roadmap<\/h1>/);
    expect(html('/projects')).toContain('id="projects"');
    const about = html('/about');
    expect(about).toContain('id="about"');
    expect(about).toContain('id="stack"');
  });

  it('o menu leva às páginas e marca a atual', () => {
    const h = html('/roadmap');
    for (const r of routes) expect(h).toContain(`href="${r.path}"`);
    expect(h).toMatch(/href="\/roadmap"[^>]*aria-current="page"/);
  });

  it('roadmap só com Web Academy e IA aplicada', () => {
    const h = html('/roadmap');
    expect(h).toContain('Web Academy');
    expect(h).toContain('Applied AI');
    expect(h).not.toContain('My journey');
  });

  it('não mostra vídeos nem a seção de acompanhar', () => {
    for (const r of routes) {
      const h = html(r.path);
      expect(h).not.toContain('id="videos"');
      expect(h).not.toContain('id="follow"');
      expect(h).not.toMatch(/youtube/i);
    }
  });

  it('endereços: barra final, .html e desconhecido', () => {
    expect(matchRoute('/roadmap/').path).toBe('/roadmap');
    expect(matchRoute('/about.html').path).toBe('/about');
    expect(matchRoute('/nada').path).toBe('/');
  });
});

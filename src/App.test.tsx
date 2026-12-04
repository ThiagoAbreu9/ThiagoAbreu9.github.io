import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App (HTML do build)', () => {
  const html = renderToString(<App />);

  it('renderiza todas as seções do menu', () => {
    for (const id of ['now', 'roadmap', 'projects', 'videos', 'about', 'follow']) expect(html).toContain(`id="${id}"`);
  });

  it('sai em inglês por padrão', () => {
    expect(html).toContain('Follow what I’m');
    expect(html).not.toContain('Acompanhe o que estou');
  });

  it('marca o YouTube como "em breve", sem link', () => {
    const text = html.replace(/<!-- -->/g, '');
    expect(text).toContain('YouTube <em>soon</em>');
    expect(text).not.toMatch(/href="[^"]*youtube/i);
  });
});

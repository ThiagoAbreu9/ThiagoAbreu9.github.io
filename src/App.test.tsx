import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App (HTML do build)', () => {
  const html = renderToString(<App />);

  it('renderiza todas as seções do menu', () => {
    for (const id of ['now', 'roadmap', 'projects', 'about']) expect(html).toContain(`id="${id}"`);
  });

  it('sai em inglês por padrão', () => {
    expect(html).toContain('Follow what I’m');
    expect(html).not.toContain('Acompanhe o que estou');
  });

  it('não mostra vídeos nem a seção de acompanhar por enquanto', () => {
    expect(html).not.toContain('id="videos"');
    expect(html).not.toContain('id="follow"');
    expect(html).not.toMatch(/youtube/i);
  });

  it('roadmap só com Web Academy e IA aplicada', () => {
    expect(html).toContain('Web Academy');
    expect(html).toContain('Applied AI');
    expect(html).not.toContain('My journey');
  });
});

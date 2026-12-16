import { describe, expect, it } from 'vitest';
import { certifications, experience, links, now, projects, roadmap, stack, trackProgress, videos } from './index';
import { strings } from '../i18n/strings';
import type { Text } from './types';

const isFilled = (t: Text) => (typeof t === 'string' ? t.trim().length > 0 : t[0].trim().length > 0 && t[1].trim().length > 0);

describe('conteúdo', () => {
  it('textos fixos têm as mesmas chaves em inglês e português', () => {
    expect(Object.keys(strings.pt).sort()).toEqual(Object.keys(strings.en).sort());
  });

  it('todo texto bilíngue está preenchido nos dois idiomas', () => {
    const texts: Text[] = [
      ...now.flatMap((n) => [n.label, n.text]),
      ...roadmap.flatMap((r) => [r.label, ...r.modules.flatMap((m) => [m.title, ...m.topics.map((tp) => tp.title)])]),
      ...projects.flatMap((p) => [p.name, p.description]),
      ...videos.map((v) => v.title),
      ...experience.flatMap((x) => [x.when, x.role, x.where, ...x.points, ...(x.tag ? [x.tag] : [])]),
      ...stack.flatMap((g) => [g.title, ...g.items.map((i) => i.name)]),
      ...certifications.flatMap((c) => [c.name, c.detail, c.issuer]),
    ];
    expect(texts.every(isFilled)).toBe(true);
  });

  it('no máximo um projeto em destaque', () => {
    expect(projects.filter((p) => p.featured).length).toBeLessThanOrEqual(1);
  });

  it('calcula o progresso de uma trilha', () => {
    const p = trackProgress(roadmap[0]);
    expect(p.total).toBe(17);
    expect(p.done).toBe(10);
    expect(p.percent).toBe(59);
  });

  it('redes sociais têm link https e o e-mail tem mailto', () => {
    expect(links.map((l) => l.label)).toEqual(['LinkedIn', 'GitHub', 'Instagram', 'E-mail']);
    expect(links.every((l) => l.url?.startsWith(l.label === 'E-mail' ? 'mailto:' : 'https://'))).toBe(true);
  });

  it('trilha vazia não divide por zero', () => {
    expect(trackProgress({ id: 'x', label: 'x', modules: [] })).toEqual({ done: 0, total: 0, percent: 0 });
  });
});

/**
 * Observabilidade com PostHog, sem cookies: mapa de calor, cliques e eventos do site.
 * 1. Crie um projeto em posthog.com e cole a chave pública (phc_...) em POSTHOG_KEY.
 * 2. Nas configurações do projeto, ative "Heatmaps" e "Autocapture".
 * Sem chave, nada é carregado. Quem usa "Do Not Track" não é contado.
 */
const POSTHOG_KEY = '';
const POSTHOG_HOST = 'https://us.i.posthog.com';
const POSTHOG_ASSETS = 'https://us-assets.i.posthog.com';

type Props = Record<string, string | number | boolean>;
interface PostHog { __loaded?: boolean; init: (key: string, opts: Record<string, unknown>) => void; capture: (event: string, props?: Props) => void; register: (props: Props) => void }
declare global { interface Window { posthog?: PostHog } }

const queue: [string, Props | undefined][] = [];
const ready = () => typeof window !== 'undefined' && window.posthog?.__loaded === true;

/** Registra um evento. Antes do PostHog carregar, guarda na fila. */
export function track(event: string, props?: Props) {
  if (!POSTHOG_KEY || typeof window === 'undefined') return;
  try { if (ready()) window.posthog!.capture(event, props); else queue.push([event, props]); } catch { /* nunca quebra o site */ }
}

/** Propriedade enviada junto com todos os eventos (ex.: idioma). */
export function setProperty(props: Props) {
  try { if (ready()) window.posthog!.register(props); } catch { /* ignorado */ }
}

const sectionOf = (el: Element) => el.closest('section[id]')?.id ?? (el.closest('header') ? 'header' : 'other');

/** Carrega o PostHog e passa a registrar cliques em links. Chame uma vez no navegador. */
export function initAnalytics() {
  if (!POSTHOG_KEY || typeof document === 'undefined') return;
  const script = document.createElement('script');
  script.src = `${POSTHOG_ASSETS}/static/array.js`;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.onload = () => {
    try {
      window.posthog?.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        persistence: 'memory', disable_persistence: true, respect_dnt: true, ip: false,
        autocapture: true, capture_pageview: true, capture_pageleave: true, enable_heatmaps: true, rageclick: true,
        disable_session_recording: true,
        loaded: (ph: PostHog) => {
          ph.register({ lang: document.documentElement.lang.startsWith('pt') ? 'pt' : 'en' });
          queue.splice(0).forEach(([e, p]) => ph.capture(e, p));
        },
      });
    } catch { /* ignorado */ }
  };
  document.head.appendChild(script);

  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') ?? '';
    track(href.startsWith('#') ? 'nav_click' : 'link_click', { href, text: (a.textContent ?? '').trim().slice(0, 60), section: sectionOf(a) });
  }, { capture: true });
}

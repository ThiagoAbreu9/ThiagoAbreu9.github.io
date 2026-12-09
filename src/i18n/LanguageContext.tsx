import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang, Text } from '../content/types';
import { strings, type Strings } from './strings';
import { setProperty, track } from '../lib/analytics';

const STORAGE_KEY = 'lang';

interface LanguageValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Textos fixos da interface no idioma atual. */
  s: Strings;
  /** Escolhe o idioma certo de um texto bilíngue. */
  t: (text: Text) => string;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children, initial = 'en' }: { children: ReactNode; initial?: Lang }) {
  // O HTML pré-renderizado é sempre em inglês; a escolha salva só é aplicada depois de hidratar.
  const [lang, setLangState] = useState<Lang>(initial);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') setLangState(saved);
      if (saved !== 'pt') document.documentElement.classList.remove('lang-pending');
    } catch { document.documentElement.classList.remove('lang-pending'); /* localStorage bloqueado: fica em inglês */ }
  }, []);

  // Roda antes da pintura: troca o idioma e só então mostra a página (ver .lang-pending no global.css).
  useLayoutEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    if (lang === 'pt') document.documentElement.classList.remove('lang-pending');
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* ignorado */ }
    track('lang_change', { lang: next });
    setProperty({ lang: next });
  }, []);

  const value = useMemo<LanguageValue>(() => ({
    lang,
    setLang,
    s: strings[lang],
    t: (text) => (typeof text === 'string' ? text : text[lang === 'en' ? 0 : 1]),
  }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage precisa estar dentro de <LanguageProvider>');
  return ctx;
}

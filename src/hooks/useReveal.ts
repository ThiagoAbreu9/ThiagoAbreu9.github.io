import { useCallback } from 'react';

let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer || typeof window === 'undefined' || !('IntersectionObserver' in window)) return observer;
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer?.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  return observer;
}

/**
 * Animação de entrada ao rolar. Use com `className="rv"` e `ref={reveal}`.
 * Sem IntersectionObserver (ou sem JS), o elemento aparece direto.
 */
export function useReveal() {
  return useCallback((el: HTMLElement | null) => {
    if (!el) return;
    const io = getObserver();
    if (io) io.observe(el);
    else el.classList.add('in');
  }, []);
}

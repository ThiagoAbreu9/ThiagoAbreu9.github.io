import { useEffect, useState } from 'react';

/** Estado que lembra o valor no localStorage (lido só depois de hidratar, para não divergir do HTML). */
export function usePersistentState<T>(key: string, initial: T, isValid: (v: unknown) => v is T) {
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) { const parsed: unknown = JSON.parse(raw); if (isValid(parsed)) setValue(parsed); }
    } catch { /* ignorado */ }
  }, [key, isValid]);

  const set = (next: T) => {
    setValue(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* ignorado */ }
  };

  return [value, set] as const;
}

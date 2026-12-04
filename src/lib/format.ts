/** Data por extenso no idioma, sempre em UTC para o HTML do build bater com o do navegador. */
export function formatDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
}

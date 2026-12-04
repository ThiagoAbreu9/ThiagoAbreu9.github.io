import type { Strings } from '../../i18n/strings';

/** Seções que aparecem no menu, na ordem da página. */
export const navItems = [
  { id: 'now', label: (s: Strings) => s.navNow },
  { id: 'roadmap', label: (s: Strings) => s.navRoadmap },
  { id: 'projects', label: (s: Strings) => s.navProjects },
  { id: 'videos', label: (s: Strings) => s.navVideos },
  { id: 'about', label: (s: Strings) => s.navAbout },
  { id: 'follow', label: (s: Strings) => s.navFollow },
] as const;

export const navIds = navItems.map((n) => n.id);

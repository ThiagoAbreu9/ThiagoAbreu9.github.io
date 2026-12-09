import type { Strings } from '../../i18n/strings';
import type { RoutePath } from '../../routes';

/** Páginas que aparecem no menu. */
export const navItems: { path: RoutePath; label: (s: Strings) => string }[] = [
  { path: '/', label: (s) => s.navHome },
  { path: '/roadmap', label: (s) => s.navRoadmap },
  { path: '/projects', label: (s) => s.navProjects },
  { path: '/about', label: (s) => s.navAbout },
];

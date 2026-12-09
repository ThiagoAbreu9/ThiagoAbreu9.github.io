import type { Strings } from '../../i18n/strings';
import type { RoutePath } from '../../routes';

/** Páginas que aparecem no menu. */
/** `href` com # leva a uma seção da home. */
export const navItems: { path: RoutePath; href: string; label: (s: Strings) => string }[] = [
  { path: '/', href: '/', label: (s) => s.navHome },
  { path: '/roadmap', href: '/roadmap', label: (s) => s.navRoadmap },
  { path: '/projects', href: '/projects', label: (s) => s.navProjects },
  { path: '/', href: '/#about', label: (s) => s.navAbout },
];

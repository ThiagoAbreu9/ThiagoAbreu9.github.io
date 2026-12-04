/// <reference types="vite/client" />
declare const __BUILD_DATE__: string;
interface Window { __SITE_READY__?: boolean }
declare module '*.module.css' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}

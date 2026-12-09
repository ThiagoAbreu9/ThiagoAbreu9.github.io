import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { About, Hero, Now, Projects, Roadmap, Stack } from './components/sections';
import { LanguageProvider } from './i18n/LanguageContext';
import type { RoutePath } from './routes';

function Page({ path }: { path: RoutePath }) {
  switch (path) {
    case '/roadmap': return <Roadmap page />;
    case '/projects': return <Projects page />;
    case '/about': return <><About page /><Stack /></>;
    default: return <><Hero /><Now /></>;
  }
}

export function App({ path = '/' }: { path?: RoutePath }) {
  return (
    <LanguageProvider>
      <Header path={path} />
      <main className="wrap">
        <Page path={path} />
        <Footer />
      </main>
    </LanguageProvider>
  );
}

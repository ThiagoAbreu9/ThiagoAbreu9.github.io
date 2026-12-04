import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { About, Follow, Hero, Now, Projects, Roadmap, Stack, Videos } from './components/sections';
import { LanguageProvider } from './i18n/LanguageContext';

export function App() {
  return (
    <LanguageProvider>
      <Header />
      <main className="wrap">
        <Hero />
        <Now />
        <Roadmap />
        <Projects />
        <Videos />
        <About />
        <Stack />
        <Follow />
        <Footer />
      </main>
    </LanguageProvider>
  );
}

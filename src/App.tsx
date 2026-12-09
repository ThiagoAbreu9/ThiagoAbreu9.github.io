import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { About, Hero, Now, Projects, Roadmap, Stack } from './components/sections';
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
        <About />
        <Stack />
        <Footer />
      </main>
    </LanguageProvider>
  );
}

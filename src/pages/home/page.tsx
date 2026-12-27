import useReveal from '@/hooks/useReveal';
import Header from './components/Header';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import Services from './components/Services';
import Expertise from './components/Expertise';
import Stats from './components/Stats';
import Why from './components/Why';
import Process from './components/Process';
import Work from './components/Work';
import Cta from './components/Cta';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  useReveal();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Welcome />
        <Services />
        <Expertise />
        <Stats />
        <Why />
        <Process />
        <Work />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

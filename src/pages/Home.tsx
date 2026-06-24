import { Preloader } from '@/sections/Preloader';
import { Hero } from '@/sections/Hero';
import { Marquee } from '@/sections/Marquee';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { Services } from '@/sections/Services';
import { DesignProcess } from '@/sections/DesignProcess';
import { Experience } from '@/sections/Experience';
import { Contact } from '@/sections/Contact';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Services />
      <DesignProcess />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}

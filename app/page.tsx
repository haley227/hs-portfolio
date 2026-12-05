import { Header } from './components/Header';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Experience } from './components/sections/Experience';
import { Focus } from './components/sections/Focus';
import { Footer } from './components/sections/Footer';
import { Hero } from './components/sections/Hero';
import { Work } from './components/sections/Work';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-page px-6 sm:px-10">
        <Hero />
        <About />
        <Focus />
        <Experience />
        <Work />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

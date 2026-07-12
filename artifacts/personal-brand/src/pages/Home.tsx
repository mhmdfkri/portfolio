import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Expertise from '@/components/sections/Expertise';
import Projects from '@/components/sections/Projects';
import Metrics from '@/components/sections/Metrics';
import Services from '@/components/sections/Services';
import Skills from '@/components/sections/Skills';
import Timeline from '@/components/sections/Timeline';
import Research from '@/components/sections/Research';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col relative w-full overflow-x-hidden">
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Metrics />
        <Services />
        <Skills />
        <Timeline />
        <Research />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

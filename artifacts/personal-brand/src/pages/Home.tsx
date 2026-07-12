import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Expertise from '@/components/sections/Expertise';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Certifications from '@/components/sections/Certifications';
import Timeline from '@/components/sections/Timeline';
import Teaching from '@/components/sections/Teaching';
import TechnicalWriting from '@/components/sections/TechnicalWriting';
import DigitalMarketing from '@/components/sections/DigitalMarketing';
import ProjectManagement from '@/components/sections/ProjectManagement';
import AIAndTechnology from '@/components/sections/AIAndTechnology';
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
        <Skills />
        <Certifications />
        <Timeline />
        <Teaching />
        <TechnicalWriting />
        <DigitalMarketing />
        <ProjectManagement />
        <AIAndTechnology />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

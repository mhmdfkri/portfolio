import { useState } from 'react';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Expertise from '@/components/sections/Expertise';
import Projects from '@/components/sections/Projects';
import Certifications from '@/components/sections/Certifications';
import Tools from '@/components/sections/Tools';
import Contact from '@/components/sections/Contact';
import AIChatAssistant from '@/components/sections/AIChatAssistant';
import { PERSONAS } from '@/data/personas';
import { Language } from '@/data/translations';

export default function Home() {
  const [selectedPersona, setSelectedPersona] = useState(PERSONAS[0]);
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('language');
      if (saved === 'en' || saved === 'id' || saved === 'ja') {
        return saved as Language;
      }
    } catch {}
    return 'en';
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('language', lang);
    } catch {}
  };

  return (
    <div className="min-h-[100dvh] flex flex-col relative w-full overflow-x-hidden">
      <Navigation language={language} setLanguage={handleSetLanguage} />
      <main className="flex-1 w-full">
        <Hero selectedPersona={selectedPersona} setSelectedPersona={setSelectedPersona} language={language} />
        <About selectedPersona={selectedPersona} language={language} />
        <Certifications selectedPersona={selectedPersona} language={language} />
        <Tools language={language} />
        <Expertise selectedPersona={selectedPersona} language={language} />
        <Projects selectedPersona={selectedPersona} language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
      <AIChatAssistant language={language} />
    </div>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { TimingsSection } from './components/TimingsSection';
import type { MenuCategory } from './data/restaurantData';

const SECTION_IDS = ['home', 'menu', 'about', 'timings', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeMenuCategory, setActiveMenuCategory] =
    useState<MenuCategory>('Starters');

  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5E9D0]">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroSection
          onNavigate={scrollToSection}
          onSelectMenuCategory={setActiveMenuCategory}
        />

        <MenuSection
          activeCategory={activeMenuCategory}
          onCategoryChange={setActiveMenuCategory}
          onReserveClick={() => scrollToSection('contact')}
        />

        <AboutSection />

        <TimingsSection onReserveClick={() => scrollToSection('contact')} />

        <ReservationSection />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}

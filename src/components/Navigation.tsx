'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Navigation() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeSection, setActiveSection] = useState('landing');

  const sections = useMemo(() => [
    { id: 'landing', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ], []);

  useEffect(() => {
    // Set active section based on URL parameter
    const section = searchParams.get('section');
    if (section && sections.some(s => s.id === section)) {
      setActiveSection(section);
    }
  }, [searchParams, sections]);

  // Listen for scroll events to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['landing', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      
      // Update URL with section parameter
      const url = new URL(window.location.href);
      url.searchParams.set('section', sectionId);
      router.push(url.toString(), { scroll: false });
    }
  };

  return (
    <nav className="fixed left-8 top-1/2 transform -translate-y-1/2 z-50 floating-nav">
      <div className="bg-white/90 backdrop-blur-md border border-blue-500/30 rounded-2xl p-4 shadow-2xl shadow-blue-500/20">
        <div className="flex flex-col space-y-4">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => navigateToSection(section.id)}
              className={`nav-item group relative px-4 py-3 rounded-xl transition-all duration-300 text-sm font-medium ${
                activeSection === section.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50 scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
              title={section.label}
            >
              <span className="relative z-10">{section.label}</span>
              
              {/* Hover effect background */}
              <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                activeSection === section.id
                  ? 'bg-blue-600'
                  : 'bg-gray-200/0 group-hover:bg-gray-200/50'
              }`}></div>
              
              {/* Active indicator */}
              {activeSection === section.id && (
                <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-blue-400 rounded-r-full"></div>
              )}
              
              {/* Hover glow effect */}
              <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                activeSection === section.id
                  ? 'shadow-lg shadow-blue-500/50'
                  : 'group-hover:shadow-md group-hover:shadow-blue-500/20'
              }`}></div>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

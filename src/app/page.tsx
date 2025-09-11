
'use client';

import { useState, useEffect, Suspense, useMemo, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function PortfolioContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedProject, setSelectedProject] = useState<typeof portfolioData.projects[0] | null>(null);

  // Mock data - replace with your actual information
  const portfolioData = {
    name: "Your Name",
    industry: "Cybersecurity Professional",
    statement: "Securing the digital frontier, one line of code at a time",
    about: "I am a passionate cybersecurity student pursuing my degree in Computer Science with a focus on cybersecurity. Currently studying at [Your University], I am dedicated to learning the latest security technologies and methodologies to protect organizations from evolving cyber threats.",
    projects: [
      {
        id: 1,
        title: "Network Security Scanner",
        description: "A comprehensive network vulnerability scanner built with Python that identifies potential security weaknesses in network infrastructure.",
        tools: ["Python", "Nmap", "SQLite", "Flask"],
        image: "/project1.jpg"
      },
      {
        id: 2,
        title: "Password Manager",
        description: "A secure password management application with encryption and biometric authentication features.",
        tools: ["React", "Node.js", "MongoDB", "AES-256"],
        image: "/project2.jpg"
      },
      {
        id: 3,
        title: "Malware Detection System",
        description: "Machine learning-based malware detection system that analyzes file behavior patterns to identify malicious software.",
        tools: ["Python", "TensorFlow", "Docker", "Redis"],
        image: "/project3.jpg"
      }
    ],
    contact: {
      linkedin: "https://linkedin.com/in/yourprofile",
      email: "your.email@outlook.com",
      phone: "+1 (555) 123-4567"
    }
  };

  const sections = useMemo(() => [
    { id: 'landing', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ], []);

  const scrollToSection = useCallback((sectionId: string, updateUrl: boolean = true) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      
      if (updateUrl) {
        const url = new URL(window.location.href);
        url.searchParams.set('section', sectionId);
        router.push(url.toString(), { scroll: false });
      }
    }
  }, [router]);

  // Handle URL routing
  useEffect(() => {
    const section = searchParams.get('section');
    if (section && sections.some(s => s.id === section)) {
      scrollToSection(section, false);
    }
  }, [searchParams, sections, scrollToSection]);

  // Handle scroll-based active section detection
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['landing', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            // Update URL without triggering scroll
            const url = new URL(window.location.href);
            url.searchParams.set('section', section);
            window.history.replaceState({}, '', url.toString());
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-100 to-blue-900 text-gray-900">
      {/* Main Content */}
      <main className="w-full">
        {/* Landing Section */}
        <section id="landing" className="min-h-screen flex items-center justify-center relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-20 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <div className="absolute top-40 right-32 w-1 h-1 bg-blue-600 rounded-full animate-ping"></div>
            <div className="absolute bottom-32 left-40 w-3 h-3 bg-blue-400 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute bottom-20 right-20 w-1 h-1 bg-blue-600 rounded-full animate-ping delay-500"></div>
          </div>
          
          <div className="text-center z-10 max-w-4xl mx-auto px-8">
            <div className="mb-8">
              <div className="w-80 h-80 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-8xl font-bold shadow-2xl shadow-blue-500/30">
                👤
              </div>
            </div>
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
              {portfolioData.name}
            </h1>
            <h2 className="text-2xl text-blue-600 mb-6 font-mono">
              {portfolioData.industry}
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed mb-8">
              {portfolioData.statement}
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => scrollToSection('about')}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
              >
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen flex items-center justify-center py-20">
          <div className="max-w-4xl mx-auto px-8">
            <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-8 border border-blue-300/50">
              <p className="text-lg text-gray-700 leading-relaxed">
                {portfolioData.about}
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen py-20">
          <div className="max-w-6xl mx-auto px-8">
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
              Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolioData.projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white/80 backdrop-blur-sm rounded-lg p-6 border border-blue-300/50 hover:border-blue-500 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-blue-400/20"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="w-full h-48 bg-blue-100/80 rounded-lg mb-4 flex items-center justify-center text-4xl">
                    💻
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tools.slice(0, 3).map((tool) => (
                      <span key={tool} className="px-2 py-1 bg-blue-600 text-xs rounded">
                        {tool}
                      </span>
                    ))}
                    {project.tools.length > 3 && (
                      <span className="px-2 py-1 bg-gray-400 text-xs rounded">
                        +{project.tools.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen flex items-center justify-center py-20">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <div className="flex justify-center space-x-8">
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-2xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
                title="LinkedIn"
              >
                💼
              </a>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="w-16 h-16 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-2xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
                title="Email"
              >
                📧
              </a>
              <a
                href={`tel:${portfolioData.contact.phone}`}
                className="w-16 h-16 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-2xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
                title="Phone"
              >
                📱
              </a>
            </div>
            <p className="mt-8 text-gray-700">
              Ready to discuss cybersecurity opportunities
            </p>
          </div>
        </section>
      </main>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-blue-300/50">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-gray-800">{selectedProject.title}</h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-gray-600 hover:text-gray-900 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="w-full h-48 bg-blue-100/80 rounded-lg mb-6 flex items-center justify-center text-4xl">
              💻
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">{selectedProject.description}</p>
            <div>
              <h4 className="text-lg font-semibold mb-3 text-gray-800">Technologies Used:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tools.map((tool) => (
                  <span key={tool} className="px-3 py-1 bg-blue-600 text-sm rounded">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Portfolio() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-100 to-blue-900 text-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <PortfolioContent />
    </Suspense>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Image from "next/image";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');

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

  const sections = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: '👤' },
    { id: 'projects', label: 'Projects', icon: '💻' },
    { id: 'contact', label: 'Contact', icon: '📧' }
  ];

  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact'];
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

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation Bar */}
      <nav className="fixed left-0 top-0 h-full w-20 bg-gray-900 border-r border-blue-500 z-50 flex flex-col items-center py-8 space-y-6">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-all duration-300 ${
              activeSection === section.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
            title={section.label}
          >
            {section.icon}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="ml-20">
        {/* Home Section */}
        <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-blue-900 relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-20 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <div className="absolute top-40 right-32 w-1 h-1 bg-white rounded-full animate-ping"></div>
            <div className="absolute bottom-32 left-40 w-3 h-3 bg-blue-400 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute bottom-20 right-20 w-1 h-1 bg-white rounded-full animate-ping delay-500"></div>
          </div>
          
          <div className="text-center z-10 max-w-4xl mx-auto px-8">
            <div className="mb-8">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-6xl font-bold">
                👤
              </div>
            </div>
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
              {portfolioData.name}
            </h1>
            <h2 className="text-2xl text-blue-400 mb-6 font-mono">
              {portfolioData.industry}
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              {portfolioData.statement}
            </p>
            <div className="mt-8 flex justify-center">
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
        <section id="about" className="min-h-screen flex items-center justify-center bg-gray-900 py-20">
          <div className="max-w-4xl mx-auto px-8">
            <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <p className="text-lg text-gray-300 leading-relaxed">
                {portfolioData.about}
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen py-20 bg-black">
          <div className="max-w-6xl mx-auto px-8">
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
              Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolioData.projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-blue-500/20"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="w-full h-48 bg-gray-800 rounded-lg mb-4 flex items-center justify-center text-4xl">
                    💻
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-blue-400">{project.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-3">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tools.slice(0, 3).map((tool) => (
                      <span key={tool} className="px-2 py-1 bg-blue-600 text-xs rounded">
                        {tool}
                      </span>
                    ))}
                    {project.tools.length > 3 && (
                      <span className="px-2 py-1 bg-gray-600 text-xs rounded">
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
        <section id="contact" className="min-h-screen flex items-center justify-center bg-gray-900 py-20">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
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
            <p className="mt-8 text-gray-400">
              Ready to discuss cybersecurity opportunities
            </p>
          </div>
        </section>
      </main>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-gray-700">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-blue-400">{selectedProject.title}</h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            <div className="w-full h-48 bg-gray-800 rounded-lg mb-6 flex items-center justify-center text-4xl">
              💻
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">{selectedProject.description}</p>
            <div>
              <h4 className="text-lg font-semibold mb-3 text-white">Technologies Used:</h4>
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

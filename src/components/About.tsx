import React, { useState, useEffect, useRef } from 'react';
import { Download, Award, GraduationCap, Briefcase } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const headerHeight = 80;
      const offset = window.innerHeight * 0.05;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = `${import.meta.env.BASE_URL}Aravindhan_P_Resume.pdf`;
    link.setAttribute('download', 'Aravindhan_P_Resume.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const awards = [
    {
      title: 'Creative All-Rounder Award',
      meta: 'December 2026 · ProcessDrive India',
      description: 'Recognized for graphic design, UI/UX, motion graphics, video and AI visual creativity.'
    },
    {
      title: 'Extra Mile Award 2025',
      meta: 'ProcessDrive India',
      description: 'Design initiative contributions across brands.'
    },
    {
      title: 'Best Performer Award',
      meta: 'ProcessDrive India',
      description: 'Quality work across graphic design, motion graphics and UI/UX.'
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-slate-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-coral-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Beyond the <span className="text-coral-400">Pixels</span>
          </h2>
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-slate-300 leading-relaxed">
            <p>
              Lead Designer with <span className="text-white font-semibold">4.5+ years of experience</span> across graphic design, UI/UX, motion graphics, video editing, and AI-powered visual creation.
            </p>
            <p>
              I lead multidisciplinary workflows, develop brand identities and digital experiences, and combine generative AI with traditional production to deliver compelling visual stories—from concept and storyboard to final output.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-10">
            <div className="bg-slate-700/40 backdrop-blur-sm border border-slate-600/60 rounded-2xl p-5">
              <div className="w-10 h-10 bg-coral-500/20 rounded-xl flex items-center justify-center text-coral-400 mx-auto mb-3">
                <Briefcase className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-white">4.5+ Years</p>
              <p className="text-sm text-slate-400 mt-1">Design, Motion & AI Production</p>
            </div>
            <div className="bg-slate-700/40 backdrop-blur-sm border border-slate-600/60 rounded-2xl p-5">
              <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 mx-auto mb-3">
                <Award className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-white">3 Awards</p>
              <p className="text-sm text-slate-400 mt-1">At ProcessDrive India</p>
            </div>
            <div className="bg-slate-700/40 backdrop-blur-sm border border-slate-600/60 rounded-2xl p-5">
              <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400 mx-auto mb-3">
                <GraduationCap className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-white">B.E. ECE</p>
              <p className="text-sm text-slate-400 mt-1">GCE Dharmapuri · 2017–2021</p>
            </div>
          </div>

          {/* Awards & Education */}
          <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto mt-10 text-left">
            {awards.map((award, index) => (
              <div
                key={index}
                className="bg-slate-900/50 border border-slate-700 hover:border-coral-400/50 rounded-2xl p-5 transition-colors duration-300"
              >
                <div className="flex items-center space-x-2 text-coral-400 mb-2">
                  <Award className="w-4 h-4 flex-shrink-0" />
                  <span className="text-xs font-semibold uppercase tracking-wide">{award.meta}</span>
                </div>
                <h3 className="text-white font-bold text-base mb-1">{award.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{award.description}</p>
              </div>
            ))}
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <button 
              onClick={() => scrollToSection('projects')}
              className="group bg-coral-500 hover:bg-coral-600 text-white px-8 py-3 rounded-full font-semibold flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-coral-500/25 hover:scale-105"
            >
              <span>Explore My Work</span>
            </button>
            
            <button 
              onClick={handleDownloadResume}
              className="group border-2 border-coral-400/50 bg-coral-400/10 backdrop-blur-sm text-coral-400 hover:bg-coral-400 hover:text-white px-8 py-3 rounded-full font-semibold flex items-center space-x-2 transition-all duration-300 hover:scale-105"
            >
              <Download className="w-5 h-5" />
              <span>Download Resume</span>
            </button>
            
            <button 
              onClick={() => scrollToSection('contact')}
              className="group border-2 border-slate-600 bg-slate-700/50 text-slate-200 hover:bg-slate-600 hover:text-white hover:border-slate-500 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              Let's Connect
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

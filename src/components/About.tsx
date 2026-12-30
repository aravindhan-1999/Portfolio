import { useState, useEffect, useRef } from 'react';
import { Download, Award, GraduationCap, Film, Palette, BadgeCheck, ExternalLink } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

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

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = `${import.meta.env.BASE_URL}Aravindhan_P_Resume.pdf`;
    link.setAttribute('download', 'Aravindhan_P_Resume.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stats = [
    { icon: <Palette className="w-5 h-5" />, value: '4.5+ Years', label: 'Design career' },
    { icon: <Film className="w-5 h-5" />, value: '3.5 Years', label: 'Motion graphics & video' },
    { icon: <Award className="w-5 h-5" />, value: '3 Awards', label: 'At ProcessDrive India' },
    { icon: <GraduationCap className="w-5 h-5" />, value: 'B.E. ECE', label: 'GCE Dharmapuri · 2017–2021' },
  ];

  const awards = [
    {
      title: 'Creative All-Rounder Award',
      meta: 'December 2026 · ProcessDrive India',
      description: 'Recognized for graphic design, UI/UX, motion graphics, video and AI visual creativity.'
    },
    {
      title: 'Extra Mile Award 2025',
      meta: 'ProcessDrive India',
      description: 'Recognized for performance and dedication in driving design initiatives across brands.'
    },
    {
      title: 'Best Performer Award',
      meta: 'ProcessDrive India',
      description: 'Recognized for quality work across graphic design, motion graphics and UI/UX.'
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-14 md:py-20 bg-slate-800 relative overflow-hidden scroll-mt-20">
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
            Beyond the <span className="text-coral-400">Pixels</span>
          </h2>
          <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 text-base sm:text-lg text-slate-300 leading-relaxed">
            <p>
              I'm a multidisciplinary creative designer and Lead Designer with <span className="text-white font-semibold">4.5+ years of experience</span> across graphic design, brand identity, UI/UX and creative production, including <span className="text-white font-semibold">3.5 years in motion graphics and video editing</span>.
            </p>
            <p>
              I design digital interfaces and marketing assets, create animated content in <span className="text-white font-semibold">Adobe After Effects</span>, and use AI-assisted video workflows. I also lead creative execution, mentor designers, and work with development, marketing and business teams from requirements through final delivery.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 max-w-5xl mx-auto mt-8 sm:mt-10">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-slate-700/40 backdrop-blur-sm border border-slate-600/60 rounded-2xl p-4 sm:p-5">
                <div className="w-10 h-10 bg-coral-500/15 rounded-xl flex items-center justify-center text-coral-400 mx-auto mb-3">
                  {stat.icon}
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Certification Banner */}
          <div className="max-w-5xl mx-auto mt-8 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-coral-500/10 border border-coral-400/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-coral-500/20 border border-coral-400/30 flex items-center justify-center text-coral-400 flex-shrink-0">
                <BadgeCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-coral-400">Certification · Anthropic</p>
                <h3 className="text-white font-bold text-lg">Claude Certified Associate – Foundations</h3>
                <p className="text-slate-400 text-xs mt-0.5">Issued: 30 October 2026 · Expires: 30 October 2027</p>
              </div>
            </div>
            <a
              href="https://www.credly.com/badges/432f4f2f-c08f-4daf-9b17-92e17e8d3c90"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-800 hover:bg-coral-500 text-slate-200 hover:text-white border border-slate-600 hover:border-coral-400 text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>Verify Badge</span>
              <ExternalLink className="w-4 h-4" />
            </a>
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
              type="button"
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

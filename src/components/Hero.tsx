import { useState, useEffect } from 'react';
import { ArrowRight, Play, Pause } from 'lucide-react';
import profile from '../assets/profile01.webp';

const WORK_SHOWCASE = [
  '2D Motion Graphics & After Effects',
  'Product Explainers & Launch Films',
  'AI Video Creation (Google Flow)',
  'Text, Logo & Character Animation',
  'Compositing, Tracking & Rotoscoping',
  'Video Editing & Color Grading',
];

const Hero = () => {
  const [currentWork, setCurrentWork] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentWork((prev) => (prev + 1) % WORK_SHOWCASE.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const scrollToSection = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const headerHeight = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      window.scrollTo({
        top: offsetPosition,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden bg-slate-900 py-12 md:py-16"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 left-20 w-72 h-72 bg-coral-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500 rounded-full filter blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff6b6b' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Avatar/Profile with attached green availability dot */}
        <div
          className={`mb-6 transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="relative w-40 h-40 mx-auto">
            <div className="w-40 h-40 rounded-full overflow-hidden border-8 border-white shadow-2xl">
              <img
                src={profile}
                alt="Aravindhan P"
                width={160}
                height={160}
                fetchPriority="high"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <span
              className="absolute bottom-2 right-2 w-7 h-7 bg-green-400 rounded-full border-4 border-white shadow-md"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Availability badge */}
        <div
          className={`mb-5 transition-all duration-500 delay-75 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs sm:text-sm font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>Available to join immediately</span>
          </span>
        </div>

        <div
          className={`transition-all duration-500 delay-150 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-5 leading-tight">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-coral-400 to-coral-600 bg-clip-text text-transparent whitespace-nowrap">
              Aravindhan P
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-3 max-w-3xl mx-auto leading-relaxed font-medium">
            Motion Graphics Designer <span className="text-coral-400">|</span> Video Editor{' '}
            <span className="text-coral-400">|</span> AI Video Editor
          </p>
          <p className="text-sm sm:text-base md:text-lg text-slate-400 mb-7 max-w-2xl mx-auto">
            3.5 years in motion graphics &amp; video within a 4.5+ year design career — crafting explainers, ads, reels, and launch films with Adobe After Effects &amp; Google Flow.
          </p>
        </div>

        {/* Dynamic Work Showcase */}
        <div
          className={`mb-9 flex items-center justify-center transition-all duration-500 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex items-center space-x-3 bg-slate-800/80 backdrop-blur-md rounded-full px-5 sm:px-7 py-3.5 border border-slate-700 max-w-full">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? 'Pause rotating highlights' : 'Play rotating highlights'}
              className="text-coral-400 hover:text-coral-300 transition-colors shrink-0 p-1 rounded-full"
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <span className="text-slate-200 text-sm sm:text-base font-medium min-w-0 sm:min-w-[260px] text-center truncate">
              {WORK_SHOWCASE[currentWork]}
            </span>
          </div>
        </div>

        {/* CTA Buttons: Watch Showreel (main) & View Projects (secondary) */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-500 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <button
            type="button"
            onClick={() => scrollToSection('showreel')}
            className="group w-full sm:w-auto justify-center bg-coral-500 hover:bg-coral-600 text-white px-8 py-4 rounded-full font-semibold flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-coral-500/25 hover:scale-105"
          >
            <Play size={18} className="fill-current" />
            <span>Watch Showreel</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="group w-full sm:w-auto justify-center border-2 border-slate-600 bg-slate-800/50 text-slate-200 hover:bg-slate-700 hover:text-white hover:border-slate-500 px-8 py-4 rounded-full font-semibold flex items-center space-x-2 transition-all duration-300 hover:scale-105"
          >
            <span>View Projects</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Scroll Indicator — hidden on mobile to avoid overlapping CTAs */}
      <div className="hidden md:block absolute bottom-6 left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-slate-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

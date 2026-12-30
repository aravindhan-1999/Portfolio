import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Download, ExternalLink } from 'lucide-react';
import profile from '../assets/profile01.webp';

const NAV_ITEMS = [
  { label: 'Home', id: 'hero' },
  { label: 'Showreel', id: 'showreel' },
  { label: 'Projects', id: 'projects' },
  { label: 'UI/UX', id: 'uiux' },
  { label: 'Works', id: 'gallery' },
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Journey', id: 'journey' },
  { label: 'Contact', id: 'contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    const performScroll = () => {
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

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(performScroll, 100);
    } else {
      performScroll();
    }
    setIsMobileMenuOpen(false);
  };

  const handleDownloadResume = () => {
    window.open(`${import.meta.env.BASE_URL}Aravindhan_P_Resume.pdf`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/95 backdrop-blur-md shadow-2xl border-b border-slate-700'
            : 'bg-slate-900/90 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-4 h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => (location.pathname === '/' ? scrollToSection('hero') : navigate('/'))}
              className="cursor-pointer group flex items-center space-x-3 shrink-0 text-left rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-400"
              aria-label="Go to top — Aravindhan P"
            >
              <div className="w-11 h-11 shrink-0 rounded-full overflow-hidden border-2 border-white shadow-lg group-hover:scale-105 transition-transform duration-300">
                <img
                  src={profile}
                  alt="Aravindhan P"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block whitespace-nowrap">
                <span className="block font-bold text-base xl:text-lg text-white leading-tight">
                  Aravindhan P
                </span>
                <span className="block text-xs text-slate-300 leading-tight mt-0.5">
                  Motion Graphics · Video Editor
                </span>
              </div>
            </button>

            {/* Desktop Navigation (xl and above) */}
            <nav aria-label="Primary navigation" className="hidden xl:flex items-center space-x-5 2xl:space-x-7">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="whitespace-nowrap text-sm font-medium text-slate-300 hover:text-coral-400 transition-colors duration-200 rounded-md px-1 py-1"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTA Buttons (xl and above) */}
            <div className="hidden xl:flex items-center space-x-3 shrink-0">
              <button
                type="button"
                onClick={handleDownloadResume}
                className="group whitespace-nowrap flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-coral-400 transition-colors duration-200"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Resume</span>
              </button>

              <a
                href="https://www.behance.net/aravindhan-19"
                target="_blank"
                rel="noopener noreferrer"
                className="group whitespace-nowrap bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-400 hover:to-coral-500 text-white px-5 py-2 rounded-full text-sm font-semibold flex items-center space-x-2 transition-all duration-200 hover:scale-105 shadow-lg"
              >
                <span>Behance</span>
                <ExternalLink className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            {/* Hamburger Menu Button (below xl) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden shrink-0 p-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors duration-200"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Menu Overlay (below xl) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 xl:hidden" id="mobile-navigation-drawer">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute top-24 left-4 right-4 max-h-[calc(100vh-7rem)] overflow-y-auto bg-slate-800/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-700">
            <nav aria-label="Mobile navigation" className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left text-slate-200 hover:text-coral-400 font-medium py-3 px-4 rounded-xl hover:bg-slate-700 transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-slate-700 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="w-full flex items-center justify-center space-x-2 text-slate-200 hover:text-coral-400 font-medium py-3 px-4 rounded-xl bg-slate-700/60 hover:bg-slate-700 transition-colors duration-200"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>

                <a
                  href="https://www.behance.net/aravindhan-19"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-400 hover:to-coral-500 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-colors duration-200 shadow-lg"
                >
                  <span>View Behance</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;

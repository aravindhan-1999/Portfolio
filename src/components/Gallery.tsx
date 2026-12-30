import React, { useState, useEffect, useRef } from 'react';
import { Play, Sparkles, Youtube, Instagram, ChevronDown, ChevronUp } from 'lucide-react';
import {
  SHOWCASE_WORKS,
  LOGO_SHEETS,
  WORK_CATEGORIES,
  SOCIAL_LINKS,
  WorkCategory,
  assetUrl,
} from '../data/portfolioData';
import LightboxModal, { LightboxItem } from './LightboxModal';

const getGridCols = (width: number) => {
  if (width >= 1280) return { works: 4, logos: 4 }; // xl
  if (width >= 1024) return { works: 3, logos: 4 }; // lg
  if (width >= 768) return { works: 2, logos: 3 };  // md
  if (width >= 640) return { works: 2, logos: 2 };  // sm
  return { works: 2, logos: 2 };                    // mobile
};

const Gallery = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<WorkCategory>('all');
  const [worksExpanded, setWorksExpanded] = useState(false);
  const [logosExpanded, setLogosExpanded] = useState(false);
  const [cols, setCols] = useState(() =>
    typeof window !== 'undefined' ? getGridCols(window.innerWidth) : { works: 4, logos: 4 }
  );
  const [workLightboxIdx, setWorkLightboxIdx] = useState<number | null>(null);
  const [logoLightboxIdx, setLogoLightboxIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const worksGridRef = useRef<HTMLDivElement>(null);
  const logosSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => setCols(getGridCols(window.innerWidth));
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const showLogosOnly = activeFilter === 'branding';
  const showLogoStrip = activeFilter === 'all' || activeFilter === 'branding';

  const filteredItems =
    activeFilter === 'all'
      ? SHOWCASE_WORKS
      : activeFilter === 'branding'
        ? []
        : SHOWCASE_WORKS.filter((item) => item.category === activeFilter);

  const initialWorksCount = cols.works * 2;
  const hasMoreWorks = filteredItems.length > initialWorksCount;
  const visibleWorks =
    worksExpanded || !hasMoreWorks ? filteredItems : filteredItems.slice(0, initialWorksCount);
  const remainingWorks = filteredItems.length - initialWorksCount;

  const initialLogosCount = cols.logos * 2;
  const hasMoreLogos = LOGO_SHEETS.length > initialLogosCount;
  const visibleLogos =
    logosExpanded || !hasMoreLogos ? LOGO_SHEETS : LOGO_SHEETS.slice(0, initialLogosCount);
  const remainingLogos = LOGO_SHEETS.length - initialLogosCount;

  const handleToggleWorks = () => {
    if (worksExpanded && worksGridRef.current) {
      const top = worksGridRef.current.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setWorksExpanded((prev) => !prev);
  };

  const handleToggleLogos = () => {
    if (logosExpanded && logosSectionRef.current) {
      const top = logosSectionRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setLogosExpanded((prev) => !prev);
  };

  const workLightboxItems: LightboxItem[] = filteredItems.map((item) => ({
    title: item.title,
    subtitle: item.project ? `${item.project} · ${item.subtitle}` : item.subtitle,
    categoryLabel: item.categoryLabel,
    description: item.description,
    image: item.image,
    video: item.video,
    tools: item.tools,
    silent: item.silent,
    scrollable: item.scrollable,
  }));

  const logoLightboxItems: LightboxItem[] = LOGO_SHEETS.map((logo) => ({
    title: logo.name,
    subtitle: logo.sector,
    categoryLabel: 'Brand Identity',
    description: 'Logo construction grid, color system, typography pairing, and application lockups.',
    image: logo.image,
    tools: ['Illustrator', 'Photoshop'],
  }));

  return (
    <section ref={sectionRef} id="gallery" className="py-14 md:py-20 bg-slate-800 relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-coral-500/15 border border-coral-400/30 text-coral-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Selected Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
            Creative <span className="text-coral-400">Archive</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Tap or click any piece to see it in full, with sound where available.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <a
              href={SOCIAL_LINKS.youtubeKutty}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-slate-900/80 hover:bg-red-500/20 border border-slate-700 hover:border-red-400/50 text-slate-200 text-sm font-medium transition-colors"
            >
              <Youtube className="w-4 h-4 text-red-400" />
              <span>@KuttyAnimations</span>
            </a>
            <a
              href={SOCIAL_LINKS.instagramSharp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-slate-900/80 hover:bg-pink-500/20 border border-slate-700 hover:border-pink-400/50 text-slate-200 text-sm font-medium transition-colors"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>@sharp_art_creations</span>
            </a>
          </div>
        </div>

        {/* Category Filters (exact 9 showreel categories) */}
        <div
          className={`flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-8 md:mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {WORK_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? SHOWCASE_WORKS.length + LOGO_SHEETS.length
                : cat.id === 'branding'
                  ? LOGO_SHEETS.length
                  : SHOWCASE_WORKS.filter((w) => w.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={activeFilter === cat.id}
                onClick={() => {
                  setActiveFilter(cat.id);
                  setWorksExpanded(false);
                  setLogosExpanded(false);
                  setWorkLightboxIdx(null);
                  setLogoLightboxIdx(null);
                }}
                className={`px-3.5 sm:px-4 py-2 rounded-full font-medium text-xs sm:text-sm transition-all duration-200 flex items-center space-x-2 ${
                  activeFilter === cat.id
                    ? 'bg-coral-500 text-white shadow-lg shadow-coral-500/25'
                    : 'bg-slate-700/80 text-slate-300 hover:bg-slate-600 border border-slate-600'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    activeFilter === cat.id ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Minimal Visual-First Cards — Title ONLY on Hover */}
        {!showLogosOnly && filteredItems.length > 0 && (
          <div ref={worksGridRef} className="mb-16">
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
              {visibleWorks.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setWorkLightboxIdx(idx)}
                  aria-label={item.title}
                  className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-700/60 hover:border-coral-400/80 shadow-lg transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-coral-400"
                >
                  <img
                    src={assetUrl(item.image)}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      item.scrollable
                        ? 'object-top'
                        : item.aspect === 'portrait' || item.category === 'character'
                          ? 'object-center'
                          : 'object-top'
                    } group-hover:scale-105 transition-transform duration-500`}
                  />

                  {/* Minimal hover scrim showing ONLY the project title */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 touch:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-4 text-left">
                    <h3 className="text-white font-semibold text-xs sm:text-base leading-snug translate-y-2 touch:translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
                      {item.title}
                    </h3>
                  </div>

                  {/* Subtle play icon only for videos (no text clutter) */}
                  {item.mediaType === 'video' && (
                    <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 group-hover:bg-coral-500/90 text-white backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                      <Play className="w-4 h-4 ml-0.5" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {hasMoreWorks && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={handleToggleWorks}
                  className="group inline-flex items-center space-x-2 px-7 py-3 rounded-full bg-slate-900/80 hover:bg-coral-500 text-slate-200 hover:text-white border border-slate-600 hover:border-coral-400 font-semibold text-sm shadow-lg transition-all duration-300 hover:scale-105"
                >
                  {worksExpanded ? (
                    <>
                      <span>See Less</span>
                      <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  ) : (
                    <>
                      <span>See More</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-slate-300 group-hover:text-white">
                        +{remainingWorks}
                      </span>
                      <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Brand Identity & Logo Systems — Minimal Hover-Title Cards */}
        {showLogoStrip && (
          <div
            ref={logosSectionRef}
            className={showLogosOnly ? '' : 'pt-12 border-t border-slate-700/70'}
          >
            <div className="mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Brand <span className="text-coral-400">Identity</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {visibleLogos.map((logo, idx) => (
                <button
                  key={logo.id}
                  onClick={() => setLogoLightboxIdx(idx)}
                  aria-label={logo.name}
                  className="group relative aspect-square w-full rounded-2xl overflow-hidden bg-white border border-slate-700/60 hover:border-coral-400/80 shadow-md transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-coral-400"
                >
                  <img
                    src={assetUrl(logo.image)}
                    alt={logo.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 touch:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-4 text-left">
                    <h4 className="text-white font-semibold text-xs sm:text-base leading-snug translate-y-2 touch:translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
                      {logo.name}
                    </h4>
                  </div>
                </button>
              ))}
            </div>

            {hasMoreLogos && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={handleToggleLogos}
                  className="group inline-flex items-center space-x-2 px-7 py-3 rounded-full bg-slate-900/80 hover:bg-coral-500 text-slate-200 hover:text-white border border-slate-600 hover:border-coral-400 font-semibold text-sm shadow-lg transition-all duration-300 hover:scale-105"
                >
                  {logosExpanded ? (
                    <>
                      <span>See Less</span>
                      <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  ) : (
                    <>
                      <span>See More</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-slate-300 group-hover:text-white">
                        +{remainingLogos}
                      </span>
                      <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <LightboxModal
        items={workLightboxItems}
        activeIndex={workLightboxIdx}
        onClose={() => setWorkLightboxIdx(null)}
        onNavigate={(idx) => setWorkLightboxIdx(idx)}
      />

      <LightboxModal
        items={logoLightboxItems}
        activeIndex={logoLightboxIdx}
        onClose={() => setLogoLightboxIdx(null)}
        onNavigate={(idx) => setLogoLightboxIdx(idx)}
      />
    </section>
  );
};

export default Gallery;

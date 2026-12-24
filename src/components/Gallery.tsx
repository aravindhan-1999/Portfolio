import React, { useState, useEffect, useRef } from 'react';
import { Play, Expand, Sparkles, Youtube, Instagram } from 'lucide-react';
import {
  SHOWCASE_WORKS,
  LOGO_SHEETS,
  WORK_CATEGORIES,
  SOCIAL_LINKS,
  WorkCategory,
  assetUrl,
} from '../data/portfolioData';
import LightboxModal, { LightboxItem } from './LightboxModal';

const Gallery = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<WorkCategory>('all');
  const [workLightboxIdx, setWorkLightboxIdx] = useState<number | null>(null);
  const [logoLightboxIdx, setLogoLightboxIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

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
    categoryLabel: 'Brand Identity System',
    description: `Complete visual identity presentation featuring logo construction grid, color palette, typography pairing, and application lockups.`,
    image: logo.image,
    tools: ['Illustrator', 'Photoshop'],
  }));

  return (
    <section ref={sectionRef} id="gallery" className="py-20 bg-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-coral-500/15 border border-coral-400/30 text-coral-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Archive</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Selected <span className="text-coral-400">Works</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Motion graphics, video editing &amp; VFX, 2D character animation, AI video, 3D &amp; Blender MCP, UI/UX, brand systems, and print design. Click any piece to inspect or play.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <a
              href={SOCIAL_LINKS.youtubeKutty}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-slate-900/80 hover:bg-red-500/20 border border-slate-700 hover:border-red-400/50 text-slate-200 text-sm font-medium transition-colors"
            >
              <Youtube className="w-4 h-4 text-red-400" />
              <span>YouTube · @KuttyAnimations</span>
            </a>
            <a
              href={SOCIAL_LINKS.instagramSharp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-slate-900/80 hover:bg-pink-500/20 border border-slate-700 hover:border-pink-400/50 text-slate-200 text-sm font-medium transition-colors"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>Instagram · @sharp_art_creations</span>
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div
          className={`flex flex-wrap justify-center gap-2.5 mb-12 transition-all duration-1000 delay-200 ${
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
                onClick={() => {
                  setActiveFilter(cat.id);
                  setWorkLightboxIdx(null);
                  setLogoLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-200 flex items-center space-x-2 ${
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

        {/* Main Works Grid */}
        {!showLogosOnly && filteredItems.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setWorkLightboxIdx(idx)}
                className="group text-left bg-slate-900/70 border border-slate-700/80 hover:border-coral-400/70 rounded-2xl overflow-hidden shadow-lg hover:shadow-coral-500/10 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-900/80 backdrop-blur-sm text-slate-100 border border-white/10">
                    {item.categoryLabel}
                  </span>

                  {/* Video / Expand Indicator */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 group-hover:bg-coral-500 text-white backdrop-blur-sm flex items-center justify-center transition-colors">
                    {item.mediaType === 'video' ? (
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    ) : (
                      <Expand className="w-3.5 h-3.5" />
                    )}
                  </div>

                  {item.mediaType === 'video' && (
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-coral-500/90 text-white text-[10px] font-bold uppercase tracking-wider">
                      {item.video ? (item.silent ? 'HD · 3D' : 'HD · Audio') : 'Video Still'}
                    </span>
                  )}
                  {item.scrollable && (
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-blue-600/90 text-white text-[10px] font-bold uppercase tracking-wider">
                      Full Page
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-white font-bold text-sm leading-snug group-hover:text-coral-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-1 line-clamp-1">{item.subtitle}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-800/80">
                    {item.tools.slice(0, 3).map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700/70"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Brand Identity & Logo Systems Grid */}
        {showLogoStrip && (
          <div className={showLogosOnly ? '' : 'pt-12 border-t border-slate-700/70'}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  Brand Identity &amp; <span className="text-coral-400">Logo Systems</span>
                </h3>
                <p className="text-slate-400 text-sm mt-1">
                  12 complete brand sheets featuring construction grids, typography, color systems, and lockups.
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Click any sheet to enlarge
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {LOGO_SHEETS.map((logo, idx) => (
                <button
                  key={logo.id}
                  onClick={() => setLogoLightboxIdx(idx)}
                  className="group text-left bg-slate-900/70 border border-slate-700/80 hover:border-coral-400/70 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-md"
                >
                  <div className="aspect-square bg-white overflow-hidden">
                    <img
                      src={assetUrl(logo.image)}
                      alt={`${logo.name} Brand Identity Sheet`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5">
                    <h4 className="text-white font-semibold text-sm group-hover:text-coral-400 transition-colors truncate">
                      {logo.name}
                    </h4>
                    <p className="text-slate-400 text-xs mt-0.5 truncate">{logo.sector}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox for Showcase Works */}
      <LightboxModal
        items={workLightboxItems}
        activeIndex={workLightboxIdx}
        onClose={() => setWorkLightboxIdx(null)}
        onNavigate={(idx) => setWorkLightboxIdx(idx)}
      />

      {/* Lightbox for Logo Identity Sheets */}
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

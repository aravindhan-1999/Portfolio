import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Play, Pause, Volume2, VolumeX, Expand, Award, Youtube, Instagram } from 'lucide-react';
import { SHOWCASE_WORKS, SOCIAL_LINKS, WorkItem, assetUrl } from '../data/portfolioData';
import LightboxModal, { LightboxItem } from './LightboxModal';

interface FeaturedProjectConfig {
  id: string;
  projectKey: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  heroImage: string;
  heroVideo?: string;
  gradient: string;
  externalLink?: { label: string; url: string; icon: 'youtube' | 'instagram' };
}

const FEATURED_PROJECTS: FeaturedProjectConfig[] = [
  {
    id: 'rentasst',
    projectKey: 'RentAsst',
    title: 'Smart Rental Platform',
    subtitle: 'RentAsst · Motion, AI Video, Brand & UI/UX',
    description:
      'Led motion graphics, AI mascot launch films, product explainers, NFC promo reels, award film, brand identity sheet, SaaS website UI, and 6-screen mobile app design—strictly curated from RentAsst deliverables.',
    category: 'Lead Project · Full Brand & Video',
    heroImage: 'works/ai/mascot-mobile.webp',
    heroVideo: 'works/ai/mascot-mobile.mp4',
    gradient: 'from-coral-500 to-coral-600',
  },
  {
    id: 'aim2c',
    projectKey: 'AIM2C',
    title: 'AIM2C',
    subtitle: 'Brand Motion & Creative Direction',
    description:
      'Lead Designer overseeing motion graphics, video direction, and brand-consistent visual execution for AIM2C—featuring the atmospheric spotlight logo reveal.',
    category: 'Lead Project · Motion & Brand',
    heroImage: 'works/motion/aim2c-intro.webp',
    heroVideo: 'works/motion/aim2c-intro.mp4',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'processdrive',
    projectKey: 'ProcessDrive',
    title: 'Enterprise Solutions Hub',
    subtitle: 'ProcessDrive · Web, Motion, Video & Vector Art',
    description:
      'Corporate website design with product mega-menus, geometric line-draw logo reveal, host video edit, HQ isometric architectural illustration, and the 11th Anniversary team illustration.',
    category: 'Enterprise Branding',
    heroImage: 'works/motion/pd-logo-reveal.webp',
    heroVideo: 'works/motion/pd-logo-reveal.mp4',
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    id: 'digitool365',
    projectKey: 'Digitool365',
    title: 'ERP SaaS Platform',
    subtitle: 'Digitool365 · Explainers, Motion, Brand & UI',
    description:
      'Complete digital creative suite featuring the isometric SaaS explainer, logo intro, animated operations scenes, dark motion backdrop, brand sheet, and ERP analytics dashboards.',
    category: 'Digital Creative Suite',
    heroImage: 'works/motion/digitool-explainer.webp',
    heroVideo: 'works/motion/digitool-explainer.mp4',
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    id: 'syfol',
    projectKey: 'SYFol',
    title: 'Ticketing & Support System',
    subtitle: 'SYFol · Explainer Animation & Vector Art',
    description:
      'Dedicated SYFol deliverables including the recreated workflow explainer film, orbital folder-hub network illustration, and stylized ticketing UI vector artwork.',
    category: 'Brand Revival & Explainer',
    heroImage: 'works/motion/syfol-explainer.webp',
    heroVideo: 'works/motion/syfol-explainer.mp4',
    gradient: 'from-emerald-500 to-emerald-600',
  },
  {
    id: 'kutty-animations',
    projectKey: 'Kutty Animations',
    title: 'Kutty Animations',
    subtitle: 'Character Design & 2D Comedy Animation',
    description:
      'YouTube channel and 2D animation studio showcasing rigged character comedies, lip-sync reels, 4K street walk-cycles, rig-ready T-pose sheets, and anime vector portraits.',
    category: '2D Animation & Characters',
    heroImage: 'works/char/careit-pulikesi.webp',
    heroVideo: 'works/char/careit-pulikesi.mp4',
    gradient: 'from-amber-500 to-orange-600',
    externalLink: {
      label: 'YouTube @KuttyAnimations',
      url: SOCIAL_LINKS.youtubeKutty,
      icon: 'youtube',
    },
  },
  {
    id: 'creative-lab',
    projectKey: 'Video & VFX Lab',
    title: 'Video Editing, VFX & 3D Lab',
    subtitle: 'Compositing · Motion Tracking · Blender MCP',
    description:
      'Personal R&D reels demonstrating After Effects rotoscoping and motion tracking, mini-me live-action composites, kinetic typography, Blender 3D shading pipelines, and Claude-to-Blender MCP automation.',
    category: 'Video Editing, VFX & 3D',
    heroImage: 'works/video/vfx-breakdown-reel.webp',
    heroVideo: 'works/video/vfx-breakdown-reel.mp4',
    gradient: 'from-pink-500 to-rose-600',
    externalLink: {
      label: 'Instagram @sharp_art_creations',
      url: SOCIAL_LINKS.instagramSharp,
      icon: 'instagram',
    },
  },
  {
    id: 'others',
    projectKey: 'External Client',
    title: 'External Clients & Print',
    subtitle: 'Multi-Brand UI, Print, Mascots & Vector Art',
    description:
      'Deliverables across external client brands: QDD solar & security brochures, The Dreamer Studio website, Iyarkai Oil mobile app, BNI event edit, Magic Bliss poster, The Cholas, KillerBeez, Eagle, and Kathadi.',
    category: 'Multi-Client Portfolio',
    heroImage: 'works/print/qdd-solar-brochure.webp',
    gradient: 'from-indigo-500 to-indigo-600',
  },
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.08 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const current = FEATURED_PROJECTS[activeProject];
  const projectWorks: WorkItem[] = SHOWCASE_WORKS.filter(
    (w) => w.project === current.projectKey
  );
  const previews = projectWorks.slice(0, 4);

  const lightboxItems: LightboxItem[] = projectWorks.map((p) => ({
    title: p.title,
    subtitle: `${current.title} · ${p.subtitle}`,
    categoryLabel: p.categoryLabel,
    description: p.description,
    image: p.image,
    video: p.video,
    tools: p.tools,
    silent: p.silent,
    scrollable: p.scrollable,
  }));

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid || !current.heroVideo) return;
    vid.muted = isMuted;
    vid.volume = 1;
    vid.play().then(() => setIsPlaying(true)).catch(() => {
      vid.muted = true;
      setIsMuted(true);
      vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    });
  }, [current.heroVideo, isMuted]);

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = heroVideoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (vid) {
      vid.muted = nextMuted;
      if (!nextMuted) {
        vid.volume = 1;
        vid.play().then(() => setIsPlaying(true)).catch(() => undefined);
      }
    }
  };

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => undefined);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleOpenHero = () => {
    if (heroVideoRef.current && !heroVideoRef.current.paused) {
      heroVideoRef.current.pause();
      setIsPlaying(false);
    }
    const heroIdx = projectWorks.findIndex((w) => w.image === current.heroImage);
    setLightboxIndex(heroIdx >= 0 ? heroIdx : 0);
  };

  return (
    <section ref={sectionRef} id="projects" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Featured <span className="text-coral-400">Projects</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Strictly separated case studies featuring full-length HD videos with original audio, mute/unmute controls, 2D character animation, AI video, 3D workflows, UI/UX, and client branding.
          </p>
        </div>

        {/* Project Navigation */}
        <div
          className={`flex flex-wrap justify-center gap-2.5 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {FEATURED_PROJECTS.map((project, index) => {
            const count = SHOWCASE_WORKS.filter((w) => w.project === project.projectKey).length;
            return (
              <button
                key={project.id}
                onClick={() => {
                  setActiveProject(index);
                  setLightboxIndex(null);
                  setIsPlaying(true);
                }}
                className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 flex items-center space-x-2 ${
                  activeProject === index
                    ? `bg-gradient-to-r ${project.gradient} text-white shadow-lg scale-105`
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-600'
                }`}
              >
                <span>{project.title}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    activeProject === index ? 'bg-white/20 text-white' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Project Card */}
        <div
          className={`bg-slate-800/50 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-slate-700 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Project Hero Video / Visual */}
            <div
              className="relative overflow-hidden bg-black min-h-[320px] lg:min-h-[450px] flex items-center justify-center group"
            >
              {current.heroVideo ? (
                <>
                  <video
                    ref={heroVideoRef}
                    key={current.heroVideo}
                    src={assetUrl(current.heroVideo)}
                    poster={assetUrl(current.heroImage)}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    onClick={handleTogglePlay}
                    className="w-full h-full max-h-[520px] object-contain cursor-pointer"
                  />

                  {/* Top-Right Controls: Mute/Unmute, Play/Pause, Expand */}
                  <div className="absolute top-4 right-4 z-10 flex items-center space-x-2">
                    <button
                      onClick={handleToggleMute}
                      className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-full bg-black/75 hover:bg-coral-500 text-white text-xs font-semibold border border-white/20 backdrop-blur-md transition-colors shadow-lg"
                      aria-label={isMuted ? 'Unmute project video' : 'Mute project video'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      <span>{isMuted ? 'Unmute' : 'Sound On'}</span>
                    </button>
                    <button
                      onClick={handleTogglePlay}
                      className="w-9 h-9 rounded-full bg-black/75 hover:bg-coral-500 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors shadow-lg"
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                    <button
                      onClick={handleOpenHero}
                      className="w-9 h-9 rounded-full bg-black/75 hover:bg-coral-500 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors shadow-lg"
                      aria-label="Open full-screen video player"
                      title="Expand full screen"
                    >
                      <Expand className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <button
                  onClick={handleOpenHero}
                  className="w-full h-full cursor-pointer relative overflow-hidden"
                >
                  <img
                    src={assetUrl(current.heroImage)}
                    alt={current.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                <span className="inline-block bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium border border-white/15">
                  {current.category}
                </span>
                {current.heroVideo && (
                  <span className="inline-flex items-center space-x-1 bg-black/60 backdrop-blur-md text-slate-200 px-2.5 py-1 rounded-full text-[11px] font-medium border border-white/15">
                    <span>HD · Original Audio</span>
                  </span>
                )}
              </div>
            </div>

            {/* Project Details */}
            <div className="p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${current.gradient} rounded-xl flex items-center justify-center text-white flex-shrink-0`}
                  >
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white">{current.title}</h3>
                    <p className="text-slate-300 font-medium text-sm">{current.subtitle}</p>
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed mb-6">{current.description}</p>

                {/* Strictly Matched Preview Strip */}
                {previews.length > 0 && (
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                      {projectWorks.length} Verified {projectWorks.length === 1 ? 'Deliverable' : 'Deliverables'} (click to play / inspect)
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {previews.map((item, idx) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            if (heroVideoRef.current) {
                              heroVideoRef.current.pause();
                              setIsPlaying(false);
                            }
                            setLightboxIndex(idx);
                          }}
                          className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 border border-slate-600/70 hover:border-coral-400 transition-all"
                          title={item.title}
                        >
                          <img
                            src={assetUrl(item.image)}
                            alt={item.title}
                            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
                          />
                          {item.video && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                              <div className="w-7 h-7 rounded-full bg-coral-500/90 text-white flex items-center justify-center">
                                <Play className="w-3.5 h-3.5 ml-0.5" />
                              </div>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-slate-700/40 border-l-4 border-coral-400 p-4 rounded-r-lg mb-6">
                  <p className="text-slate-200 text-sm font-medium italic">
                    "Every image, animation, and video shown here belongs exclusively to {current.title}."
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate(`/project/${current.id}`)}
                  className={`group bg-gradient-to-r ${current.gradient} hover:shadow-lg text-white px-6 py-3 rounded-full font-semibold flex items-center space-x-2 transition-all duration-300 hover:scale-105`}
                >
                  <span>View Case Study</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                {current.externalLink && (
                  <a
                    href={current.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-full font-semibold text-sm bg-slate-700/70 hover:bg-slate-600 text-white border border-slate-600 transition-colors"
                  >
                    {current.externalLink.icon === 'youtube' ? (
                      <Youtube className="w-4 h-4 text-red-400" />
                    ) : (
                      <Instagram className="w-4 h-4 text-pink-400" />
                    )}
                    <span>{current.externalLink.label}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
};

export default Projects;

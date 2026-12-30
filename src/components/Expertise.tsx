import React, { useState, useEffect, useRef } from 'react';
import { Film, Video, Palette, Users, Sparkles } from 'lucide-react';
import photoshopIcon from '../assets/photoshop.png';
import illustratorIcon from '../assets/illustrator.png';
import afterEffectsIcon from '../assets/after-effects.png';
import figmaIcon from '../assets/figma.png';
import davinciIcon from '../assets/DaVinci_Resolve.webp';
import canvaIcon from '../assets/Canva.png';
import blenderIcon from '../assets/Blender.png';
import premiereProIcon from '../assets/premiere-pro.png';

const TOOLS = [
  { name: 'Photoshop', icon: photoshopIcon, category: 'Design' },
  { name: 'Illustrator', icon: illustratorIcon, category: 'Design' },
  { name: 'Figma', icon: figmaIcon, category: 'Design' },
  { name: 'Canva', icon: canvaIcon, category: 'Design' },
  { name: 'After Effects', icon: afterEffectsIcon, category: 'Video & Motion' },
  { name: 'DaVinci Resolve', icon: davinciIcon, category: 'Video & Motion' },
  { name: 'Premiere Pro', icon: premiereProIcon, category: 'Video & Motion' },
  { name: 'Blender', icon: blenderIcon, category: 'Audio & 3D' },
];

const AI_AND_AUDIO_TOOLS = [
  {
    group: 'Generative AI',
    accent: 'text-coral-300 border-coral-400/30 bg-coral-500/10',
    items: ['Claude', 'ChatGPT', 'Gemini', 'Google Flow', 'Google Veo', 'Kling AI', 'Nano Banana', 'RunwayML'],
  },
  {
    group: 'Audio & 3D',
    accent: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
    items: ['ElevenLabs', 'HeyGen', 'Blender', 'Blender MCP', 'AI-assisted 3D workflows'],
  },
];

const EXPERTISE_AREAS = [
  {
    id: 'design',
    icon: <Palette className="w-6 h-6" />,
    title: 'Design & UI/UX',
    description: 'Brand identities, marketing creatives, websites, mobile apps and SaaS dashboards',
    services: [
      'Graphic Design',
      'Brand Identity',
      'UI/UX Design',
      'Wireframing & Prototyping',
      'Design Systems',
      'Responsive Web',
      'Mobile Apps',
      'Dashboards',
    ],
    tools: ['Figma', 'Photoshop', 'Illustrator', 'Canva'],
    gradient: 'from-blue-500 to-blue-600',
    accent: 'text-blue-300',
  },
  {
    id: 'motion',
    icon: <Film className="w-6 h-6" />,
    title: 'Motion Graphics & 2D',
    description: 'After Effects animation, compositing, tracking, rotoscoping and product explainers',
    services: [
      '2D Animation',
      'Text & Logo Animation',
      'Character Animation',
      'Product Explainers',
      'Compositing',
      'Motion Tracking',
      'Rotoscoping',
      'Storyboarding',
    ],
    tools: ['After Effects (Primary)', 'Illustrator', 'Photoshop'],
    gradient: 'from-coral-600 to-coral-700',
    accent: 'text-coral-300',
  },
  {
    id: 'video-ai',
    icon: <Video className="w-6 h-6" />,
    title: 'Video & AI Creation',
    description: 'Around 10 videos a month, 30–60 seconds each, using editing and AI video workflows',
    services: [
      'AI Visual Creation',
      'AI Video Editing',
      'Google Flow Workflows',
      'Prompt Engineering',
      'Video Editing',
      'Multilingual Launch Films',
      'Ads & Social Reels',
      'Visual Storytelling',
    ],
    tools: ['DaVinci Resolve', 'Premiere Pro', 'Google Flow', 'Google Veo', 'Kling AI', 'RunwayML', 'Nano Banana', 'Claude'],
    gradient: 'from-purple-500 to-purple-600',
    accent: 'text-purple-300',
  },
  {
    id: 'leadership',
    icon: <Users className="w-6 h-6" />,
    title: 'Leadership, 3D & Audio',
    description: 'Team mentoring, creative review and project coordination, plus 3D and voice workflows',
    services: [
      'Team Mentoring',
      'Creative Direction & Review',
      'Quality Control',
      'Project Coordination',
      'Requirement Analysis',
      'Workflow Management',
      '3D & AI-Assisted 3D',
      'Voice & Avatar Content',
    ],
    tools: ['Blender', 'Blender MCP', 'ElevenLabs', 'HeyGen'],
    gradient: 'from-emerald-600 to-emerald-700',
    accent: 'text-emerald-300',
  },
];

const Expertise = () => {
  const [activeExpertise, setActiveExpertise] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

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

  const selectTab = (index: number) => {
    setActiveExpertise(index);

    // On small screens, bring the tabs to the top so the new content is in view.
    const list = tabListRef.current;
    if (!list) return;
    const rect = list.getBoundingClientRect();
    if (rect.bottom > window.innerHeight * 0.55) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: rect.top + window.scrollY - 96,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = EXPERTISE_AREAS.length - 1;
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    setActiveExpertise(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section ref={sectionRef} id="expertise" className="py-14 md:py-20 bg-slate-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className={`text-center mb-8 md:mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Expertise &amp; <span className="text-coral-400">Tools</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto">
            Design, UI/UX, motion and AI video, with <span className="text-coral-400 font-semibold">Adobe After Effects</span> as my primary tool.
          </p>
        </div>

        {/* Tabs: 2 x 2 on phones, one row on desktop */}
        <div
          className={`transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div ref={tabListRef} role="tablist" aria-label="Areas of expertise" className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-4 sm:mb-6">
            {EXPERTISE_AREAS.map((area, index) => {
              const isActive = activeExpertise === index;
              return (
                <button
                  key={area.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`expertise-tab-${area.id}`}
                  aria-selected={isActive}
                  aria-controls={`expertise-panel-${area.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectTab(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`flex items-center gap-2.5 sm:gap-3 text-left rounded-2xl border p-3 sm:p-5 min-h-[64px] transition-colors duration-200 ${
                    isActive
                      ? `bg-gradient-to-br ${area.gradient} border-white/25 text-white shadow-lg`
                      : 'bg-slate-800/70 border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-slate-500'
                  }`}
                >
                  <span className={`shrink-0 ${isActive ? 'text-white' : area.accent}`} aria-hidden="true">
                    {area.icon}
                  </span>
                  <span className="text-sm sm:text-base lg:text-lg font-bold leading-snug">{area.title}</span>
                </button>
              );
            })}
          </div>

          {/* All panels share one grid cell, so the height stays the same between tabs */}
          <div className="grid mb-8">
            {EXPERTISE_AREAS.map((area, index) => {
              const isActive = activeExpertise === index;
              return (
                <div
                  key={area.id}
                  role="tabpanel"
                  id={`expertise-panel-${area.id}`}
                  aria-labelledby={`expertise-tab-${area.id}`}
                  aria-hidden={!isActive}
                  className={`[grid-area:1/1] bg-slate-800/60 rounded-3xl p-4 sm:p-8 border border-slate-700 transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 invisible pointer-events-none'
                  }`}
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{area.title}</h3>
                  <p className="text-slate-300 text-sm sm:text-base mt-1 mb-5">{area.description}</p>

                  <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3.5 mb-5">
                    {area.services.map((service) => (
                      <li
                        key={service}
                        className="bg-slate-700/50 rounded-xl px-3 sm:px-4 py-3 border border-slate-600/80 flex items-center gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 bg-coral-400 rounded-full shrink-0" aria-hidden="true" />
                        <span className="text-slate-100 font-medium text-xs sm:text-sm leading-snug">{service}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-slate-700 flex flex-wrap items-center gap-2">
                    <span className="text-slate-300 text-xs sm:text-sm font-semibold mr-1">Tools:</span>
                    {area.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 bg-slate-900/70 border border-slate-600 text-slate-200 text-xs sm:text-sm rounded-full"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Merged Software, Generative AI & Audio/3D Toolstack */}
        <div
          className={`bg-slate-800/40 backdrop-blur-sm rounded-3xl p-5 sm:p-8 border border-slate-700/80 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-4 mb-6">
            {TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="group bg-slate-700/40 hover:bg-slate-700/70 border border-slate-600/80 hover:border-coral-400/50 rounded-2xl px-1 py-3 sm:p-4 text-center transition-colors duration-200"
                title={tool.name}
              >
                <div className="w-9 h-9 sm:w-12 sm:h-12 mx-auto mb-2 flex items-center justify-center">
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    loading="lazy"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <p className="text-slate-200 font-medium text-[11px] sm:text-xs leading-tight">{tool.name}</p>
                <span className="hidden sm:inline-block mt-1.5 px-2 py-0.5 bg-slate-800/80 text-slate-300 text-[11px] rounded-full">
                  {tool.category}
                </span>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {AI_AND_AUDIO_TOOLS.map((stack) => (
              <div key={stack.group} className="bg-slate-900/50 border border-slate-700/80 rounded-2xl p-4 sm:p-5">
                <h4 className="text-white font-semibold text-sm sm:text-base mb-3 flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-coral-400" />
                  <span>{stack.group}</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium border ${stack.accent}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;

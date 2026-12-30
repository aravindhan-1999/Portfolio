import { useState, useEffect, useRef } from 'react';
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
    icon: <Film className="w-6 h-6 sm:w-7 sm:h-7" />,
    title: 'Motion Graphics & 2D',
    shortDesc: 'After Effects, 2D animation, compositing, tracking, rotoscoping & explainers',
    description: 'Primary tool: Adobe After Effects — 2D animation, compositing, tracking, rotoscoping & explainers',
    services: [
      '2D Animation',
      'Text & Logo Animation',
      'Compositing',
      'Motion Tracking',
      'Rotoscoping',
      'Character Animation',
      'Product Explainers',
      'Storyboarding',
    ],
    tools: ['After Effects (Primary)', 'Illustrator', 'Photoshop'],
    gradient: 'from-coral-500 to-coral-600',
  },
  {
    icon: <Video className="w-6 h-6 sm:w-7 sm:h-7" />,
    title: 'Video Editing & AI Video',
    shortDesc: '10+ videos/mo (30–60s) blending editorial pacing with Google Flow AI video',
    description: '10+ videos/month (30–60s) blending editorial pacing with Google Flow AI video creation',
    services: [
      'Video Editing',
      'AI Video Editing',
      'Google Flow Workflows',
      'Multilingual Launch Films',
      'Advertisements',
      'Social Media Reels',
      'Corporate Videos',
      'Visual Storytelling',
    ],
    tools: ['DaVinci Resolve', 'Premiere Pro', 'Google Flow', 'Google Veo', 'Kling AI', 'RunwayML', 'Nano Banana'],
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    icon: <Palette className="w-6 h-6 sm:w-7 sm:h-7" />,
    title: 'Design & Product',
    shortDesc: 'Brand identity, UI/UX, wireframing, prototyping, web, mobile & SaaS dashboards',
    description: 'Graphic design, brand identities, UI/UX, responsive web, mobile apps and SaaS dashboards',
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
    tools: ['Photoshop', 'Illustrator', 'Figma', 'Canva'],
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    icon: <Users className="w-6 h-6 sm:w-7 sm:h-7" />,
    title: 'Audio, 3D & Leadership',
    shortDesc: 'Claude Adobe setup, Blender MCP, voice/avatar workflows & team mentoring',
    description: 'Claude-assisted Adobe setup, Blender MCP & audio workflows paired with team mentoring',
    services: [
      'Claude Adobe Setup',
      'Prompt Engineering',
      '3D & AI-Assisted 3D',
      'Voice & Avatar Content',
      'Team Mentoring',
      'Creative Review',
      'Quality Control',
      'Workflow Management',
    ],
    tools: ['Claude', 'ChatGPT', 'Gemini', 'ElevenLabs', 'HeyGen', 'Blender', 'Blender MCP'],
    gradient: 'from-emerald-500 to-emerald-600',
  },
];

const Expertise = () => {
  const [activeExpertise, setActiveExpertise] = useState(0);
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

  const currentArea = EXPERTISE_AREAS[activeExpertise];

  return (
    <section ref={sectionRef} id="expertise" className="py-14 md:py-20 bg-slate-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className={`text-center mb-10 md:mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Expertise &amp; <span className="text-coral-400">Tools</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto">
            Primary tool: <span className="text-coral-400 font-semibold">Adobe After Effects</span> — supported by design, video, generative AI, audio &amp; 3D workflows.
          </p>
        </div>

        {/* 4 Skill Pillar Cards — 2 columns on mobile */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {EXPERTISE_AREAS.map((area, index) => {
            const isActive = activeExpertise === index;
            return (
              <button
                key={area.title}
                type="button"
                onClick={() => setActiveExpertise(index)}
                aria-pressed={isActive}
                className={`group text-left bg-gradient-to-br ${area.gradient} rounded-2xl p-4 sm:p-6 text-white shadow-lg transition-all duration-300 flex flex-col justify-start h-full ${
                  isActive
                    ? 'ring-2 sm:ring-4 ring-offset-2 sm:ring-offset-4 ring-offset-slate-900 ring-coral-400/70 scale-[1.02]'
                    : 'opacity-90 hover:opacity-100'
                }`}
              >
                <div className="mb-3 opacity-95">{area.icon}</div>
                <h3 className="text-sm sm:text-lg font-bold mb-1.5 leading-snug">{area.title}</h3>
                <p className="text-xs sm:text-sm opacity-90 leading-relaxed">{area.shortDesc}</p>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Breakdown */}
        <div
          className={`bg-slate-800/60 backdrop-blur-sm rounded-3xl p-5 sm:p-8 border border-slate-700 mb-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-5">
            <div
              className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 bg-gradient-to-br ${currentArea.gradient} rounded-xl flex items-center justify-center text-white`}
            >
              {currentArea.icon}
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">{currentArea.title}</h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-0.5">{currentArea.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mb-5">
            {currentArea.services.map((service) => (
              <div
                key={service}
                className="bg-slate-700/50 rounded-xl px-3 sm:px-4 py-3 border border-slate-600/80 flex items-center justify-between gap-2"
              >
                <span className="text-slate-100 font-medium text-xs sm:text-sm leading-snug">{service}</span>
                <span className="w-1.5 h-1.5 bg-coral-400 rounded-full shrink-0" aria-hidden="true" />
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-700 flex flex-wrap items-center gap-2">
            <span className="text-slate-400 text-xs sm:text-sm font-semibold mr-1">Tools:</span>
            {currentArea.tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 bg-slate-900/70 border border-slate-600 text-slate-200 text-xs sm:text-sm rounded-full"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Merged Software, Generative AI & Audio/3D Toolstack */}
        <div
          className={`bg-slate-800/40 backdrop-blur-sm rounded-3xl p-5 sm:p-8 border border-slate-700/80 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 mb-6">
            {TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="group bg-slate-700/40 hover:bg-slate-700/70 border border-slate-600/80 hover:border-coral-400/50 rounded-2xl p-3 sm:p-4 text-center transition-colors duration-200"
                title={tool.name}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 flex items-center justify-center">
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    loading="lazy"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <p className="text-slate-200 font-medium text-xs leading-tight">{tool.name}</p>
                <span className="inline-block mt-1.5 px-2 py-0.5 bg-slate-800/80 text-slate-400 text-[10px] rounded-full">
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

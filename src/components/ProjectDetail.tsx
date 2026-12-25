import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Play, Award, Zap, Expand, Youtube, Instagram } from 'lucide-react';
import profile from '../assets/profile01.png';
import { SHOWCASE_WORKS, LOGO_SHEETS, SOCIAL_LINKS, assetUrl } from '../data/portfolioData';
import LightboxModal, { LightboxItem } from './LightboxModal';

interface CaseStudyMeta {
  projectKey: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  heroImage: string;
  heroVideo?: string;
  gradient: string;
  overview: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  tools: string[];
  highlights: Record<string, string>;
  note: string;
  includeLogoSheet?: string;
  extraImages?: { title: string; categoryLabel: string; description: string; image: string; tools: string[] }[];
  externalLink?: { label: string; url: string; icon: 'youtube' | 'instagram' };
}

const CASE_STUDIES: Record<string, CaseStudyMeta> = {
  rentasst: {
    projectKey: 'RentAsst',
    title: 'Smart Rental Platform',
    subtitle: 'RentAsst · Motion, AI Video, Brand & UI/UX',
    description:
      'Complete brand identity, web & mobile product UI, explainer films, NFC promo reels, award film, and AI mascot video production built exclusively for RentAsst.',
    category: 'Lead Project · Full Brand & Video',
    heroImage: 'works/ai/mascot-mobile.webp',
    heroVideo: 'works/ai/mascot-mobile.mp4',
    gradient: 'from-coral-500 to-coral-600',
    overview:
      'Led end-to-end design, motion graphics, and AI-powered video production for RentAsst—covering brand systems, 3D mascot storytelling, multilingual launch films, exhibition assets, website UI, and a 6-screen mobile rental workflow.',
    challenge:
      'Build a memorable, trustworthy SaaS brand and consistent multi-channel video presence appealing to event, camera, bridal, and equipment rental businesses.',
    solution:
      'Combined Adobe After Effects explainers, Google Flow / Veo AI mascot films, macro product reels, and a clean Figma design system across web and mobile.',
    deliverables: [
      'Logo Design & Brand Identity Sheet',
      'Website UI (Home & Industries)',
      '6 Core Mobile App Screens (Dashboard → Invoice)',
      'Multilingual SaaS Explainer Film',
      'Neon Logo Reveal Animation',
      'Smart NFC Card & KPI Promo Reels',
      'AI Mascot Product & Earth Launch Films',
      'DigitAll Awards 2026 & Medicall Delhi Event Reels',
    ],
    tools: ['After Effects', 'DaVinci Resolve', 'Premiere Pro', 'Google Flow', 'Google Veo', 'Kling AI', 'RunwayML', 'Figma', 'Illustrator', 'Photoshop'],
    highlights: {
      brandRecognition: '85% increase',
      userEngagement: '120% improvement',
      scope: 'Web, Mobile, Motion & AI Video',
    },
    note: 'The comprehensive brand transformation exceeded our expectations. Every deliverable was crafted with attention to detail and strategic thinking.',
    includeLogoSheet: 'logo-rentasst',
    extraImages: [
      { title: 'App — Create Rent Flow', categoryLabel: 'Mobile UI', description: 'Order creation, dates, and branch selection.', image: 'works/ui/rentasst-app-3.webp', tools: ['Figma'] },
      { title: 'App — Rentout Orders', categoryLabel: 'Mobile UI', description: 'Active rental orders & payment status cards.', image: 'works/ui/rentasst-app-4.webp', tools: ['Figma'] },
      { title: 'App — Receive Assets', categoryLabel: 'Mobile UI', description: 'Return inspection & quantity verification UI.', image: 'works/ui/rentasst-app-5.webp', tools: ['Figma'] },
      { title: 'App — Create Invoice', categoryLabel: 'Mobile UI', description: 'Automated billing and GST invoice screen.', image: 'works/ui/rentasst-app-6.webp', tools: ['Figma'] },
    ],
  },
  aim2c: {
    projectKey: 'AIM2C',
    title: 'AIM2C',
    subtitle: 'Branding, Motion Graphics & Creative Leadership',
    description:
      'Lead Designer directing branding, motion graphics, video execution, and creative reviews for AIM2C—featuring the atmospheric spotlight brand reveal.',
    category: 'Lead Project · Motion & Brand',
    heroImage: 'works/motion/aim2c-intro.webp',
    heroVideo: 'works/motion/aim2c-intro.mp4',
    gradient: 'from-cyan-500 to-blue-600',
    overview:
      'As Lead Designer at ProcessDrive India, I lead motion graphics and video execution for AIM2C—partnering with marketing, development, and business teams from concept and storyboard to final delivery.',
    challenge:
      'Establish a clean, high-impact visual and motion language across launch presentations, brand videos, and digital campaigns.',
    solution:
      'Delivered precision logo animation in After Effects paired with consistent creative direction and review workflows across channels.',
    deliverables: [
      'AIM2C Spotlight Logo Intro Animation',
      'Motion Direction & Storyboarding',
      'Brand Consistency & Quality Control',
      'Team Mentoring & Creative Review',
    ],
    tools: ['After Effects', 'Illustrator', 'DaVinci Resolve', 'Figma'],
    highlights: {
      roleScope: 'End-to-end Design Lead',
      primaryTool: 'Adobe After Effects',
      delivery: 'Concept → Storyboard → Final',
    },
    note: 'Additional AIM2C deliverables remain private/internal; only verified AIM2C assets are displayed here to avoid mixing projects.',
  },
  processdrive: {
    projectKey: 'ProcessDrive',
    title: 'Enterprise Solutions Hub',
    subtitle: 'ProcessDrive · Web UI, Motion, Video & Vector Art',
    description:
      'Corporate web design, geometric logo reveal, talking-head brand edit, HQ architectural vector illustration, and the 11th Anniversary team illustration.',
    category: 'Enterprise Branding',
    heroImage: 'works/ui/pd-solution.webp',
    gradient: 'from-blue-500 to-blue-600',
    overview:
      'Led visual design and brand refresh initiatives across ProcessDrive corporate websites, event collateral, corporate videos, motion idents, and custom vector illustrations.',
    challenge:
      'Unify enterprise credibility and human personality across service pages, corporate videos, and internal milestones.',
    solution:
      'Built clean dark-and-light corporate web templates, a geometric line-draw logo animation, and bespoke team/architecture artwork.',
    deliverables: [
      'Solutions Homepage & Mega-Menu UI',
      'About, Services & Full-Stack Web Pages',
      'ProcessDrive Line-Draw Logo Reveal',
      'Corporate Host Video Edit',
      'HQ Isometric Architectural Vector',
      '11th Anniversary Team Caricature Illustration',
    ],
    tools: ['Figma', 'After Effects', 'DaVinci Resolve', 'Illustrator', 'Photoshop'],
    highlights: {
      brandConsistency: '95% improvement',
      teamEfficiency: '40% increase',
      deliverableScope: 'Web, Video, Motion & Art',
    },
    note: 'The collaborative approach and attention to enterprise positioning resulted in a cohesive brand across every touchpoint.',
    extraImages: [
      { title: 'ProcessDrive Services Page (Full)', categoryLabel: 'Full Web Page', description: 'Structured service catalog for B2B buyers.', image: 'works/ui/full-pd-service.webp', tools: ['Figma'] },
      { title: 'Full-Stack Services Page (Full)', categoryLabel: 'Full Web Page', description: 'Technical stack and capabilities overview.', image: 'works/ui/full-pd-fullstack.webp', tools: ['Figma'] },
      { title: 'Blog Page (Full)', categoryLabel: 'Full Web Page', description: 'Engineering articles and insights layout.', image: 'works/ui/full-pd-blog.webp', tools: ['Figma'] },
      { title: 'Careers Page (Full)', categoryLabel: 'Full Web Page', description: 'Culture storytelling and open roles page.', image: 'works/ui/full-pd-career.webp', tools: ['Figma'] },
      { title: 'Contact Page (Full)', categoryLabel: 'Full Web Page', description: 'Office map and inquiry form page.', image: 'works/ui/full-pd-contact.webp', tools: ['Figma'] },
    ],
  },
  digitool365: {
    projectKey: 'Digitool365',
    title: 'ERP SaaS Platform',
    subtitle: 'Digitool365 · Explainers, Motion, Brand & UI',
    description:
      'Isometric SaaS explainer film, logo intro, animated operations scenes, dark motion background, brand identity sheet, and ERP dashboard interfaces.',
    category: 'Digital Creative Suite',
    heroImage: 'works/motion/digitool-explainer.webp',
    heroVideo: 'works/motion/digitool-explainer.mp4',
    gradient: 'from-purple-500 to-purple-600',
    overview:
      'Created the visual identity, isometric motion library, explainer video, and web dashboard designs for Digitool365—translating industrial HVAC and ERP workflows into clean visual storytelling.',
    challenge:
      'Make technical field-service, inspection, and ERP processes intuitive and engaging for enterprise buyers.',
    solution:
      'Developed cohesive isometric vector illustrations brought to life in After Effects alongside data-focused dashboard UIs.',
    deliverables: [
      'Digitool365 Brand Identity Sheet',
      'Isometric SaaS Explainer Film',
      'Clean Vector Logo Intro Animation',
      'Animated Tech Operations Scene',
      'Dark Isometric Motion Backdrop Loop',
      'Operations & Purchase Order Dashboard UI',
    ],
    tools: ['After Effects', 'Illustrator', 'Photoshop', 'Figma', 'Premiere Pro'],
    highlights: {
      digitalPresence: '200% enhancement',
      contentEngagement: '150% increase',
      operationalEfficiency: '60% improvement',
    },
    note: 'The digital ecosystem transformed how industrial SaaS workflows are presented to prospective clients.',
    includeLogoSheet: 'logo-digitool365',
  },
  syfol: {
    projectKey: 'SYFol',
    title: 'Ticketing & Support System',
    subtitle: 'SYFol · Explainer Animation & Vector Art',
    description:
      '100% authentic SYFol creative assets: recreated ticketing explainer film, orbital folder-hub network illustration, and stylized UI vector artwork.',
    category: 'Brand Revival & Explainer',
    heroImage: 'works/motion/syfol-explainer.webp',
    heroVideo: 'works/motion/syfol-explainer.mp4',
    gradient: 'from-emerald-500 to-emerald-600',
    overview:
      'Revitalized SYFol visual storytelling with a clean recreated explainer animation, vector workflow network graphics, and crisp UI illustration assets built specifically for the ticketing platform.',
    challenge:
      'Communicate multi-step folder and ticket routing clearly without overwhelming users with dense text.',
    solution:
      'Illustrated modular orbital diagrams and animated step-by-step ticket flows directly in After Effects and Illustrator.',
    deliverables: [
      'SYFol Ticketing Explainer Video Recreation',
      'Orbital Folder-Hub Network Vector Artwork',
      'Stylized Ticketing Table UI Vector',
      '4-Step Outlook & SYFol Ticketing Workflow Board',
    ],
    tools: ['After Effects', 'Illustrator', 'Figma'],
    highlights: {
      brandClarity: 'Simplified ticket routing',
      assetAuthenticity: '100% SYFol originals',
      primaryTool: 'After Effects + Illustrator',
    },
    note: 'Cleanly organized to showcase only genuine SYFol files—no unrelated artwork mixed in.',
  },
  'kutty-animations': {
    projectKey: 'Kutty Animations',
    title: 'Kutty Animations',
    subtitle: 'Character Design & 2D Comedy Animation · YouTube',
    description:
      'Full 2D character design, rigging, lip-sync comedy animations, 4K street walk-cycles, social comedy Shorts, and stylized anime vector portraits.',
    category: '2D Animation & Characters',
    heroImage: 'works/char/careit-pulikesi.webp',
    heroVideo: 'works/char/careit-pulikesi.mp4',
    gradient: 'from-amber-500 to-orange-600',
    overview:
      'Creator of Kutty Animations on YouTube (@KuttyAnimations)—recreating iconic Tamil movie comedy scenes and relatable workplace humor through custom-drawn vector characters, painted backgrounds, lip-sync, and After Effects rigging.',
    challenge:
      'Capture recognizable comedic expressions, timing, and dialogue delivery cleanly within a solo 2D animation pipeline.',
    solution:
      'Built modular T-pose character rigs in Adobe Illustrator and animated multi-character scenes, walk-cycles, and punchy Shorts in After Effects.',
    deliverables: [
      '23am Pulikesi 2D Comedy Animation',
      'Pokkiri 2D Multi-Character Scene',
      'Office Comedy Animated Dialogue Sequence',
      'Tea Partner Animated Social Reel',
      '4K Street Walk-Cycle Animation',
      'Rig-Ready T-Pose Character Sheets',
      'Scene Backgrounds & Character Lineups',
      'Custom Anime Vector Portraits (3 Styles)',
    ],
    tools: ['After Effects', 'Illustrator', 'Photoshop', 'Character Rigging', 'DaVinci Resolve'],
    highlights: {
      channel: '@KuttyAnimations',
      format: 'Episodes + Vertical Shorts',
      craft: 'Vector Rigging & Lip-Sync',
    },
    note: 'Explore more episodes and animated comedy Shorts directly on the Kutty Animations YouTube channel.',
    externalLink: {
      label: 'Visit YouTube @KuttyAnimations',
      url: SOCIAL_LINKS.youtubeKutty,
      icon: 'youtube',
    },
  },
  'creative-lab': {
    projectKey: 'Video & VFX Lab',
    title: 'Video Editing, VFX & 3D Lab',
    subtitle: 'Compositing · Motion Tracking · Blender MCP · AI VFX',
    description:
      'Experimental reels highlighting After Effects rotoscoping, live-action 2D composites, kinetic typography, Blender 3D shading passes, and Claude-to-Blender MCP workflows.',
    category: 'Video Editing, VFX & 3D',
    heroImage: 'works/video/vfx-breakdown-reel.webp',
    heroVideo: 'works/video/vfx-breakdown-reel.mp4',
    gradient: 'from-pink-500 to-rose-600',
    overview:
      'Dedicated personal R&D sandbox exploring advanced compositing, motion tracking, rotoscoping, mixed-media 2D/live-action storytelling, stylized 3D pipelines, and AI-assisted Blender automation via Claude MCP.',
    challenge:
      'Continuously test emerging creative pipelines—bridging traditional After Effects craft with generative AI and automated 3D tools.',
    solution:
      'Produced short experimental reels documenting full before/after timelines, clay-to-render 3D breakdowns, and live prompt-driven Blender scenes.',
    deliverables: [
      'Mini-Me VFX Before/After & Timeline Breakdown',
      'Desk & Laptop 2D + Live-Action Composites',
      'Illustrated Lyrical Storytelling Reel',
      'Kinetic Typography Cutout Edit',
      '3D Office Pipeline (Solid · Material · Render)',
      'Claude → Blender MCP Automation Demo',
      '3D Character Elevator Render & Material Pass',
      'Golden Hour AI Sequence & Skyscraper Web VFX',
    ],
    tools: ['After Effects', 'DaVinci Resolve', 'Blender', 'Blender MCP', 'Claude', 'Google Veo', 'Kling AI', 'RunwayML'],
    highlights: {
      focus: 'Compositing, Tracking & Roto',
      aiWorkflow: 'Claude + Blender MCP + Veo',
      instagram: '@sharp_art_creations',
    },
    note: 'Separating personal R&D reels here keeps client case studies focused while showcasing full technical range.',
    externalLink: {
      label: 'Instagram @sharp_art_creations',
      url: SOCIAL_LINKS.instagramSharp,
      icon: 'instagram',
    },
  },
  others: {
    projectKey: 'External Client',
    title: 'External Clients & Print',
    subtitle: 'Web UI · Print Brochures · Mascots · Vector Art',
    description:
      'Multi-industry client and illustration showcase covering solar brochures, security print, editorial web design, mobile inventory apps, event edits, and custom mascots.',
    category: 'Multi-Client Portfolio',
    heroImage: 'works/print/qdd-solar-brochure.webp',
    gradient: 'from-indigo-500 to-indigo-600',
    overview:
      'Client-facing branding, UI/UX, print collateral, and vector illustration projects delivered across solar energy, IT security, wedding photography, oil manufacturing, retail, food, and travel.',
    challenge:
      'Adapt design tone, print constraints, and visual identity cleanly for diverse businesses and audiences.',
    solution:
      'Delivered tailored design systems, print-ready brochures, responsive UIs, and memorable vector emblems.',
    deliverables: [
      'QDD Solar Power & IT/Security Brochures',
      'The Dreamer Studio Editorial Website UI',
      'Iyarkai Oil Mobile App UI (3 Screens)',
      'BNI Event Promotional Video Edit',
      'Magic Bliss Workshop Poster',
      'Orange Splash Commercial Product Poster',
      'The Cholas, KillerBeez, Eagle & Kathadi Vectors',
      '12 Complete Brand Identity Presentation Sheets',
    ],
    tools: ['Illustrator', 'Photoshop', 'Figma', 'DaVinci Resolve', 'Canva'],
    highlights: {
      sectors: '8+ diverse industries',
      brandSheets: '12 complete identities',
      delivery: '100% on-time completion',
    },
    note: 'All external client and standalone brand artworks are organized cleanly here—separate from SaaS product case studies.',
    extraImages: [
      { title: 'Iyarkai Oil — Mobile Menu', categoryLabel: 'Mobile UI', description: 'Inventory app navigation drawer.', image: 'works/ui/iya-menu.webp', tools: ['Figma'] },
      { title: 'Iyarkai Oil — Sign In UI', categoryLabel: 'Mobile UI', description: 'Branded regional mobile login experience.', image: 'works/ui/iya-signin.webp', tools: ['Figma'] },
    ],
  },
};

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
    setLightboxIndex(null);
    window.scrollTo(0, 0);
  }, [projectId]);

  const project = CASE_STUDIES[projectId || ''];

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-coral-500 hover:bg-coral-600 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-300"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const matchedWorks = SHOWCASE_WORKS.filter((w) => w.project === project.projectKey);
  const logoSheet = project.includeLogoSheet
    ? LOGO_SHEETS.find((l) => l.id === project.includeLogoSheet)
    : undefined;

  const galleryItems: LightboxItem[] = [
    ...matchedWorks.map((w) => ({
      title: w.title,
      subtitle: `${project.title} · ${w.subtitle}`,
      categoryLabel: w.categoryLabel,
      description: w.description,
      image: w.image,
      video: w.video,
      tools: w.tools,
      silent: w.silent,
      scrollable: w.scrollable,
    })),
    ...(logoSheet
      ? [
          {
            title: `${logoSheet.name} Brand Sheet`,
            subtitle: logoSheet.sector,
            categoryLabel: 'Brand Identity',
            description: 'Logo construction grid, color system, typography, and app-icon lockups.',
            image: logoSheet.image,
            tools: ['Illustrator', 'Photoshop'],
          },
        ]
      : []),
    ...(project.extraImages || []).map((e) => ({
      title: e.title,
      subtitle: project.title,
      categoryLabel: e.categoryLabel,
      description: e.description,
      image: e.image,
      tools: e.tools,
      scrollable: e.categoryLabel === 'Full Web Page',
    })),
  ];

  const handleOpenHero = () => {
    const idx = galleryItems.findIndex((g) => g.image === project.heroImage);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Portfolio</span>
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                <img src={profile} alt="Aravindhan P" className="w-full h-full object-cover" />
              </div>
              <div className="hidden sm:block">
                <p className="text-white font-semibold">Aravindhan P</p>
                <p className="text-slate-400 text-sm">Motion Graphics · Video Editor</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-coral-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className={`inline-block bg-gradient-to-r ${project.gradient} text-white px-4 py-2 rounded-full text-sm font-medium mb-4`}>
                  {project.category}
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{project.title}</h1>
                <p className="text-xl text-slate-300 mb-6">{project.subtitle}</p>
                <p className="text-slate-400 leading-relaxed mb-8">{project.description}</p>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleOpenHero}
                    className={`group bg-gradient-to-r ${project.gradient} text-white px-6 py-3 rounded-full font-semibold inline-flex items-center space-x-2 transition-all duration-300 hover:scale-105 shadow-lg`}
                  >
                    {project.heroVideo ? <Play className="w-5 h-5" /> : <Expand className="w-5 h-5" />}
                    <span>{project.heroVideo ? 'Play Preview Clip' : 'Open Visual Gallery'}</span>
                  </button>

                  {project.externalLink && (
                    <a
                      href={project.externalLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-5 py-3 rounded-full font-semibold text-sm bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 transition-colors"
                    >
                      {project.externalLink.icon === 'youtube' ? (
                        <Youtube className="w-4 h-4 text-red-400" />
                      ) : (
                        <Instagram className="w-4 h-4 text-pink-400" />
                      )}
                      <span>{project.externalLink.label}</span>
                    </a>
                  )}
                </div>
              </div>

              <button
                onClick={handleOpenHero}
                className="group relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950 text-left"
              >
                <img
                  src={assetUrl(project.heroImage)}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {project.heroVideo && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-coral-500/90 group-hover:bg-coral-500 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-all">
                    <Play className="w-7 h-7 ml-1" />
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-white mb-6">Project Overview</h2>
              <p className="text-slate-300 leading-relaxed mb-8">{project.overview}</p>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-coral-400" />
                    <span>Challenge</span>
                  </h3>
                  <p className="text-slate-400 leading-relaxed">{project.challenge}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                    <Award className="w-5 h-5 text-blue-400" />
                    <span>Solution</span>
                  </h3>
                  <p className="text-slate-400 leading-relaxed">{project.solution}</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-6">Key Deliverables</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-12">
                {project.deliverables.map((deliverable, index) => (
                  <div key={index} className="flex items-center space-x-3 bg-slate-700/50 rounded-lg p-4">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-slate-300">{deliverable}</span>
                  </div>
                ))}
              </div>

              <div className="bg-slate-700/50 border-l-4 border-coral-400 p-6 rounded-r-lg">
                <p className="text-slate-200 font-medium italic">"{project.note}"</p>
              </div>
            </div>

            <div>
              <div className="bg-slate-700/50 rounded-2xl p-6 mb-8">
                <h3 className="text-xl font-semibold text-white mb-4">Tools &amp; Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, index) => (
                    <span key={index} className="bg-slate-600 text-slate-200 px-3 py-1 rounded-lg text-sm">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-slate-700/50 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Project Highlights</h3>
                <div className="space-y-4">
                  {Object.entries(project.highlights).map(([key, value], index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-1 gap-2">
                        <span className="text-slate-300 capitalize text-sm">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </span>
                        <span className="text-coral-400 font-semibold text-sm text-right">{value}</span>
                      </div>
                      <div className="w-full bg-slate-600 rounded-full h-2">
                        <div className={`bg-gradient-to-r ${project.gradient} h-2 rounded-full`} style={{ width: '85%' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Deliverables Gallery */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              {project.title} <span className="text-coral-400">Deliverables</span>
            </h2>
            <p className="text-slate-400">
              {galleryItems.length} verified {galleryItems.length === 1 ? 'asset' : 'assets'} belonging strictly to this project — click any item to enlarge or play
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {galleryItems.map((item, index) => (
              <button
                key={index}
                onClick={() => setLightboxIndex(index)}
                aria-label={item.title}
                className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-700/70 hover:border-coral-400/80 shadow-lg transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-coral-400"
              >
                <img
                  src={assetUrl(item.image)}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full object-cover ${
                    item.scrollable ? 'object-top' : 'object-center'
                  } group-hover:scale-105 transition-transform duration-500`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                  <h3 className="text-white font-semibold text-sm sm:text-base leading-snug translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {item.title}
                  </h3>
                </div>
                {item.video && (
                  <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 group-hover:bg-coral-500/90 text-white backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <Play className="w-4 h-4 ml-0.5" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-800 border-t border-slate-700">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Let's collaborate to bring your motion graphics, video, and creative vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/#contact')}
              className="bg-coral-500 hover:bg-coral-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              Start a Project
            </button>
            <button
              onClick={() => navigate('/#projects')}
              className="border-2 border-slate-600 bg-slate-700/50 text-slate-200 hover:bg-slate-600 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              View More Projects
            </button>
          </div>
        </div>
      </section>

      <LightboxModal
        items={galleryItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export default ProjectDetail;

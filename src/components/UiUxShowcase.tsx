import React, { useState, useEffect, useRef } from 'react';
import { Monitor, Smartphone, Expand, Layers, ArrowDown } from 'lucide-react';
import { assetUrl } from '../data/portfolioData';
import LightboxModal, { LightboxItem } from './LightboxModal';

interface ScreenAsset {
  title: string;
  label: string;
  image: string;
  kind: 'web-full' | 'web-screen' | 'mobile';
  url?: string;
  description: string;
}

interface UiUxProjectBoard {
  id: string;
  title: string;
  tagline: string;
  description: string;
  accentGradient: string;
  boardBg: string;
  tools: string[];
  screens: ScreenAsset[];
}

const UI_UX_PROJECTS: UiUxProjectBoard[] = [
  {
    id: 'rentasst-ui',
    title: 'RentAsst — Web Platform & Mobile App',
    tagline: 'End-to-End SaaS Product Design',
    description:
      'Complete rental management design system spanning full-length marketing web pages (Home & Industries) and a 6-screen mobile workflow from dashboard analytics through return inspection and invoicing.',
    accentGradient: 'from-coral-500 to-pink-600',
    boardBg: 'from-[#2a1530] via-[#1c1b36] to-[#111827]',
    tools: ['Figma', 'Photoshop', 'Illustrator'],
    screens: [
      {
        title: 'RentAsst — Complete Home Page',
        label: 'Home Page (Full Scroll)',
        image: 'works/ui/full-rentasst-home.webp',
        kind: 'web-full',
        url: 'rentasst.com',
        description: 'Full-length SaaS homepage with hero showcase, feature blocks, workflow diagrams, pricing highlights, and footer.',
      },
      {
        title: 'RentAsst — Complete Industries Page',
        label: 'Industries Page (Full Scroll)',
        image: 'works/ui/full-rentasst-industry.webp',
        kind: 'web-full',
        url: 'rentasst.com/industries',
        description: 'Complete vertical landing page tailored for camera, bridal, event, and equipment rental businesses.',
      },
      {
        title: 'Mobile App — 01 Dashboard',
        label: 'Dashboard',
        image: 'works/ui/rentasst-app-1.webp',
        kind: 'mobile',
        description: 'Revenue KPIs, utilization bar chart, and quick action shortcuts.',
      },
      {
        title: 'Mobile App — 02 Select Assets',
        label: 'Select Assets',
        image: 'works/ui/rentasst-app-2.webp',
        kind: 'mobile',
        description: 'Branch-filtered multi-select asset catalog with daily/monthly pricing.',
      },
      {
        title: 'Mobile App — 03 Create Rent',
        label: 'Create Rent',
        image: 'works/ui/rentasst-app-3.webp',
        kind: 'mobile',
        description: 'Customer assignment, rental calculation mode, dates, and transport scheduling.',
      },
      {
        title: 'Mobile App — 04 Rentout Orders',
        label: 'Orders',
        image: 'works/ui/rentasst-app-4.webp',
        kind: 'mobile',
        description: 'Live order tracking with payment balance pills and Receive Items CTA.',
      },
      {
        title: 'Mobile App — 05 Receive Assets',
        label: 'Receive',
        image: 'works/ui/rentasst-app-5.webp',
        kind: 'mobile',
        description: 'Return inspection flow tracking accepted, returned, and damaged quantities.',
      },
      {
        title: 'Mobile App — 06 Create Invoice',
        label: 'Invoice',
        image: 'works/ui/rentasst-app-6.webp',
        kind: 'mobile',
        description: 'Itemized GST invoice summary ready for instant download or share.',
      },
    ],
  },
  {
    id: 'processdrive-ui',
    title: 'ProcessDrive — Enterprise Website',
    tagline: '7 Full-Length Corporate Pages',
    description:
      'Complete corporate website redesign featuring product mega-menus, enterprise solutions, service breakdowns, full-stack capabilities, careers, blog, and contact experiences—scroll every page top to bottom.',
    accentGradient: 'from-blue-500 to-cyan-600',
    boardBg: 'from-[#0e1f3a] via-[#101c30] to-[#0f172a]',
    tools: ['Figma', 'Photoshop'],
    screens: [
      {
        title: 'ProcessDrive — Solutions Homepage',
        label: 'Solutions Home',
        image: 'works/ui/full-pd-solution.webp',
        kind: 'web-full',
        url: 'processdrive.com/solutions',
        description: 'Full homepage with hero carousel, product mega-menu, case studies, and enterprise footer.',
      },
      {
        title: 'ProcessDrive — About Us Page',
        label: 'About Us',
        image: 'works/ui/full-pd-about.webp',
        kind: 'web-full',
        url: 'processdrive.com/about',
        description: 'Company journey, leadership culture, milestones, and team overview.',
      },
      {
        title: 'ProcessDrive — Services Page',
        label: 'Services',
        image: 'works/ui/full-pd-service.webp',
        kind: 'web-full',
        url: 'processdrive.com/services',
        description: 'Structured catalog of software engineering, Odoo, and automation services.',
      },
      {
        title: 'ProcessDrive — Full-Stack Development',
        label: 'Full-Stack',
        image: 'works/ui/full-pd-fullstack.webp',
        kind: 'web-full',
        url: 'processdrive.com/fullstack',
        description: 'Technology stack showcase covering frontend, backend, database, and cloud delivery.',
      },
      {
        title: 'ProcessDrive — Blog & Insights',
        label: 'Blog',
        image: 'works/ui/full-pd-blog.webp',
        kind: 'web-full',
        url: 'processdrive.com/blog',
        description: 'Editorial engineering articles and card-based category browsing.',
      },
      {
        title: 'ProcessDrive — Careers Page',
        label: 'Careers',
        image: 'works/ui/full-pd-career.webp',
        kind: 'web-full',
        url: 'processdrive.com/careers',
        description: 'Culture storytelling, open roles, and employee benefits layout.',
      },
      {
        title: 'ProcessDrive — Contact Us Page',
        label: 'Contact',
        image: 'works/ui/full-pd-contact.webp',
        kind: 'web-full',
        url: 'processdrive.com/contact',
        description: 'Office map integration, direct inquiry form, and support details.',
      },
    ],
  },
  {
    id: 'dreamer-ui',
    title: 'The Dreamer Studio — Editorial Website',
    tagline: '5 Full-Length Photography Studio Pages',
    description:
      'Warm serif-led web experience balancing dark full-bleed wedding photography with clean pastel inquiry forms—complete Home, Packages, Gallery, About, and Contact layouts.',
    accentGradient: 'from-amber-500 to-rose-500',
    boardBg: 'from-[#261c17] via-[#1f1d1d] to-[#111827]',
    tools: ['Figma', 'Photoshop'],
    screens: [
      {
        title: 'The Dreamer Studio — Home Page',
        label: 'Home',
        image: 'works/ui/full-dreamer-home.webp',
        kind: 'web-full',
        url: 'dreamerstudio.in',
        description: 'Full-bleed bridal hero, portfolio highlights, editorial story blocks, and booking CTA.',
      },
      {
        title: 'The Dreamer Studio — Packages Page',
        label: 'Packages',
        image: 'works/ui/full-dreamer-packages.webp',
        kind: 'web-full',
        url: 'dreamerstudio.in/packages',
        description: 'Wedding and event photography package comparison layout.',
      },
      {
        title: 'The Dreamer Studio — Gallery Page',
        label: 'Gallery',
        image: 'works/ui/full-dreamer-gallery.webp',
        kind: 'web-full',
        url: 'dreamerstudio.in/gallery',
        description: 'Curated masonry showcase across wedding, pre-wedding, and portrait shoots.',
      },
      {
        title: 'The Dreamer Studio — About Page',
        label: 'About',
        image: 'works/ui/full-dreamer-about.webp',
        kind: 'web-full',
        url: 'dreamerstudio.in/about',
        description: 'Studio narrative, creative process, and client testimonials.',
      },
      {
        title: 'The Dreamer Studio — Contact Page',
        label: 'Contact',
        image: 'works/ui/full-dreamer-contact.webp',
        kind: 'web-full',
        url: 'dreamerstudio.in/contact',
        description: 'Soft peach inquiry card and event booking form.',
      },
    ],
  },
  {
    id: 'iyarkai-ui',
    title: 'Iyarkai Oil — Web ERP & Mobile App',
    tagline: 'Manufacturing & Inventory Suite',
    description:
      'Complete custom ERP and mobile app design for Iyarkai cold-pressed oil operations—tracking godown stock, daily crushing, purchase orders, suppliers, agents, and warehouse analytics.',
    accentGradient: 'from-rose-500 to-orange-500',
    boardBg: 'from-[#2e161c] via-[#1f1826] to-[#111827]',
    tools: ['Figma', 'Illustrator'],
    screens: [
      {
        title: 'Iyarkai Oil — Web Analytics Dashboard',
        label: 'Web Dashboard',
        image: 'works/ui/iyarkai-web-dashboard.webp',
        kind: 'web-screen',
        url: 'app.iyarkaioil.in/dashboard',
        description: 'Live KG in godown, oil produced, oil cake metrics, and warehouse/supplier bar charts.',
      },
      {
        title: 'Iyarkai Oil — Purchase Order Table',
        label: 'Purchase Order',
        image: 'works/ui/iyarkai-web-po.webp',
        kind: 'web-screen',
        url: 'app.iyarkaioil.in/purchase-orders',
        description: 'Data-dense order management table tracking agents, suppliers, oil ratio, FFA, and totals.',
      },
      {
        title: 'Iyarkai Oil — Web Sign In',
        label: 'Web Sign In',
        image: 'works/ui/iyarkai-web-signin.webp',
        kind: 'web-screen',
        url: 'app.iyarkaioil.in/login',
        description: 'Split-screen login featuring custom line-art oil mill machinery illustration.',
      },
      {
        title: 'Iyarkai Oil — Mobile Dashboard',
        label: 'Mobile Dashboard',
        image: 'works/ui/iya-dashboard.webp',
        kind: 'mobile',
        description: 'Pocket analytics for godown stock, production, and supplier performance.',
      },
      {
        title: 'Iyarkai Oil — Mobile Drawer Menu',
        label: 'Menu',
        image: 'works/ui/iya-menu.webp',
        kind: 'mobile',
        description: 'Fast navigation across Purchase Orders, Production, Stock, Crushing, and Salary.',
      },
      {
        title: 'Iyarkai Oil — Mobile Sign In',
        label: 'Mobile Sign In',
        image: 'works/ui/iya-signin.webp',
        kind: 'mobile',
        description: 'Regional Tamil-branded mobile login experience.',
      },
    ],
  },
  {
    id: 'fleet-ui',
    title: 'Fleet & Equipment Rental — UI Suite',
    tagline: 'Web Analytics & Mobile Operations App',
    description:
      'Dark-navigation rental operations dashboard paired with amber-themed mobile dashboards and an excavator-backed authentication screen for heavy equipment fleet tracking.',
    accentGradient: 'from-amber-500 to-yellow-600',
    boardBg: 'from-[#282213] via-[#1c1f28] to-[#0f172a]',
    tools: ['Figma'],
    screens: [
      {
        title: 'Fleet Rental — Web Analytics Dashboard',
        label: 'Web Dashboard',
        image: 'works/ui/fleet-web-dashboard.webp',
        kind: 'web-screen',
        url: 'fleet-portal.app/dashboard',
        description: 'Total/Paid/Balance revenue KPIs, Hours Log shortcut, and yearly Growth & Customers area charts.',
      },
      {
        title: 'Fleet App — Dark Header Dashboard',
        label: 'Mobile Dark',
        image: 'works/ui/fleet-app-1.webp',
        kind: 'mobile',
        description: 'Slate-header mobile KPI summary cards and growth trend graphs.',
      },
      {
        title: 'Fleet App — Branded Header Variant',
        label: 'Mobile Variant',
        image: 'works/ui/fleet-app-2.webp',
        kind: 'mobile',
        description: 'Alternate coral-header dashboard theme exploration.',
      },
      {
        title: 'Fleet App — Equipment Sign In',
        label: 'Mobile Sign In',
        image: 'works/ui/fleet-app-signin.webp',
        kind: 'mobile',
        description: 'Immersive heavy-equipment photography login screen.',
      },
    ],
  },
  {
    id: 'digitool-ui',
    title: 'Digitool365 — SaaS Dashboard & Mockup',
    tagline: 'HVAC & Field Service ERP Interface',
    description:
      'Authentic Digitool365 SaaS analytics dashboard and desktop scheduling mockup built alongside the isometric product illustration suite.',
    accentGradient: 'from-emerald-500 to-teal-600',
    boardBg: 'from-[#0d2825] via-[#10202e] to-[#0f172a]',
    tools: ['Figma', 'Illustrator', 'Photoshop'],
    screens: [
      {
        title: 'Digitool365 — Analytics Dashboard',
        label: 'SaaS Dashboard',
        image: 'works/ui/digitool-web-dashboard.webp',
        kind: 'web-screen',
        url: 'app.digitool365.com',
        description: 'Live calls, customers, orders, hours, sales, and Cost vs Earning comparison charts.',
      },
      {
        title: 'Digitool365 — Desktop Schedule Mockup',
        label: 'iMac Mockup',
        image: 'works/ui/digitool-imac-screen.webp',
        kind: 'web-screen',
        url: 'app.digitool365.com/schedule',
        description: 'Field technician scheduling calendar presented inside an iMac display mockup.',
      },
    ],
  },
];

const UiUxShowcase = () => {
  const [activeId, setActiveId] = useState(UI_UX_PROJECTS[0].id);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const board = UI_UX_PROJECTS.find((p) => p.id === activeId) || UI_UX_PROJECTS[0];
  const fullWebScreens = board.screens.filter((s) => s.kind === 'web-full');
  const flatWebScreens = board.screens.filter((s) => s.kind === 'web-screen');
  const mobileScreens = board.screens.filter((s) => s.kind === 'mobile');

  const lightboxItems: LightboxItem[] = board.screens.map((s) => ({
    title: s.title,
    subtitle: board.title,
    categoryLabel: s.kind === 'mobile' ? 'Mobile UI' : s.kind === 'web-full' ? 'Full Web Page' : 'Web App UI',
    description: s.description,
    image: s.image,
    tools: board.tools,
    scrollable: s.kind === 'web-full',
  }));

  const openScreen = (screen: ScreenAsset) => {
    const idx = board.screens.findIndex((s) => s.image === screen.image);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  return (
    <section ref={sectionRef} id="uiux" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Complete UI/UX Case Boards</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            UI/UX <span className="text-coral-400">Showcase</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Explore full-length web pages and complete mobile app flows without cropping. Scroll directly inside each browser frame or click any screen for a full-resolution view.
          </p>
        </div>

        {/* Project Switcher */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {UI_UX_PROJECTS.map((proj) => (
            <button
              key={proj.id}
              onClick={() => {
                setActiveId(proj.id);
                setLightboxIdx(null);
              }}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
                activeId === proj.id
                  ? `bg-gradient-to-r ${proj.accentGradient} text-white shadow-lg scale-105`
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              <span>{proj.title.split(' — ')[0]}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                  activeId === proj.id ? 'bg-white/20 text-white' : 'bg-slate-900 text-slate-400'
                }`}
              >
                {proj.screens.length}
              </span>
            </button>
          ))}
        </div>

        {/* Editorial Multi-Screen Presentation Board */}
        <div
          className={`bg-gradient-to-br ${board.boardBg} border border-slate-700/80 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl`}
        >
          {/* Board Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-coral-400 mb-2">
                {board.tagline}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">{board.title}</h3>
              <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
                {board.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {board.tools.map((t, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-100 text-xs font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* 1. Full-Length Scrollable Web Pages (Browser Mockup Frames) */}
          {fullWebScreens.length > 0 && (
            <div className="mb-10">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="inline-flex items-center space-x-2 text-slate-200 text-sm font-semibold">
                  <Monitor className="w-4 h-4 text-coral-400" />
                  <span>Complete Web Pages ({fullWebScreens.length})</span>
                </div>
                <span className="inline-flex items-center space-x-1 text-xs text-slate-400">
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>Scroll inside any browser window or click Expand</span>
                </span>
              </div>

              <div
                className={`grid gap-6 ${
                  fullWebScreens.length === 1 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
                }`}
              >
                {fullWebScreens.map((screen) => (
                  <div
                    key={screen.image}
                    className="rounded-2xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl flex flex-col"
                  >
                    {/* Browser Chrome */}
                    <div className="h-10 px-4 bg-slate-900 border-b border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <div className="px-3 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[11px] font-medium truncate max-w-[240px]">
                        {screen.url || screen.label}
                      </div>
                      <button
                        onClick={() => openScreen(screen)}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-coral-500/20 hover:bg-coral-500 text-coral-300 hover:text-white text-[11px] font-semibold transition-colors"
                      >
                        <Expand className="w-3 h-3" />
                        <span>Full</span>
                      </button>
                    </div>

                    {/* Full-Length Scrollable Viewport */}
                    <div className="h-[440px] sm:h-[520px] overflow-y-auto overflow-x-hidden bg-white scrollbar-thin">
                      <img
                        src={assetUrl(screen.image)}
                        alt={screen.title}
                        loading="lazy"
                        className="w-full h-auto block cursor-pointer"
                        onClick={() => openScreen(screen)}
                      />
                    </div>

                    <div className="px-4 py-3 bg-slate-900/95 border-t border-white/10 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-white text-sm font-semibold">{screen.label}</p>
                        <p className="text-slate-400 text-xs line-clamp-1">{screen.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Web App / Dashboard Screens (Complete Uncropped) */}
          {flatWebScreens.length > 0 && (
            <div className={mobileScreens.length > 0 ? 'mb-10' : ''}>
              <div className="inline-flex items-center space-x-2 text-slate-200 text-sm font-semibold mb-4">
                <Monitor className="w-4 h-4 text-coral-400" />
                <span>Web App &amp; Dashboard Screens ({flatWebScreens.length})</span>
              </div>
              <div
                className={`grid gap-6 ${
                  flatWebScreens.length === 1
                    ? 'grid-cols-1'
                    : flatWebScreens.length === 2
                      ? 'grid-cols-1 lg:grid-cols-2'
                      : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                }`}
              >
                {flatWebScreens.map((screen) => (
                  <button
                    key={screen.image}
                    onClick={() => openScreen(screen)}
                    className="group text-left rounded-2xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl hover:border-coral-400/70 transition-all hover:-translate-y-1"
                  >
                    <div className="h-9 px-3.5 bg-slate-900 border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="text-[11px] text-slate-400 truncate max-w-[180px]">
                        {screen.url || screen.label}
                      </span>
                      <Expand className="w-3.5 h-3.5 text-slate-400 group-hover:text-coral-400 transition-colors" />
                    </div>
                    <div className="bg-slate-950 p-2">
                      <img
                        src={assetUrl(screen.image)}
                        alt={screen.title}
                        loading="lazy"
                        className="w-full h-auto rounded-lg object-contain"
                      />
                    </div>
                    <div className="px-4 py-3 bg-slate-900/95 border-t border-white/10">
                      <p className="text-white text-sm font-semibold group-hover:text-coral-400 transition-colors">
                        {screen.label}
                      </p>
                      <p className="text-slate-400 text-xs mt-0.5 line-clamp-2">{screen.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. Mobile App Mockup Board (All Screens Completely Visible!) */}
          {mobileScreens.length > 0 && (
            <div>
              <div className="inline-flex items-center space-x-2 text-slate-200 text-sm font-semibold mb-4">
                <Smartphone className="w-4 h-4 text-coral-400" />
                <span>Mobile App Screens ({mobileScreens.length})</span>
              </div>
              <div
                className={`grid gap-5 ${
                  mobileScreens.length >= 6
                    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                    : 'grid-cols-2 sm:grid-cols-3 max-w-4xl'
                }`}
              >
                {mobileScreens.map((screen) => (
                  <button
                    key={screen.image}
                    onClick={() => openScreen(screen)}
                    className="group text-left flex flex-col items-center"
                  >
                    {/* Phone Frame */}
                    <div className="w-full bg-slate-950 rounded-[26px] p-2 border-2 border-slate-700 group-hover:border-coral-400 shadow-xl transition-all duration-300 group-hover:-translate-y-1.5">
                      <div className="w-12 h-1.5 bg-slate-800 rounded-full mx-auto mb-1.5" />
                      <div className="rounded-[18px] overflow-hidden bg-white">
                        <img
                          src={assetUrl(screen.image)}
                          alt={screen.title}
                          loading="lazy"
                          className="w-full h-auto object-contain block"
                        />
                      </div>
                    </div>
                    <p className="text-slate-200 text-xs font-semibold mt-2.5 text-center group-hover:text-coral-400 transition-colors">
                      {screen.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(idx) => setLightboxIdx(idx)}
      />
    </section>
  );
};

export default UiUxShowcase;

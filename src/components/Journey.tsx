import { useState, useEffect, useRef } from 'react';
import { Film, Zap, Crown, Download, Briefcase, MapPin, Sparkles, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';

const JOURNEY_CARDS = [
  {
    year: '2022',
    title: 'Graphic Designer',
    description:
      'Joined ProcessDrive India in Tirupattur, designing logos, brand identities, websites, social media creatives and marketing collateral.',
    icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6" />,
    accent: 'text-blue-300 bg-blue-500/15 border-blue-400/30',
  },
  {
    year: '2023–24',
    title: 'UI/UX, Motion & Video',
    description:
      'Created UI/UX layouts, wireframes and prototypes, and produced explainer videos, product animations and social media reels.',
    icon: <Film className="w-5 h-5 sm:w-6 sm:h-6" />,
    accent: 'text-purple-300 bg-purple-500/15 border-purple-400/30',
  },
  {
    year: '2025',
    title: 'Promoted to Lead Designer',
    description:
      'Moved to Hosur to lead design, UI/UX, motion graphics and video for RentAsst and AIM2C. Received the Extra Mile Award 2025.',
    icon: <Crown className="w-5 h-5 sm:w-6 sm:h-6" />,
    accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
  },
  {
    year: '2026',
    title: 'AI Video & Certification',
    description:
      'Added Google Flow and Claude-assisted workflows. Became a Claude Certified Associate (Oct) and received the Creative All-Rounder Award (Dec).',
    icon: <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />,
    accent: 'text-coral-300 bg-coral-500/15 border-coral-400/30',
    isHighlight: true,
  },
];

const EXPERIENCES = [
  {
    role: 'Lead Designer',
    period: '06/2025 – Present',
    company: 'ProcessDrive India Pvt. Ltd.',
    location: 'Hosur',
    highlights: [
      'Lead multidisciplinary creative delivery for RentAsst and AIM2C across graphic design, brand identity, UI/UX, motion graphics and video production.',
      'Develop brand identities, marketing creatives and digital communication materials; oversee creative work across product and marketing channels.',
      'Create product explainers, ads, reels, launch films and character animations in After Effects; produce approximately 10 videos monthly, typically 30–60 seconds long.',
      'Use Google Flow for AI-assisted video creation and Claude to help configure Adobe tools within creative production workflows.',
      'Mentor designers and review motion, video and design deliverables for visual quality, storytelling and brand consistency.',
      'Collaborate with marketing, development and business teams on creative requirements and end-to-end production from concept and storyboard to final delivery.',
    ],
  },
  {
    role: 'Graphic Designer',
    period: '06/2022 – 06/2025',
    company: 'ProcessDrive India Pvt. Ltd.',
    location: 'Tirupattur',
    highlights: [
      'Designed logos, brand identities, websites, social media creatives and marketing collateral for internal and client-facing projects.',
      'Created UI/UX layouts, wireframes, prototypes and responsive digital interfaces.',
      'Produced explainer videos, product animations and social media reels, using Adobe After Effects as the primary tool alongside DaVinci Resolve.',
      'Supported product and marketing teams with consistent video and motion assets delivered within deadlines.',
    ],
  },
];

const Journey = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [expandedJobs, setExpandedJobs] = useState<Record<number, boolean>>({});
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

  const toggleJob = (index: number) => {
    setExpandedJobs((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleDownloadResume = () => {
    window.open(`${import.meta.env.BASE_URL}Aravindhan_P_Resume.pdf`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section ref={sectionRef} id="journey" className="py-14 md:py-20 bg-slate-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className={`text-center mb-10 md:mb-14 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            My Creative <span className="text-coral-400">Journey</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto mb-7">
            From Graphic Designer to Lead Designer at ProcessDrive India, across design, UI/UX, motion and AI video.
          </p>

          <button
            type="button"
            onClick={handleDownloadResume}
            className="group bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-400 hover:to-coral-500 text-white px-7 py-3 rounded-full font-semibold flex items-center space-x-2 mx-auto transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-coral-500/25"
          >
            <Download className="w-5 h-5" />
            <span>Download Resume</span>
          </button>
        </div>

        {/* Timeline Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 md:mb-12">
          {JOURNEY_CARDS.map((card, index) => (
            <div
              key={card.year}
              className={`group relative transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`h-full bg-slate-900/60 border rounded-2xl p-5 sm:p-6 text-white shadow-xl transition-colors duration-300 hover:border-coral-400/50 ${
                  card.isHighlight ? 'border-coral-400/50' : 'border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-bold text-lg sm:text-xl text-coral-400">{card.year}</span>
                  <div className={`w-10 h-10 sm:w-11 sm:h-11 border rounded-xl flex items-center justify-center ${card.accent}`} aria-hidden="true">
                    {card.icon}
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 leading-tight">{card.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Professional Experience (first 3 points shown with Show more) */}
        <div
          className={`grid lg:grid-cols-2 gap-5 sm:gap-6 mb-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {EXPERIENCES.map((exp, index) => {
            const isExpanded = Boolean(expandedJobs[index]);
            const hasMore = exp.highlights.length > 4;
            const visiblePoints = isExpanded || !hasMore ? exp.highlights : exp.highlights.slice(0, 3);
            const remaining = exp.highlights.length - 3;

            return (
              <div
                key={exp.role}
                className="bg-slate-900/60 backdrop-blur-sm border border-slate-700 hover:border-coral-400/50 rounded-3xl p-6 sm:p-8 transition-colors duration-300 flex flex-col"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center space-x-2 text-coral-400 mb-1">
                      <Briefcase className="w-4 h-4" />
                      <span className="text-sm font-semibold">{exp.period}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-slate-300 font-medium text-sm sm:text-base">{exp.company}</p>
                  </div>
                  <span className="inline-flex items-center space-x-1 bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs sm:text-sm border border-slate-700">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{exp.location}</span>
                  </span>
                </div>

                <ul className="space-y-2.5 text-slate-300 text-sm leading-relaxed">
                  {visiblePoints.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start space-x-2.5">
                      <span className="w-1.5 h-1.5 bg-coral-400 rounded-full mt-2 flex-shrink-0" aria-hidden="true"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {hasMore && (
                  <button
                    type="button"
                    onClick={() => toggleJob(index)}
                    aria-expanded={isExpanded}
                    className="mt-2 self-start inline-flex items-center space-x-1.5 text-sm font-semibold text-coral-400 hover:text-coral-300 transition-colors rounded-md py-2.5"
                  >
                    <span>{isExpanded ? 'Show less' : `Show more (${remaining})`}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Education Bar */}
        <div
          className={`bg-slate-900/40 border border-slate-700/80 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex items-center space-x-4 text-left">
            <div className="w-11 h-11 sm:w-12 sm:h-12 bg-purple-500/20 border border-purple-400/30 rounded-xl flex items-center justify-center text-purple-400 flex-shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base sm:text-lg">
                B.E. – Electronics and Communication Engineering
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm">Government College of Engineering, Dharmapuri</p>
            </div>
          </div>
          <span className="px-4 py-1.5 bg-slate-800 border border-slate-700 text-slate-200 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
            2017 – 2021
          </span>
        </div>
      </div>
    </section>
  );
};

export default Journey;

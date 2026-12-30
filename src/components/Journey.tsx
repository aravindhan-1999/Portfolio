import { useState, useEffect, useRef } from 'react';
import { Calendar, Users, Zap, Crown, Download, Briefcase, MapPin, Sparkles, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';

const JOURNEY_CARDS = [
  {
    year: '2022',
    title: 'Graphic Designer',
    description:
      'Joined ProcessDrive India (Tirupattur), building motion graphics, animated storytelling elements, and promotional assets for internal and client projects',
    icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6" />,
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    year: '2023–24',
    title: 'Motion & Video Growth',
    description:
      'Produced explainer videos, product animations, and social media reels with Adobe After Effects as primary tool alongside DaVinci Resolve',
    icon: <Users className="w-5 h-5 sm:w-6 sm:h-6" />,
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    year: '2025',
    title: 'Promoted to Lead Designer',
    description:
      'Leading motion graphics and video delivery for RentAsst and AIM2C in Hosur (10+ videos/mo, 30–60s). Recognized with Extra Mile Award 2025',
    icon: <Crown className="w-5 h-5 sm:w-6 sm:h-6" />,
    gradient: 'from-emerald-500 to-emerald-600',
  },
  {
    year: '2026',
    title: 'AI Video & Certified Lead',
    description:
      'Google Flow AI video + Claude-assisted Adobe workflows. Anthropic Claude Certified Associate (Oct 2026) & Creative All-Rounder Award (Dec 2026)',
    icon: <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />,
    gradient: 'from-yellow-500 to-yellow-600',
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
      'Lead motion graphics and video delivery for RentAsst and AIM2C, creating promotional videos, product animations and animated brand content.',
      'Create product explainers, advertisements, social media reels, corporate videos, launch films and character animations, primarily using Adobe After Effects.',
      'Produce 10+ videos per month, typically 30–60 seconds long, translating requirements into creative concepts, storyboards and final video deliverables.',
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
      'Created motion graphics, animated storytelling elements and promotional content for internal and client-facing projects.',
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
            3.5 years in motion graphics &amp; video within a 4.5+ year design career — from Graphic Designer to Lead Designer at ProcessDrive India.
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
                className={`relative h-full bg-gradient-to-br ${card.gradient} rounded-2xl p-5 sm:p-6 text-white shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden ${
                  card.isHighlight ? 'ring-2 sm:ring-4 ring-yellow-400/50' : ''
                }`}
              >
                <div className="relative z-10 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span className="font-bold text-base sm:text-lg">{card.year}</span>
                    </div>
                    {card.isHighlight && (
                      <div className="w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center" aria-hidden="true">
                        <Crown className="w-4 h-4 text-yellow-900" />
                      </div>
                    )}
                  </div>

                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                    {card.icon}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold mb-2 leading-tight">{card.title}</h3>
                  <p className="text-xs sm:text-sm opacity-95 leading-relaxed flex-grow">{card.description}</p>
                </div>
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
            const hasMore = exp.highlights.length > 3;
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
                    className="mt-4 self-start inline-flex items-center space-x-1.5 text-sm font-semibold text-coral-400 hover:text-coral-300 transition-colors rounded-md py-1"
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
          className={`bg-slate-900/40 border border-slate-700/80 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex items-center space-x-4 text-center sm:text-left">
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

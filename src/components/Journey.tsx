import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Users, Zap, Crown, Download, Briefcase, MapPin, Sparkles, GraduationCap } from 'lucide-react';
import photoshopIcon from '../assets/photoshop.png';
import illustratorIcon from '../assets/illustrator.png';
import afterEffectsIcon from '../assets/after-effects.png';
import figmaIcon from '../assets/figma.png';
import davinciIcon from '../assets/DaVinci_Resolve.png';
import canvaIcon from '../assets/Canva.png';
import blenderIcon from '../assets/Blender.png';
import premiereProIcon from '../assets/premiere-pro.png';

const Journey = () => {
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

  const journeyCards = [
    {
      year: "2022",
      title: "Graphic Designer",
      description: "Joined ProcessDrive India (Tirupattur), building motion graphics, animated storytelling elements, and promotional assets for internal and client projects",
      icon: <Zap className="w-6 h-6" />,
      gradient: "from-blue-500 to-blue-600"
    },
    {
      year: "2023–24", 
      title: "Motion & Video Growth",
      description: "Produced explainer videos, product animations, and social media reels with Adobe After Effects as primary tool alongside DaVinci Resolve",
      icon: <Users className="w-6 h-6" />,
      gradient: "from-purple-500 to-purple-600"
    },
    {
      year: "2025",
      title: "Promoted to Lead Designer",
      description: "Leading motion graphics and video delivery for RentAsst and AIM2C in Hosur (~10 videos/mo, 30–60s). Recognized with Extra Mile Award 2025",
      icon: <Crown className="w-6 h-6" />,
      gradient: "from-emerald-500 to-emerald-600"
    },
    {
      year: "2026",
      title: "AI Video & Certified Lead",
      description: "Google Flow AI video + Claude-assisted Adobe workflows. Anthropic Claude Certified Associate (Oct 2026) & Creative All-Rounder Award (Dec 2026)",
      icon: <Sparkles className="w-6 h-6" />,
      gradient: "from-yellow-500 to-yellow-600",
      isHighlight: true
    }
  ];

  const experiences = [
    {
      role: "Lead Designer",
      period: "06/2025 – Present",
      company: "ProcessDrive India Pvt. Ltd.",
      location: "Hosur",
      highlights: [
        "Lead motion graphics and video delivery for RentAsst and AIM2C, creating promotional videos, product animations and animated brand content.",
        "Create product explainers, advertisements, social media reels, corporate videos, launch films and character animations, primarily using Adobe After Effects.",
        "Produce approximately 10 videos per month, typically 30–60 seconds long, translating requirements into creative concepts, storyboards and final video deliverables.",
        "Use Google Flow for AI-assisted video creation and Claude to help configure Adobe tools within creative production workflows.",
        "Mentor designers and review motion, video and design deliverables for visual quality, storytelling and brand consistency.",
        "Collaborate with marketing, development and business teams on creative requirements and end-to-end production from concept and storyboard to final delivery."
      ]
    },
    {
      role: "Graphic Designer",
      period: "06/2022 – 06/2025",
      company: "ProcessDrive India Pvt. Ltd.",
      location: "Tirupattur",
      highlights: [
        "Created motion graphics, animated storytelling elements and promotional content for internal and client-facing projects.",
        "Produced explainer videos, product animations and social media reels, using Adobe After Effects as the primary tool alongside DaVinci Resolve.",
        "Supported product and marketing teams with consistent video and motion assets delivered within deadlines."
      ]
    }
  ];

  const toolsAndTechnologies = [
    { name: "Photoshop", icon: photoshopIcon, category: "Design" },
    { name: "Illustrator", icon: illustratorIcon, category: "Design" },
    { name: "Figma", icon: figmaIcon, category: "Design" },
    { name: "Canva", icon: canvaIcon, category: "Design" },
    { name: "After Effects", icon: afterEffectsIcon, category: "Video & Motion" },
    { name: "DaVinci Resolve", icon: davinciIcon, category: "Video & Motion" },
    { name: "Premiere Pro", icon: premiereProIcon, category: "Video & Motion" },
    { name: "Blender", icon: blenderIcon, category: "Audio & 3D" }
  ];

  const aiAndAudioTools = [
    {
      group: "Generative AI",
      accent: "text-coral-400 border-coral-400/30 bg-coral-500/10",
      items: ["Claude", "ChatGPT", "Gemini", "Google Flow", "Google Veo", "Kling AI", "Nano Banana", "RunwayML"]
    },
    {
      group: "Audio & 3D",
      accent: "text-emerald-400 border-emerald-400/30 bg-emerald-500/10",
      items: ["ElevenLabs", "HeyGen", "Blender", "Blender MCP", "AI-assisted 3D workflows"]
    }
  ];

  const handleDownloadResume = () => {
    window.open(`${import.meta.env.BASE_URL}Aravindhan_P_Resume.pdf`, '_blank');
  };

  return (
    <section ref={sectionRef} id="journey" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My Creative <span className="text-coral-400">Journey</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
            3.5 years in motion graphics &amp; video within a 4.5+ year design career — powered by Adobe After Effects, DaVinci Resolve, and AI video workflows
          </p>
          
          {/* Resume Download Button */}
          <button 
            onClick={handleDownloadResume}
            className="group bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-400 hover:to-coral-500 text-white px-8 py-3 rounded-full font-semibold flex items-center space-x-2 mx-auto transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-coral-500/25"
          >
            <Download className="w-5 h-5" />
            <span>Download Resume</span>
          </button>
        </div>

        {/* Journey Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {journeyCards.map((card, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-1000 delay-${index * 200} ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className={`relative h-full min-h-[260px] bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden ${
                card.isHighlight ? 'ring-4 ring-yellow-400/50' : ''
              }`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 right-4 w-20 h-20 border border-white/20 rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 border border-white/20 rounded-full"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col">
                  {/* Year Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span className="font-bold text-lg">{card.year}</span>
                    </div>
                    {card.isHighlight && (
                      <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                        <Crown className="w-4 h-4 text-yellow-800" />
                      </div>
                    )}
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                    {card.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 leading-tight">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm opacity-90 leading-relaxed flex-grow">
                    {card.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Professional Experience Details */}
        <div className={`grid lg:grid-cols-2 gap-6 mb-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-800/60 backdrop-blur-sm border border-slate-700 hover:border-coral-400/50 rounded-3xl p-8 transition-colors duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center space-x-2 text-coral-400 mb-1">
                    <Briefcase className="w-4 h-4" />
                    <span className="text-sm font-semibold">{exp.period}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                  <p className="text-slate-300 font-medium">{exp.company}</p>
                </div>
                <span className="inline-flex items-center space-x-1 bg-slate-700/70 text-slate-300 px-3 py-1 rounded-full text-sm">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{exp.location}</span>
                </span>
              </div>
              <ul className="space-y-2.5 text-slate-300 text-sm leading-relaxed">
                {exp.highlights.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start space-x-2.5">
                    <span className="w-1.5 h-1.5 bg-coral-400 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education Bar */}
        <div className={`bg-slate-800/40 border border-slate-700/80 rounded-2xl p-6 mb-16 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center space-x-4 text-center sm:text-left">
            <div className="w-12 h-12 bg-purple-500/20 border border-purple-400/30 rounded-xl flex items-center justify-center text-purple-400 flex-shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-lg">B.E. – Electronics and Communication Engineering</h4>
              <p className="text-slate-300 text-sm">Government College of Engineering, Dharmapuri</p>
            </div>
          </div>
          <span className="px-4 py-1.5 bg-slate-700/70 text-slate-200 rounded-full text-sm font-medium whitespace-nowrap">
            2017 – 2021
          </span>
        </div>

        {/* Tools & Technologies Section */}
        <div className={`bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-3xl font-bold text-white mb-3 text-center">
            Tools &amp; <span className="text-coral-400">Technologies</span>
          </h3>
          <p className="text-center text-slate-400 text-sm mb-8">
            Primary Tool: <span className="text-coral-400 font-semibold">Adobe After Effects</span> — supported by design, video, generative AI, audio &amp; 3D workflows
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
            {toolsAndTechnologies.map((tool, index) => (
              <div 
                key={index}
                className="group relative bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600 hover:border-coral-400/50 rounded-2xl p-4 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg"
                title={tool.name}
              >
                {/* Tool Icon */}
                <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                  <img 
                    src={tool.icon} 
                    alt={tool.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-200"
                  />
                </div>
                
                {/* Tool Name */}
                <h4 className="text-slate-300 group-hover:text-coral-400 font-medium text-xs leading-tight transition-colors duration-200">
                  {tool.name}
                </h4>
                
                {/* Category Badge */}
                <span className="inline-block mt-2 px-2 py-0.5 bg-slate-600/50 text-slate-400 text-[10px] rounded-full">
                  {tool.category}
                </span>
              </div>
            ))}
          </div>

          {/* Generative AI & Audio/3D Toolstack */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {aiAndAudioTools.map((stack, index) => (
              <div key={index} className="bg-slate-700/30 border border-slate-600/60 rounded-2xl p-6">
                <h4 className="text-white font-semibold mb-4 flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-coral-400" />
                  <span>{stack.group}</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map((item, itemIdx) => (
                    <span
                      key={itemIdx}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium border ${stack.accent}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Skills Summary */}
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-slate-700/30 rounded-xl">
              <h5 className="text-coral-400 font-semibold mb-2">Design & Product</h5>
              <p className="text-slate-300 text-sm">Brand Identity, UI/UX, Wireframing, Prototyping, Design Systems, Dashboards</p>
            </div>
            <div className="text-center p-4 bg-slate-700/30 rounded-xl">
              <h5 className="text-blue-400 font-semibold mb-2">Creative Production</h5>
              <p className="text-slate-300 text-sm">Motion Graphics, Video Editing, 2D Animation, 3D, Creative Direction</p>
            </div>
            <div className="text-center p-4 bg-slate-700/30 rounded-xl">
              <h5 className="text-purple-400 font-semibold mb-2">AI Workflows</h5>
              <p className="text-slate-300 text-sm">AI Visual Creation, AI Video Editing, Visual Storytelling, Prompt Engineering</p>
            </div>
            <div className="text-center p-4 bg-slate-700/30 rounded-xl">
              <h5 className="text-emerald-400 font-semibold mb-2">Leadership</h5>
              <p className="text-slate-300 text-sm">Team Mentoring, Creative Review, Quality Control, Workflow Management</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;

import React, { useState, useEffect, useRef } from 'react';
import { Film, Video, Palette, Users } from 'lucide-react';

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

  const expertiseAreas = [
    {
      icon: <Film className="w-8 h-8" />,
      title: "Motion Graphics & 2D",
      description: "Primary tool: Adobe After Effects — 2D animation, compositing, tracking, rotoscoping & explainers",
      services: ["2D Animation", "Text & Logo Animation", "Compositing", "Motion Tracking", "Rotoscoping", "Character Animation", "Product Explainers", "Storyboarding"],
      tools: ["After Effects (Primary)", "Illustrator", "Photoshop"],
      projectTypes: ["Product Explainers", "Animated Logos & Mascots", "Character Animations"],
      gradient: "from-coral-500 to-coral-600"
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Video Editing & AI Video",
      description: "~10 videos/month (30–60s) blending editorial pacing with Google Flow AI video creation",
      services: ["Video Editing", "AI Video Editing", "Google Flow Workflows", "Multilingual Launch Films", "Advertisements", "Social Media Reels", "Corporate Videos", "Visual Storytelling"],
      tools: ["DaVinci Resolve", "Premiere Pro", "Google Flow", "Google Veo", "Kling AI", "RunwayML", "Nano Banana"],
      projectTypes: ["30–60s Ads & Reels", "Launch Films", "AI-Assisted Campaigns"],
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Design & Product",
      description: "Graphic design, brand identities, UI/UX, responsive web, mobile apps and SaaS dashboards",
      services: ["Graphic Design", "Brand Identity", "UI/UX Design", "Wireframing & Prototyping", "Design Systems", "Responsive Web", "Mobile Apps", "Dashboards"],
      tools: ["Photoshop", "Illustrator", "Figma", "Canva"],
      projectTypes: ["Brand Systems & Mascots", "Web & Mobile UI", "SaaS Dashboards"],
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Audio, 3D & Leadership",
      description: "Claude-assisted Adobe setup, Blender MCP & audio workflows paired with team mentoring",
      services: ["Claude Adobe Setup", "Prompt Engineering", "3D & AI-Assisted 3D", "Voice & Avatar Content", "Team Mentoring", "Creative Review", "Quality Control", "Workflow Management"],
      tools: ["Claude", "ChatGPT", "Gemini", "ElevenLabs", "HeyGen", "Blender", "Blender MCP"],
      projectTypes: ["AI-Assisted 3D Scenes", "Voice/Avatar Videos", "Concept-to-Delivery Lead"],
      gradient: "from-emerald-500 to-emerald-600"
    }
  ];

  return (
    <section ref={sectionRef} id="expertise" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="text-coral-400">Expertise</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Motion-first expertise built around Adobe After Effects, video editing, Google Flow AI creation, design systems, and team leadership
          </p>
        </div>

        {/* Expertise Cards */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {expertiseAreas.map((area, index) => (
            <div
              key={index}
              className={`group cursor-pointer transition-all duration-300 h-80 ${
                activeExpertise === index ? 'scale-105' : 'hover:scale-102'
              }`}
              onClick={() => setActiveExpertise(index)}
            >
              <div className={`relative h-full bg-gradient-to-br ${area.gradient} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${
                activeExpertise === index ? 'ring-4 ring-offset-4 ring-offset-slate-800 ring-coral-400/50' : ''
              }`}>
                {/* Front Side */}
                <div className={`absolute inset-0 p-6 flex flex-col justify-center transition-all duration-500 ${
                  activeExpertise === index ? 'opacity-0 rotate-y-180' : 'opacity-100'
                }`}>
                  <div className="mb-4 opacity-90 group-hover:opacity-100 transition-opacity">
                    {area.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{area.title}</h3>
                  <p className="text-sm opacity-90 leading-relaxed">{area.description}</p>
                </div>

                {/* Back Side - Tools & Skills */}
                <div className={`absolute inset-0 p-6 flex flex-col justify-center transition-all duration-500 ${
                  activeExpertise === index ? 'opacity-100' : 'opacity-0 rotate-y-180'
                }`}>
                  <h4 className="text-lg font-bold mb-4">Tools & Skills</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-semibold mb-2">Primary Tools:</p>
                      <div className="flex flex-wrap gap-1">
                        {area.tools.slice(0, 2).map((tool, toolIndex) => (
                          <span key={toolIndex} className="text-xs bg-white/20 px-2 py-1 rounded">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-2">Project Types:</p>
                      <div className="space-y-1">
                        {area.projectTypes.slice(0, 3).map((type, typeIndex) => (
                          <p key={typeIndex} className="text-xs opacity-90">• {type}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Expertise Detail */}
        <div className={`bg-slate-700/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-600 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${expertiseAreas[activeExpertise].gradient} rounded-xl flex items-center justify-center text-white`}>
                {expertiseAreas[activeExpertise].icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {expertiseAreas[activeExpertise].title}
                </h3>
                <p className="text-slate-300">{expertiseAreas[activeExpertise].description}</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {expertiseAreas[activeExpertise].services.map((service, index) => (
              <div 
                key={index}
                className="group bg-slate-600/50 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-500 hover:border-coral-400/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-slate-200 font-medium">{service}</span>
                  <div className="w-2 h-2 bg-coral-400 rounded-full group-hover:scale-150 transition-transform duration-200"></div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-600/60 flex flex-wrap items-center gap-2">
            <span className="text-slate-400 text-sm font-semibold mr-2">Tools:</span>
            {expertiseAreas[activeExpertise].tools.map((tool, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-slate-800/70 border border-slate-600 text-slate-200 text-sm rounded-full"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
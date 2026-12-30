import { useState } from 'react';
import { Play, Film, ExternalLink } from 'lucide-react';
import { assetUrl } from '../data/portfolioData';

const YOUTUBE_VIDEO_ID = 't6-FLWjWrDQ';
const YOUTUBE_WATCH_URL = `https://youtu.be/${YOUTUBE_VIDEO_ID}`;
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&playsinline=1`;

const Showreel = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="showreel" className="py-14 md:py-20 bg-slate-950 relative overflow-hidden scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-coral-500/15 border border-coral-400/30 text-coral-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Film className="w-3.5 h-3.5" />
            <span>Showreel 2026</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Design &amp; Motion <span className="text-coral-400">Showreel</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            A 3-minute highlight spanning 2D animation, motion graphics, video &amp; VFX, AI films, 3D, UI/UX, branding, illustration, and print.
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 bg-black shadow-2xl aspect-video group">
          {isPlaying ? (
            <iframe
              src={YOUTUBE_EMBED_URL}
              title="Aravindhan P — Design & Motion Showreel 2026"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full h-full border-0"
            />
          ) : (
            <>
              <img
                src={assetUrl('works/showreel/poster.webp')}
                alt="Design & Motion Showreel 2026 poster"
                loading="lazy"
                width={1280}
                height={720}
                className="w-full h-full object-contain bg-black"
              />
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer"
                aria-label="Play Showreel"
              >
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-coral-500 hover:bg-coral-400 text-white flex items-center justify-center shadow-2xl shadow-coral-500/40 transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-6 h-6 sm:w-9 sm:h-9 ml-1" />
                </div>
              </button>
            </>
          )}
        </div>

        <div className="mt-3 text-center">
          <a
            href={YOUTUBE_WATCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 py-3 text-sm font-medium text-slate-400 hover:text-coral-400 transition-colors"
          >
            <span>Watch on YouTube</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Showreel;

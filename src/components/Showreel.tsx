import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Expand, Film } from 'lucide-react';
import { assetUrl } from '../data/portfolioData';
import LightboxModal from './LightboxModal';

const Showreel = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      if (!hasStarted) {
        vid.muted = false;
        setIsMuted(false);
      }
      vid.volume = 1;
      vid
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasStarted(true);
        })
        .catch(() => {
          vid.muted = true;
          setIsMuted(true);
          vid.play().then(() => {
            setIsPlaying(true);
            setHasStarted(true);
          });
        });
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (vid) {
      vid.muted = nextMuted;
      if (!nextMuted) vid.volume = 1;
    }
  };

  const openFull = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    setLightboxOpen(true);
  };

  return (
    <section id="showreel" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-coral-500/15 border border-coral-400/30 text-coral-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Film className="w-3.5 h-3.5" />
            <span>Official Showreel</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Design &amp; Motion <span className="text-coral-400">Showreel</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A 3-minute highlight spanning 2D animation, motion graphics, video &amp; VFX, AI films, 3D, UI/UX, branding, illustration, and print.
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 bg-black shadow-2xl aspect-video group">
          <video
            ref={videoRef}
            src={assetUrl('works/showreel/aravindhan-showreel.mp4')}
            poster={assetUrl('works/showreel/poster.webp')}
            playsInline
            preload="metadata"
            controls={hasStarted}
            muted={isMuted}
            onPlay={() => {
              setIsPlaying(true);
              setHasStarted(true);
            }}
            onPause={() => setIsPlaying(false)}
            onVolumeChange={(e) => {
              const v = e.currentTarget;
              setIsMuted(v.muted || v.volume === 0);
            }}
            className="w-full h-full object-contain bg-black"
          />

          {/* Clean Center Play CTA before first play */}
          {!hasStarted && (
            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors"
              aria-label="Play Showreel with sound"
            >
              <div className="w-20 h-20 rounded-full bg-coral-500 hover:bg-coral-400 text-white flex items-center justify-center shadow-2xl shadow-coral-500/40 transition-transform duration-300 group-hover:scale-110">
                <Play className="w-9 h-9 ml-1" />
              </div>
            </button>
          )}

          {/* Top-Right Compact Controls */}
          <div className="absolute top-4 right-4 z-10 flex items-center space-x-2 opacity-95">
            <button
              onClick={toggleMute}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-coral-500 text-white text-xs font-semibold border border-white/20 backdrop-blur-md transition-colors"
              aria-label={isMuted ? 'Unmute showreel' : 'Mute showreel'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isMuted ? 'Unmute' : 'Sound On'}</span>
            </button>
            {hasStarted && (
              <button
                onClick={togglePlay}
                className="w-8 h-8 rounded-full bg-black/75 hover:bg-coral-500 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors"
                aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
            )}
            <button
              onClick={openFull}
              className="w-8 h-8 rounded-full bg-black/75 hover:bg-coral-500 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors"
              aria-label="Open showreel full screen"
            >
              <Expand className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <LightboxModal
        items={[
          {
            title: 'Aravindhan P — Official Showreel',
            subtitle: '2D Animation · Motion Graphics · Video & VFX · AI Video · 3D · UI/UX',
            categoryLabel: 'Showreel',
            description: 'Complete showreel highlighting multidisciplinary work across Adobe After Effects, DaVinci Resolve, Blender, Illustrator, Figma, and generative AI video workflows.',
            image: 'works/showreel/poster.webp',
            video: 'works/showreel/aravindhan-showreel.mp4',
            tools: ['After Effects', 'DaVinci Resolve', 'Blender', 'Illustrator', 'Figma', 'Google Flow'],
          },
        ]}
        activeIndex={lightboxOpen ? 0 : null}
        onClose={() => setLightboxOpen(false)}
        onNavigate={() => undefined}
      />
    </section>
  );
};

export default Showreel;

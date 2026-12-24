import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Volume2, VolumeX, Maximize2, Minimize2 } from 'lucide-react';
import { assetUrl } from '../data/portfolioData';

export interface LightboxItem {
  title: string;
  subtitle?: string;
  categoryLabel?: string;
  description?: string;
  image: string;
  video?: string;
  tools?: string[];
  silent?: boolean;
  scrollable?: boolean;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollStageRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isTallImage, setIsTallImage] = useState(false);
  const [scrollMode, setScrollMode] = useState(true);

  useEffect(() => {
    setIsTallImage(Boolean(current?.scrollable));
    setScrollMode(Boolean(current?.scrollable));
    if (scrollStageRef.current) {
      scrollStageRef.current.scrollTop = 0;
    }
  }, [activeIndex, current?.scrollable, current?.image]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key.toLowerCase() === 'm' && videoRef.current) {
        const nextMuted = !videoRef.current.muted;
        videoRef.current.muted = nextMuted;
        setIsMuted(nextMuted);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !current?.video) return;

    vid.muted = current.silent ? true : isMuted;
    vid.volume = 1;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (!vid.muted) {
          vid.muted = true;
          setIsMuted(true);
          vid.play().catch(() => undefined);
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.video, current?.silent]);

  if (!isOpen || !current || activeIndex === null) return null;

  const goPrev = () => onNavigate((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onNavigate((activeIndex + 1) % items.length);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    vid.muted = nextMuted;
    if (!nextMuted && vid.volume === 0) vid.volume = 1;
    setIsMuted(nextMuted);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-slate-800/90 hover:bg-coral-500 text-white border border-slate-600 flex items-center justify-center transition-colors"
        aria-label="Close preview"
      >
        <X className="w-5 h-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-800/90 hover:bg-coral-500 text-white border border-slate-600 flex items-center justify-center transition-colors"
            aria-label="Previous item"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-800/90 hover:bg-coral-500 text-white border border-slate-600 flex items-center justify-center transition-colors"
            aria-label="Next item"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        className="relative max-w-6xl w-full bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Media Stage */}
        <div
          ref={scrollStageRef}
          className={`relative bg-slate-950 flex justify-center h-[66vh] min-h-[260px] ${
            !current.video && isTallImage && scrollMode
              ? 'overflow-y-auto overflow-x-hidden items-start p-4'
              : 'overflow-hidden items-center'
          }`}
        >
          {current.video ? (
            <>
              <video
                ref={videoRef}
                key={current.video}
                src={assetUrl(current.video)}
                poster={assetUrl(current.image)}
                controls
                autoPlay
                loop
                playsInline
                preload="metadata"
                onVolumeChange={(e) => {
                  const v = e.currentTarget;
                  setIsMuted(v.muted || v.volume === 0);
                }}
                className="max-h-[66vh] w-auto max-w-full object-contain"
              />
              {!current.silent && (
                <button
                  onClick={toggleMute}
                  className="absolute top-3 left-3 z-10 inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-coral-500 text-white text-xs font-semibold border border-white/20 backdrop-blur-sm transition-colors"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  title={isMuted ? 'Unmute (M)' : 'Mute (M)'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isMuted ? 'Unmute' : 'Sound On'}</span>
                </button>
              )}
            </>
          ) : (
            <>
              <img
                src={assetUrl(current.image)}
                alt={current.title}
                onLoad={(e) => {
                  const img = e.currentTarget;
                  const tall = img.naturalHeight > img.naturalWidth * 1.45;
                  if (tall) {
                    setIsTallImage(true);
                    setScrollMode(true);
                  }
                }}
                className={
                  isTallImage && scrollMode
                    ? 'w-full max-w-4xl h-auto rounded-lg shadow-2xl'
                    : 'max-h-[66vh] w-auto max-w-full object-contain'
                }
              />
              {isTallImage && (
                <button
                  onClick={() => setScrollMode((m) => !m)}
                  className="fixed sm:absolute top-4 left-4 z-20 inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-coral-500 text-white text-xs font-semibold border border-slate-600 backdrop-blur-sm transition-colors shadow-lg"
                >
                  {scrollMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                  <span>{scrollMode ? 'Fit Screen' : 'Scroll Full Page'}</span>
                </button>
              )}
            </>
          )}
        </div>

        {/* Details Bar */}
        <div className="p-5 sm:p-6 bg-slate-900 border-t border-slate-800 overflow-y-auto">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {current.categoryLabel && (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-coral-500/20 text-coral-400 border border-coral-400/30">
                    {current.video && <Play className="w-3 h-3" />}
                    <span>{current.categoryLabel}</span>
                  </span>
                )}
                {current.video && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {current.silent ? 'HD · No Source Audio' : 'HD · Original Audio'}
                  </span>
                )}
                {!current.video && isTallImage && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/30">
                    {scrollMode ? 'Full-Length Page · Scroll to Explore' : 'Fit View'}
                  </span>
                )}
                {current.subtitle && (
                  <span className="text-slate-400 text-xs font-medium">{current.subtitle}</span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">{current.title}</h3>
              {current.description && (
                <p className="text-slate-300 text-sm mt-2 leading-relaxed">{current.description}</p>
              )}
            </div>

            <div className="text-slate-400 text-xs font-medium whitespace-nowrap">
              {activeIndex + 1} / {items.length}
            </div>
          </div>

          {current.tools && current.tools.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800">
              {current.tools.map((tool, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LightboxModal;

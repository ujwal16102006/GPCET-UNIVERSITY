'use client';

import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * Full-bleed campus drone hero video (upright 1280x720 H.264, muted, faststart).
 * Includes a subtle Play/Pause control for accessibility and comfortable viewing.
 */
export function HeroCampusVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-navy lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-0">
      <video
        ref={videoRef}
        src="/videos/hero-campus.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setReady(true)}
        onError={() => setReady(false)}
        aria-label="G Pullaiah University aerial campus tour"
        className="h-full w-full object-cover object-center"
      />

      {ready && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? 'Play campus video' : 'Pause campus video'}
          className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1 bg-black/55 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur-xs transition-colors hover:bg-black/80"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
      )}
    </div>
  );
}

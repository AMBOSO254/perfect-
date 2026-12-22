import React, { useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';

interface SilentAutoplayVideoProps {
  title: string;
  subtitle?: string;
  posterImage: string;
  embedType?: 'studio' | 'tiktok' | 'youtube' | 'mp4';
  embedUrl?: string;
  duration?: string;
  badgeLabel?: string;
  aspectClass?: string;
}

function extractTikTokVideoId(input: string): string {
  const match = input.match(/\/video\/(\d+)/);
  if (match && match[1]) return match[1];
  const embedMatch = input.match(/\/(?:embed\/v2|player\/v1)\/(\d+)/);
  if (embedMatch && embedMatch[1]) return embedMatch[1];
  return input.trim();
}

export const SilentAutoplayVideo: React.FC<SilentAutoplayVideoProps> = ({
  title,
  subtitle = 'Perfect Health Solutions · Studio Briefing',
  posterImage,
  embedType = 'studio',
  embedUrl,
  duration = '01:45',
  badgeLabel,
  aspectClass = 'aspect-[9/16]',
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [mediaError, setMediaError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const showIframe =
    !mediaError && embedUrl && (embedType === 'tiktok' || embedType === 'youtube');
  const showMp4 = !mediaError && embedUrl && embedType === 'mp4';

  const getEmbedSrc = () => {
    if (!embedUrl) return '';
    if (embedType === 'tiktok') {
      const videoId = extractTikTokVideoId(embedUrl);
      return `https://www.tiktok.com/player/v1/${videoId}?autoplay=1&loop=1&muted=1&controls=1&music_info=0&description=0&rel=0`;
    }
    if (embedType === 'youtube') {
      const cleanId = embedUrl.replace(
        /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/,
        '$2'
      );
      return `https://www.youtube-nocookie.com/embed/${cleanId}?autoplay=1&mute=1&loop=1&playlist=${cleanId}&controls=0&modestbranding=1&rel=0`;
    }
    return embedUrl;
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (embedType === 'tiktok' && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        {
          type: nextMuted ? 'mute' : 'unMute',
          'x-tiktok-player': true,
        },
        '*'
      );
    }
  };

  return (
    <div
      className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden bg-[#072b18] select-none group`}
    >
      {showIframe ? (
        <div className="relative w-full h-full bg-black">
          <iframe
            ref={iframeRef}
            src={getEmbedSrc()}
            title={title}
            className="w-full h-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            onError={() => setMediaError(true)}
          />

          {badgeLabel && (
            <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 backdrop-blur-md px-2.5 py-1 border border-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A2D824]" />
              <span className="font-mono text-[10px] font-semibold tracking-wider text-white uppercase">
                {badgeLabel}
              </span>
            </div>
          )}

          {embedType === 'tiktok' && (
            <button
              type="button"
              onClick={handleToggleMute}
              className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 hover:bg-[#E3007B] text-white backdrop-blur-md px-3 py-1.5 border border-white/20 text-[11px] font-semibold transition-colors cursor-pointer shadow-md"
              aria-label={isMuted ? 'Turn sound on' : 'Mute video'}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-[#A2D824]" />
                  <span>Unmute</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#A2D824]" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          )}
        </div>
      ) : showMp4 ? (
        <video
          src={embedUrl}
          poster={posterImage}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          onError={() => setMediaError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        /* Animated Studio Visual Loop using high-resolution generated botanical photography */
        <div className="relative w-full h-full overflow-hidden">
          <motion.img
            src={posterImage}
            alt={title}
            referrerPolicy="no-referrer"
            animate={
              isPlaying
                ? {
                    scale: [1, 1.07, 1.02, 1],
                    x: [0, -6, 4, 0],
                    y: [0, -4, 3, 0],
                  }
                : { scale: 1 }
            }
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-full object-cover"
          />

          {/* Contrast Scrim for Overlaid Typography */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/45" />

          {/* Top Left Studio Tag */}
          {badgeLabel && (
            <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 backdrop-blur-md px-2.5 py-1 border border-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A2D824]" />
              <span className="font-mono text-[10px] font-semibold tracking-wider text-white uppercase">
                {badgeLabel}
              </span>
            </div>
          )}

          {/* Top Right Duration Pill */}
          <div className="absolute top-3 right-3 z-10 rounded-full bg-slate-950/70 backdrop-blur-md px-2.5 py-1 border border-white/15 font-mono text-[10px] font-medium text-white/90 tabular-nums">
            {duration}
          </div>

          {/* Animated Audio Waveform & Editorial Video Caption */}
          <div className="absolute bottom-3 left-3 right-3 z-10 space-y-2.5">
            <div className="flex items-end gap-1 h-4" aria-hidden="true">
              {[0.5, 0.9, 0.4, 1, 0.65, 0.85, 0.45, 0.75].map((height, idx) => (
                <motion.span
                  key={idx}
                  className="w-1 rounded-full bg-[#A2D824]"
                  animate={
                    isPlaying
                      ? {
                          height: [`${height * 16}px`, `${Math.max(4, (1 - height) * 16)}px`, `${height * 16}px`],
                        }
                      : { height: '4px' }
                  }
                  transition={{
                    duration: 1.1 + idx * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
              <span className="ml-2 font-mono text-[10px] text-[#A2D824] tracking-wide uppercase">
                {isPlaying ? 'Autoplay Loop' : 'Paused'}
              </span>
            </div>

            <div className="rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/10 p-3">
              <p className="text-xs font-semibold text-white leading-snug line-clamp-2">
                {title}
              </p>
              <p className="text-[11px] text-white/75 mt-0.5 truncate">{subtitle}</p>
            </div>

            {/* Interactive Controls */}
            <div className="flex items-center justify-between pt-0.5">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer"
                aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer"
                aria-label={isMuted ? 'Unmute stream' : 'Mute stream'}
              >
                {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                <span>{isMuted ? 'Silent' : 'Audio On'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

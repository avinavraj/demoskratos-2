import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Disc3, Pause, Play } from 'lucide-react';
import { brandConfig } from '../config/brand.config';
import { MEDIA, VINYL_SIDES } from '../data/seed';
import { formatCurrency } from '../lib/format';
import { LUXE_EASE, microTransition } from '../lib/motion';
import { MotionReveal } from './MotionReveal';

const EQ_DELAYS = ['0s', '0.18s', '0.34s', '0.12s', '0.42s'];

export function ListeningRoom() {
  const [side, setSide] = useState<'A' | 'B'>('A');
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(34);

  const current = VINYL_SIDES[side];
  const activeTrack = current.tracks[trackIndex] ?? current.tracks[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.6));
    }, 300);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleSide = (next: 'A' | 'B') => {
    setSide(next);
    setTrackIndex(0);
    setProgress(12);
    setIsPlaying(true);
  };

  const handleSelectTrack = (idx: number) => {
    setTrackIndex(idx);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <section id="listening" className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      {/* 03 — Listening Room (Refined Editorial Vinyl Deck) */}
      <MotionReveal className="nocturne-card flex flex-col justify-between lg:col-span-5">
        {/* Atmospheric Bar Backdrop Band */}
        <div className="relative p-6 pb-5 sm:p-7 sm:pb-6">
          <img
            src={MEDIA.bar}
            alt="Warm candlelit walnut wall inside the Sunken Bar"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,15,13,0.58) 0%, rgba(16,15,13,0.88) 76%, var(--card-dark) 100%)',
            }}
          />

          <div className="relative z-10 space-y-6">
            {/* Top Header Row */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Disc3
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--card-dark-accent)' }}
                  strokeWidth={1.75}
                />
                <span
                  className="font-mono-ui text-xs uppercase tracking-[0.14em]"
                  style={{ color: 'var(--card-dark-accent)' }}
                >
                  03 — Listening Room
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause turntable preview' : 'Play turntable preview'}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium backdrop-blur-md transition-colors hover:bg-white/10"
                style={{
                  borderColor: 'rgba(242,238,230,0.22)',
                  backgroundColor: 'rgba(16,15,13,0.45)',
                  color: 'var(--card-dark-ink)',
                }}
              >
                {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>

            {/* Layered Turntable Deck + Active Metadata */}
            <div className="flex items-center gap-5 sm:gap-6">
              {/* Realistic Vinyl Platter (Upright Label + Rotating Groove Sheen + Pivoting Tonearm) */}
              <div className="relative h-28 w-28 shrink-0 sm:h-32 sm:w-32">
                {/* Platter Shadow Base */}
                <div
                  className="h-full w-full rounded-full p-[3px] shadow-2xl"
                  style={{
                    background:
                      'linear-gradient(145deg, rgba(255,255,255,0.16), rgba(255,255,255,0.02))',
                  }}
                >
                  {/* Spinning micro-groove sheen layer */}
                  <div
                    className={`vinyl-spin relative h-full w-full rounded-full ${isPlaying ? '' : 'vinyl-paused'}`}
                    style={{
                      background:
                        'repeating-radial-gradient(circle at center, #12110f 0px, #12110f 2px, #1d1b18 2.6px, #141311 4px)',
                    }}
                  >
                    {/* Light sheen arc that actually shows smooth rotation */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-full opacity-55"
                      style={{
                        background:
                          'conic-gradient(from 20deg, transparent 0deg, rgba(255,244,224,0.16) 28deg, transparent 58deg, transparent 190deg, rgba(255,244,224,0.14) 222deg, transparent 255deg)',
                      }}
                    />
                  </div>
                </div>

                {/* Fixed Upright Center Brass Label (never turns upside down) */}
                <div
                  className="pointer-events-none absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border shadow-inner"
                  style={{
                    backgroundColor: '#C9A66E',
                    borderColor: 'rgba(18,17,15,0.28)',
                    color: '#12110F',
                  }}
                >
                  <span className="font-mono-ui text-[9px] font-semibold tracking-[0.14em] leading-none">
                    {brandConfig.name}
                  </span>
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#12110F]" />
                </div>

                {/* Minimal Pivoting Tonearm */}
                <motion.div
                  animate={{ rotate: isPlaying ? 26 : 6 }}
                  transition={{ duration: 0.6, ease: LUXE_EASE }}
                  style={{ transformOrigin: 'top right' }}
                  className="pointer-events-none absolute top-1 -right-1 h-16 w-1"
                >
                  <div
                    className="h-2.5 w-2.5 -translate-x-[3px] rounded-full border"
                    style={{
                      backgroundColor: '#2A2722',
                      borderColor: 'rgba(201,166,110,0.65)',
                    }}
                  />
                  <div
                    className="mx-auto h-12 w-[2px] rounded-full"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(235,226,208,0.85) 0%, rgba(201,166,110,0.9) 100%)',
                    }}
                  />
                  <div
                    className="mx-auto h-2 w-2 rounded-[2px]"
                    style={{ backgroundColor: '#C9A66E' }}
                  />
                </motion.div>
              </div>

              {/* Deck Typography */}
              <div className="min-w-0 space-y-1.5">
                <p
                  className="font-mono-ui text-xs uppercase tracking-[0.12em]"
                  style={{ color: 'var(--card-dark-accent)' }}
                >
                  {current.label} · {current.bpm}
                </p>
                <h3 className="font-display text-2xl font-normal leading-[1.12] sm:text-[28px]">
                  {current.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--card-dark-muted)' }}>
                  {current.curator}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Fictional Tracklist Programme */}
        <div className="flex flex-1 flex-col justify-between px-6 pb-6 sm:px-7 sm:pb-7">
          <div
            className="divide-y border-t border-b"
            style={{
              borderColor: 'var(--card-dark-line)',
            }}
          >
            {current.tracks.map((track, idx) => {
              const isSelected = idx === trackIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(idx)}
                  className="flex w-full items-center justify-between gap-3 py-3 text-left transition-colors hover:bg-white/[0.03]"
                  style={{ borderColor: 'var(--card-dark-line)' }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="font-mono-ui w-4 shrink-0 text-xs"
                      style={{
                        color: isSelected ? 'var(--card-dark-accent)' : 'var(--card-dark-muted)',
                      }}
                    >
                      {isSelected ? '●' : `0${idx + 1}`}
                    </span>
                    <div className="min-w-0">
                      <p
                        className="truncate text-sm font-medium leading-tight"
                        style={{
                          color: isSelected ? 'var(--card-dark-ink)' : 'var(--card-dark-muted)',
                        }}
                      >
                        {track.title}
                      </p>
                      <p
                        className="mt-0.5 truncate text-xs"
                        style={{ color: 'rgba(172,164,151,0.75)' }}
                      >
                        {track.artist}
                      </p>
                    </div>
                  </div>
                  <span
                    className="font-mono-ui shrink-0 text-xs"
                    style={{
                      color: isSelected ? 'var(--card-dark-accent)' : 'rgba(172,164,151,0.7)',
                    }}
                  >
                    {track.duration}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Progress Hairline + Side Toggle */}
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-4 shrink-0 items-end gap-1 ${isPlaying ? '' : 'eq-paused'}`}
                aria-hidden="true"
              >
                {EQ_DELAYS.map((delay, idx) => (
                  <span
                    key={delay}
                    className="eq-bar w-[3px] rounded-full"
                    style={{
                      height: idx % 2 === 0 ? '10px' : '16px',
                      backgroundColor: '#C9A66E',
                      animationDelay: delay,
                    }}
                  />
                ))}
              </div>
              <div
                className="h-[2px] flex-1 overflow-hidden rounded-full"
                style={{ backgroundColor: 'rgba(242,238,230,0.14)' }}
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: '#C9A66E',
                  }}
                />
              </div>
              <span
                className="font-mono-ui shrink-0 text-xs"
                style={{ color: 'var(--card-dark-muted)' }}
              >
                {activeTrack.duration}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-xs" style={{ color: 'var(--card-dark-muted)' }}>
                Nightly pressing · 21:00 – 02:00
              </span>

              <div
                role="group"
                aria-label="Vinyl side selector"
                className="relative inline-flex rounded-full border p-0.5"
                style={{
                  borderColor: 'var(--card-dark-line)',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                }}
              >
                {(['A', 'B'] as const).map((option) => {
                  const active = side === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleSide(option)}
                      aria-pressed={active}
                      className="relative z-10 h-7 rounded-full px-3 text-xs font-medium transition-colors"
                      style={{
                        color: active ? '#12110F' : 'var(--card-dark-muted)',
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="vinylSidePill"
                          transition={microTransition}
                          className="absolute inset-0 -z-10 rounded-full"
                          style={{ backgroundColor: '#C9A66E' }}
                        />
                      )}
                      Side {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>

      {/* Balanced Editorial Pair — Aligned Baselines & Subtle Dark-Mode Photo Vignette */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
        <MotionReveal delay={0.08} className="surface-card flex flex-col">
          <div className="group relative h-60 overflow-hidden sm:h-64">
            <img
              src={MEDIA.kitchen}
              alt="Oak and dark basalt chef counter"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,15,13,0) 56%, rgba(16,15,13,0.44) 100%)',
              }}
            />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
            <div className="space-y-2.5">
              <p
                className="font-mono-ui text-xs uppercase tracking-[0.12em]"
                style={{ color: 'var(--brass)' }}
              >
                Fire Kitchen
              </p>
              <h3 className="font-display text-2xl font-normal leading-snug sm:text-[26px]">
                Fourteen seats by the hearth
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Seasonal harbour ferments, heirloom grains, and slow tamarind wood embers served in
                seven quiet courses.
              </p>
            </div>
            <div
              className="flex flex-col gap-3 border-t pt-4"
              style={{ borderColor: 'var(--line)' }}
            >
              <p className="font-mono-ui text-xs" style={{ color: 'var(--ink-soft)' }}>
                19:30 &amp; 20:30 seatings · {formatCurrency(6800)} / guest
              </p>
              <a
                href="#compose"
                className="self-start text-xs font-semibold uppercase tracking-[0.10em] underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                Reserve Tasting →
              </a>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.14} className="surface-card flex flex-col">
          <div className="group relative h-60 overflow-hidden sm:h-64">
            <img
              src={MEDIA.suite}
              alt="Minimalist lime-plaster sanctuary suite"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,15,13,0.12) 0%, rgba(16,15,13,0) 42%, rgba(16,15,13,0.42) 100%)',
              }}
            />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
            <div className="space-y-2.5">
              <p
                className="font-mono-ui text-xs uppercase tracking-[0.12em]"
                style={{ color: 'var(--brass)' }}
              >
                Sanctuaries
              </p>
              <h3 className="font-display text-2xl font-normal leading-snug sm:text-[26px]">
                Eighteen suites for stillness
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Unbleached flax linen, walled basalt plunge courts, and sound-softened plaster built
                for unhurried mornings.
              </p>
            </div>
            <div
              className="flex flex-col gap-3 border-t pt-4"
              style={{ borderColor: 'var(--line)' }}
            >
              <p className="font-mono-ui text-xs" style={{ color: 'var(--ink-soft)' }}>
                From {formatCurrency(27000)} / night · Noon checkout
              </p>
              <a
                href="#compose"
                className="self-start text-xs font-semibold uppercase tracking-[0.10em] underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                Select Suite →
              </a>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

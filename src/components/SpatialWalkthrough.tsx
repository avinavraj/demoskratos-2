import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SPATIAL_SPOTS } from '../data/seed';
import { LUXE_EASE } from '../lib/motion';
import { MotionReveal } from './MotionReveal';

interface SpatialWalkthroughProps {
  onHoldSpace: () => void;
}

export function SpatialWalkthrough({ onHoldSpace }: SpatialWalkthroughProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSpot = SPATIAL_SPOTS[activeIndex];

  const shift = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + SPATIAL_SPOTS.length) % SPATIAL_SPOTS.length);
  };

  return (
    <section id="walkthrough" className="space-y-8">
      <MotionReveal>
        <div
          className="flex flex-col justify-between gap-4 border-b pb-6 md:flex-row md:items-end"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="space-y-2">
            <p
              className="font-mono-ui text-xs uppercase tracking-[0.14em]"
              style={{ color: 'var(--brass)' }}
            >
              01 — Walkthrough
            </p>
            <h2 className="font-display text-4xl font-normal leading-[1.06] sm:text-5xl">
              Explore the house by room
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--ink-muted)' }}
          >
            Select any numbered pin on the frame to inspect material, acoustics, and the hour each
            space comes alive.
          </p>
        </div>
      </MotionReveal>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Interactive Spatial Frame */}
        <MotionReveal className="surface-card relative min-h-[340px] sm:min-h-[480px] lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeSpot.id}
              src={activeSpot.image}
              alt={activeSpot.imageAlt}
              initial={{ opacity: 0.25, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.48, ease: LUXE_EASE }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.34) 100%)',
            }}
          />

          {/* Spatial Pins */}
          {SPATIAL_SPOTS.map((spot, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect ${spot.name}`}
                aria-pressed={isActive}
                className="spot-pin absolute flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold shadow-xl transition-transform duration-200 hover:scale-110"
                style={{
                  left: spot.position.left,
                  top: spot.position.top,
                  backgroundColor: isActive ? '#C9A66E' : 'rgba(250,248,244,0.94)',
                  color: isActive ? '#12110F' : '#161513',
                  transform: isActive ? 'scale(1.14)' : 'scale(1)',
                }}
              >
                {spot.code}
              </button>
            );
          })}

          <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2">
            <span
              className="rounded-full px-3.5 py-1.5 text-xs font-medium backdrop-blur-md"
              style={{ backgroundColor: 'rgba(16,15,13,0.60)', color: '#FAF8F4' }}
            >
              Tap pins 01 – 04
            </span>
            <span
              className="font-mono-ui hidden rounded-full px-3.5 py-1.5 text-xs backdrop-blur-md sm:inline"
              style={{ backgroundColor: 'rgba(16,15,13,0.52)', color: '#FAF8F4' }}
            >
              {activeSpot.level}
            </span>
          </div>
        </MotionReveal>

        {/* Minimal Spec Card */}
        <MotionReveal delay={0.1} className="surface-card flex flex-col justify-between gap-8 p-7 sm:p-8 lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpot.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: LUXE_EASE }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono-ui text-xs uppercase tracking-[0.12em]"
                  style={{ color: 'var(--brass)' }}
                >
                  {activeSpot.label}
                </span>
                <span
                  className="rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--surface-alt)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {activeSpot.tag}
                </span>
              </div>
              <h3 className="font-display text-3xl font-normal leading-[1.12]">
                {activeSpot.name}
              </h3>
              <p
                className="text-sm leading-relaxed sm:text-[15px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {activeSpot.description}
              </p>

              <div
                className="mt-6 space-y-3 border-t pt-5 text-sm"
                style={{ borderColor: 'var(--line)' }}
              >
                <div className="flex justify-between gap-4">
                  <span style={{ color: 'var(--ink-soft)' }}>Material</span>
                  <span className="text-right font-medium">{activeSpot.material}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span style={{ color: 'var(--ink-soft)' }}>Sound</span>
                  <span className="text-right font-medium">{activeSpot.soundProfile}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span style={{ color: 'var(--ink-soft)' }}>Best Hour</span>
                  <span className="font-mono-ui text-right font-medium">
                    {activeSpot.bestHour}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            className="flex items-center justify-between border-t pt-4"
            style={{ borderColor: 'var(--line)' }}
          >
            <button
              type="button"
              onClick={() => shift(-1)}
              className="text-xs font-medium uppercase tracking-[0.10em] transition-opacity hover:opacity-65"
              style={{ color: 'var(--ink-muted)' }}
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={onHoldSpace}
              className="h-9 rounded-full px-4 text-xs font-semibold tracking-[0.06em] transition-opacity hover:opacity-85"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              Hold Space
            </button>
            <button
              type="button"
              onClick={() => shift(1)}
              className="text-xs font-medium uppercase tracking-[0.10em] transition-opacity hover:opacity-65"
              style={{ color: 'var(--ink-muted)' }}
            >
              Next →
            </button>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

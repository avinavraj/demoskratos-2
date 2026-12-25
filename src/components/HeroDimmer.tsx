import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { brandConfig } from '../config/brand.config';
import { MEDIA } from '../data/seed';
import { formatDimmerTime } from '../lib/format';
import { LUXE_EASE } from '../lib/motion';

interface HeroDimmerProps {
  dimmerValue: number;
  onDimmerChange: (nextValue: number) => void;
}

export function HeroDimmer({ dimmerValue, onDimmerChange }: HeroDimmerProps) {
  const isNight = dimmerValue >= 50;
  const nightOpacity = Math.max(0, Math.min(1, (dimmerValue - 25) / 50));

  return (
    <section id="top" className="relative flex min-h-[92vh] flex-col justify-between pt-[68px]">
      {/* Full-bleed crossfading architectural photography */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={MEDIA.courtyard}
          alt="Sunlit limestone courtyard and reflecting pool at VĀYA"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.4, ease: LUXE_EASE }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <img
          src={MEDIA.bar}
          alt="Candlelit sunken restobar and vinyl lounge at VĀYA"
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          style={{ opacity: nightOpacity }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,13,11,0.32) 0%, rgba(14,13,11,0.12) 44%, rgba(14,13,11,0.82) 100%)',
          }}
        />
      </div>

      {/* Top quiet eyebrow strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 px-5 pt-8 sm:px-8 lg:px-10">
        <span
          className="text-xs font-medium uppercase tracking-[0.14em]"
          style={{ color: 'rgba(250,248,244,0.88)' }}
        >
          {brandConfig.eyebrow}
        </span>
        <span
          className="font-mono-ui hidden text-xs sm:inline"
          style={{ color: 'rgba(250,248,244,0.82)' }}
        >
          {brandConfig.hoursLabel}
        </span>
      </div>

      {/* Main hero display statement */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col justify-between gap-8 px-5 py-14 sm:px-8 lg:flex-row lg:items-end lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: LUXE_EASE }}
          className="max-w-3xl space-y-5"
        >
          <h1
            className="font-display text-5xl font-normal leading-[0.98] sm:text-6xl lg:text-[82px]"
            style={{ color: '#FAF8F4' }}
          >
            {isNight ? (
              <>
                Low candlelight.
                <br />
                Open till two.
              </>
            ) : (
              <>
                A quiet house
                <br />
                that turns nocturnal.
              </>
            )}
          </h1>
          <p
            className="max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'rgba(250,248,244,0.86)' }}
          >
            Limestone calm by morning. Fourteen-seat hearth at dinner. Analog vinyl and late pours
            after dark.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: LUXE_EASE }}
          className="flex shrink-0 flex-wrap items-center gap-3"
        >
          <a
            href="#compose"
            className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.10em] transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: '#FAF8F4', color: '#161513' }}
          >
            <span>Compose Your Night</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </a>
          <a
            href="#walkthrough"
            className="inline-flex h-11 items-center rounded-full border px-5 text-xs font-medium uppercase tracking-[0.10em] backdrop-blur-md transition-colors hover:bg-white/15"
            style={{ borderColor: 'rgba(250,248,244,0.44)', color: '#FAF8F4' }}
          >
            Explore Spaces
          </a>
        </motion.div>
      </div>

      {/* Hardware-inspired ambient light dimmer */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-8 sm:px-8 lg:px-10">
        <div
          className="flex flex-col gap-4 rounded-2xl border px-5 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:px-7"
          style={{
            backgroundColor: 'rgba(16, 15, 13, 0.60)',
            borderColor: 'rgba(250, 248, 244, 0.22)',
            color: '#FAF8F4',
          }}
        >
          <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-start">
            <span className="text-xs font-medium uppercase tracking-[0.12em] opacity-75">
              House Light
            </span>
            <span className="font-mono-ui text-sm font-medium">
              {formatDimmerTime(dimmerValue)}
            </span>
          </div>

          <div className="flex flex-1 items-center gap-3">
            <span className="hidden text-xs opacity-70 sm:inline">Day</span>
            <input
              type="range"
              min={0}
              max={100}
              value={dimmerValue}
              onChange={(event) => onDimmerChange(Number(event.target.value))}
              aria-label="Fade house light between Day and Night"
              className="dimmer-input"
            />
            <span className="hidden text-xs opacity-70 sm:inline">Night</span>
          </div>

          <span
            className="self-start rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.10em] sm:self-auto"
            style={{ backgroundColor: 'rgba(250,248,244,0.16)' }}
          >
            {isNight ? 'Night · Sunken Bar' : 'Day · Courtyard'}
          </span>
        </div>
      </div>
    </section>
  );
}

import { brandConfig } from '../config/brand.config';
import { MotionReveal } from './MotionReveal';

interface ClosingSectionProps {
  onOpenReserve: () => void;
}

export function ClosingSection({ onOpenReserve }: ClosingSectionProps) {
  return (
    <MotionReveal>
      <section
        id="house"
        className="surface-card flex flex-col justify-between gap-8 p-8 sm:p-14 lg:flex-row lg:items-end"
      >
        <div className="max-w-2xl space-y-3">
          <p
            className="font-mono-ui text-xs uppercase tracking-[0.14em]"
            style={{ color: 'var(--brass)' }}
          >
            Visit {brandConfig.name}
          </p>
          <h2 className="font-display text-4xl font-normal leading-[1.06] sm:text-5xl">
            Stay for the weekend. Or just come for a late pour.
          </h2>
          <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-muted)' }}>
            Valet &amp; discreet side entry daily from 18:00. Private buyouts available for up to
            60 seated guests.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenReserve}
            className="h-11 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.10em] transition-opacity hover:opacity-85"
            style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
          >
            Hold My Evening Pass
          </button>
          <button
            type="button"
            onClick={onOpenReserve}
            className="h-11 rounded-full border px-5 text-xs font-medium uppercase tracking-[0.10em] transition-opacity hover:opacity-75"
            style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
          >
            Private Inquiry
          </button>
        </div>
      </section>
    </MotionReveal>
  );
}

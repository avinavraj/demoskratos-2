import { useMemo } from 'react';
import { Minus, Plus } from 'lucide-react';
import { brandConfig } from '../config/brand.config';
import { CAPSULE_OPTIONS, EVENING_DATES } from '../data/seed';
import { formatCurrency } from '../lib/format';
import type { CapsuleCategory, EveningSelection } from '../types/hospitality';
import { MotionReveal } from './MotionReveal';

interface EveningComposerProps {
  selection: EveningSelection;
  onSelect: (category: CapsuleCategory, id: string) => void;
  onChangeGuests: (delta: number) => void;
  onSelectDate: (dateLabel: string) => void;
  onHoldPass: () => void;
  estimatedTotal: number;
}

const SECTION_META: Array<{ category: CapsuleCategory; heading: string; note: string }> = [
  { category: 'stay', heading: '01 · Sanctuary', note: '18 suites · per night' },
  { category: 'dine', heading: '02 · Fire Kitchen', note: '14 counter seats · per guest' },
  { category: 'pour', heading: '03 · First Pour', note: 'Sunken Bar · per guest' },
];

export function EveningComposer({
  selection,
  onSelect,
  onChangeGuests,
  onSelectDate,
  onHoldPass,
  estimatedTotal,
}: EveningComposerProps) {
  const stayChoice =
    CAPSULE_OPTIONS.stay.find((item) => item.id === selection.stay) ?? CAPSULE_OPTIONS.stay[0];
  const dineChoice =
    CAPSULE_OPTIONS.dine.find((item) => item.id === selection.dine) ?? CAPSULE_OPTIONS.dine[0];
  const pourChoice =
    CAPSULE_OPTIONS.pour.find((item) => item.id === selection.pour) ?? CAPSULE_OPTIONS.pour[0];

  const passCode = useMemo(
    () => `VH-${selection.guests}${stayChoice.id.slice(0, 1).toUpperCase()}${dineChoice.id.slice(0, 1).toUpperCase()}`,
    [selection.guests, stayChoice.id, dineChoice.id],
  );

  return (
    <section id="compose" className="space-y-8">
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
              02 — Compose
            </p>
            <h2 className="font-display text-4xl font-normal leading-[1.06] sm:text-5xl">
              Build an evening, not a booking
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--ink-muted)' }}
          >
            Choose your sanctuary, tasting counter, and opening pour. Your private Evening Pass
            updates live as you plan.
          </p>
        </div>
      </MotionReveal>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* 3 Capsule Selector Rows */}
        <div className="space-y-5 lg:col-span-8">
          {SECTION_META.map(({ category, heading, note }, rowIdx) => (
            <MotionReveal key={category} delay={rowIdx * 0.06} className="surface-card space-y-4 p-6">
              <div className="flex items-center justify-between text-xs">
                <span
                  className="font-mono-ui uppercase tracking-[0.12em]"
                  style={{ color: 'var(--ink-soft)' }}
                >
                  {heading}
                </span>
                <span style={{ color: 'var(--ink-muted)' }}>{note}</span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {CAPSULE_OPTIONS[category].map((option) => {
                  const active = selection[category] === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onSelect(category, option.id)}
                      aria-pressed={active}
                      className="rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--line)',
                        backgroundColor: active ? 'var(--surface-alt)' : 'transparent',
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-display text-xl leading-tight">{option.label}</span>
                        <span
                          className="mt-1 h-4 w-4 shrink-0 rounded-full border transition-colors"
                          style={{
                            borderColor: active ? 'var(--accent)' : 'var(--line-strong)',
                            backgroundColor: active ? 'var(--accent)' : 'transparent',
                          }}
                        />
                      </div>
                      <p className="mt-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {option.meta}
                      </p>
                      <p className="font-mono-ui mt-2.5 text-xs font-medium">
                        {option.price === 0 ? 'Skip stay' : formatCurrency(option.price)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </MotionReveal>
          ))}
        </div>

        {/* Live Perforated Evening Pass Ticket */}
        <MotionReveal delay={0.14} className="nocturne-card flex flex-col justify-between gap-6 p-7 sm:p-8 lg:col-span-4">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl tracking-[0.12em]">{brandConfig.name}</span>
              <span
                className="font-mono-ui text-xs uppercase tracking-[0.10em]"
                style={{ color: 'var(--card-dark-accent)' }}
              >
                {passCode}
              </span>
            </div>

            <div className="space-y-1">
              <p
                className="text-xs uppercase tracking-[0.12em]"
                style={{ color: 'var(--card-dark-muted)' }}
              >
                Private Itinerary
              </p>
              <p className="font-display text-3xl font-normal leading-tight">
                {selection.dateLabel}
              </p>
            </div>

            {/* Compact Date Pills + Guests Stepper */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {EVENING_DATES.map((date) => {
                  const active = selection.dateLabel === date;
                  return (
                    <button
                      key={date}
                      type="button"
                      onClick={() => onSelectDate(date)}
                      className="rounded-full border px-3 py-1 text-xs font-medium transition-colors"
                      style={{
                        borderColor: active ? '#C9A66E' : 'var(--card-dark-line)',
                        backgroundColor: active ? 'rgba(201,166,110,0.16)' : 'transparent',
                        color: active ? '#C9A66E' : 'var(--card-dark-muted)',
                      }}
                    >
                      {date.split(',')[0]}
                    </button>
                  );
                })}
              </div>

              <div
                className="flex items-center justify-between rounded-xl border px-3.5 py-2 text-sm"
                style={{
                  borderColor: 'var(--card-dark-line)',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                }}
              >
                <span className="text-xs" style={{ color: 'var(--card-dark-muted)' }}>
                  Guests
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    onClick={() => onChangeGuests(-1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full border transition-colors hover:bg-white/10"
                    style={{ borderColor: 'var(--card-dark-line)' }}
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="font-mono-ui w-4 text-center text-sm font-medium">
                    {selection.guests}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase guests"
                    onClick={() => onChangeGuests(1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full border transition-colors hover:bg-white/10"
                    style={{ borderColor: 'var(--card-dark-line)' }}
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              {[stayChoice, dineChoice, pourChoice].map((item, idx) => (
                <div
                  key={item.category}
                  className={
                    idx < 2 ? 'flex justify-between gap-4 border-b pb-3' : 'flex justify-between gap-4'
                  }
                  style={idx < 2 ? { borderColor: 'var(--card-dark-line)' } : undefined}
                >
                  <span style={{ color: 'var(--card-dark-muted)' }}>{item.timeLabel}</span>
                  <span className="text-right font-medium">
                    {item.label}
                    {item.perGuest && selection.guests > 1 ? ` × ${selection.guests}` : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="ticket-cut space-y-4 pt-5">
            <div className="flex items-baseline justify-between">
              <span
                className="text-xs uppercase tracking-[0.10em]"
                style={{ color: 'var(--card-dark-muted)' }}
              >
                Estimated Total
              </span>
              <span
                className="font-display font-mono-ui text-3xl"
                style={{ color: 'var(--card-dark-accent)' }}
              >
                {formatCurrency(estimatedTotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={onHoldPass}
              className="h-11 w-full rounded-full text-xs font-semibold uppercase tracking-[0.10em] transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#F2EEE6', color: '#141311' }}
            >
              Hold This Evening →
            </button>
            <p className="text-center text-xs" style={{ color: 'var(--card-dark-muted)' }}>
              No card required · Priority booth included
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

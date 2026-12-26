import { brandConfig } from '../config/brand.config';

interface FooterProps {
  onOpenReserve: () => void;
}

export function Footer({ onOpenReserve }: FooterProps) {
  return (
    <footer className="space-y-12 border-t pt-12 pb-6" style={{ borderColor: 'var(--line)' }}>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand Column */}
        <div className="space-y-3 lg:col-span-3">
          <span
            className="font-display block text-2xl font-medium tracking-[0.12em]"
            style={{ color: 'var(--ink)' }}
          >
            {brandConfig.name}
          </span>
          <p
            className="max-w-xs text-sm leading-relaxed"
            style={{ color: 'var(--ink-muted)' }}
          >
            {brandConfig.tagline}
          </p>
        </div>

        {/* Visit Column */}
        <div className="space-y-3 lg:col-span-3">
          <p
            className="font-mono-ui text-xs uppercase tracking-[0.12em]"
            style={{ color: 'var(--ink-soft)' }}
          >
            Visit
          </p>
          <div className="space-y-1.5 text-sm" style={{ color: 'var(--ink-muted)' }}>
            <p>{brandConfig.address.line1}</p>
            <p>{brandConfig.address.line2}</p>
            <p style={{ color: 'var(--ink-soft)' }}>{brandConfig.address.note}</p>
          </div>
        </div>

        {/* Hours Column */}
        <div className="space-y-3 lg:col-span-3">
          <p
            className="font-mono-ui text-xs uppercase tracking-[0.12em]"
            style={{ color: 'var(--ink-soft)' }}
          >
            Hours
          </p>
          <div className="space-y-1.5 text-sm">
            {brandConfig.hours.map((entry) => (
              <div key={entry.label} className="flex justify-between gap-4">
                <span style={{ color: 'var(--ink-muted)' }}>{entry.label}</span>
                <span className="font-mono-ui text-xs" style={{ color: 'var(--ink)' }}>
                  {entry.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Concierge Column */}
        <div className="space-y-3 lg:col-span-3">
          <p
            className="font-mono-ui text-xs uppercase tracking-[0.12em]"
            style={{ color: 'var(--ink-soft)' }}
          >
            Concierge
          </p>
          <div className="space-y-1.5 text-sm" style={{ color: 'var(--ink-muted)' }}>
            <p className="break-words">
              {brandConfig.contact.email}
            </p>
            <p className="font-mono-ui text-xs">{brandConfig.contact.phone}</p>
            <button
              type="button"
              onClick={onOpenReserve}
              className="pt-1 text-xs font-semibold uppercase tracking-[0.10em] underline underline-offset-4 transition-opacity hover:opacity-70"
              style={{ color: 'var(--ink)' }}
            >
              Private Events →
            </button>
          </div>
        </div>
      </div>

      {/* Clean bottom hairline */}
      <div
        className="flex flex-col justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center"
        style={{ borderColor: 'var(--line)', color: 'var(--ink-soft)' }}
      >
        <p>
          Concept by{' '}
          <a
            href="https://reachorion.net"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-[var(--ink)]"
          >
            Reach Orion
          </a>
        </p>
        <div className="flex flex-wrap gap-6">
          <a href="#walkthrough" className="transition-colors hover:text-[var(--ink)]">
            Spaces
          </a>
          <a href="#compose" className="transition-colors hover:text-[var(--ink)]">
            Reservations
          </a>
          <a href="#listening" className="transition-colors hover:text-[var(--ink)]">
            Listening Room
          </a>
          <button
            type="button"
            onClick={onOpenReserve}
            className="transition-colors hover:text-[var(--ink)]"
          >
            Inquiries
          </button>
        </div>
      </div>
    </footer>
  );
}

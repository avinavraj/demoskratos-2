import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { brandConfig } from '../config/brand.config';
import type { ThemeMode } from '../types/hospitality';
import { microTransition } from '../lib/motion';

interface NavbarProps {
  theme: ThemeMode;
  onSelectTheme: (mode: ThemeMode) => void;
  onOpenReserve: () => void;
}

export function Navbar({ theme, onSelectTheme, onOpenReserve }: NavbarProps) {
  return (
    <header
      className="fixed inset-x-0 top-0 z-40 h-[68px] border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'var(--nav-bg)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Left: Brand wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 text-[26px] font-medium leading-none tracking-[0.12em]"
        >
          {brandConfig.name}
        </a>

        {/* Center: Clean 4-link editorial nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-[13px] font-medium md:flex"
          style={{ color: 'var(--ink-muted)' }}
        >
          {brandConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link transition-colors hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Strictly 2-state Day/Night toggle + Primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            role="group"
            aria-label="Theme switcher"
            className="relative inline-flex items-center rounded-full border p-1"
            style={{
              borderColor: 'var(--line)',
              backgroundColor: 'var(--surface)',
            }}
          >
            {(['day', 'night'] as const).map((mode) => {
              const active = theme === mode;
              const Icon = mode === 'day' ? Sun : Moon;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onSelectTheme(mode)}
                  aria-pressed={active}
                  className="relative z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    color: active
                      ? mode === 'day'
                        ? '#FAF8F4'
                        : '#12110F'
                      : 'var(--ink-muted)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="activeThemePill"
                      transition={microTransition}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{
                        backgroundColor: mode === 'day' ? '#161513' : '#C9A66E',
                      }}
                    />
                  )}
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{mode === 'day' ? 'Day' : 'Night'}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenReserve}
            className="h-9 rounded-full px-4 text-xs font-semibold tracking-[0.04em] transition-opacity hover:opacity-85 sm:px-5"
            style={{
              backgroundColor: 'var(--ink)',
              color: 'var(--bg)',
            }}
          >
            Reserve
          </button>
        </div>
      </div>
    </header>
  );
}

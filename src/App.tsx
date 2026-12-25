import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ClosingSection } from './components/ClosingSection';
import { EveningComposer } from './components/EveningComposer';
import { EveningPassDrawer } from './components/EveningPassDrawer';
import { Footer } from './components/Footer';
import { HeroDimmer } from './components/HeroDimmer';
import { ListeningRoom } from './components/ListeningRoom';
import { Navbar } from './components/Navbar';
import { SpatialWalkthrough } from './components/SpatialWalkthrough';
import { CAPSULE_OPTIONS, EVENING_DATES, HOUSE_METRICS } from './data/seed';
import type { CapsuleCategory, EveningSelection, ThemeMode } from './types/hospitality';

export default function App() {
  const [dimmerValue, setDimmerValue] = useState(18);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selection, setSelection] = useState<EveningSelection>({
    stay: 'courtyard',
    dine: 'ember',
    pour: 'vetiver',
    guests: 2,
    dateLabel: EVENING_DATES[0],
  });

  const theme: ThemeMode = dimmerValue >= 50 ? 'night' : 'day';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleSelectTheme = (mode: ThemeMode) => {
    setDimmerValue(mode === 'night' ? 86 : 18);
  };

  const handleSelectCapsule = (category: CapsuleCategory, id: string) => {
    setSelection((prev) => ({ ...prev, [category]: id }));
  };

  const handleChangeGuests = (delta: number) => {
    setSelection((prev) => ({
      ...prev,
      guests: Math.max(1, Math.min(6, prev.guests + delta)),
    }));
  };

  const handleSelectDate = (dateLabel: string) => {
    setSelection((prev) => ({ ...prev, dateLabel }));
  };

  const estimatedTotal = useMemo(() => {
    const stay = CAPSULE_OPTIONS.stay.find((item) => item.id === selection.stay)?.price ?? 0;
    const dine = CAPSULE_OPTIONS.dine.find((item) => item.id === selection.dine)?.price ?? 0;
    const pour = CAPSULE_OPTIONS.pour.find((item) => item.id === selection.pour)?.price ?? 0;
    return stay + (dine + pour) * selection.guests;
  }, [selection]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
        <Navbar
          theme={theme}
          onSelectTheme={handleSelectTheme}
          onOpenReserve={() => setDrawerOpen(true)}
        />

        <HeroDimmer dimmerValue={dimmerValue} onDimmerChange={setDimmerValue} />

        {/* Quiet architectural index ribbon */}
        <div className="border-b" style={{ borderColor: 'var(--line)' }}>
          <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-6 px-5 py-8 sm:px-8 md:grid-cols-4 lg:px-10">
            {HOUSE_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-display font-mono-ui text-3xl leading-none">{metric.value}</p>
                <p
                  className="text-xs uppercase tracking-[0.12em]"
                  style={{ color: 'var(--ink-soft)' }}
                >
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <main className="mx-auto max-w-[1360px] space-y-24 px-5 py-20 sm:px-8 lg:space-y-32 lg:px-10 lg:py-28">
          <SpatialWalkthrough onHoldSpace={() => setDrawerOpen(true)} />
          <EveningComposer
            selection={selection}
            onSelect={handleSelectCapsule}
            onChangeGuests={handleChangeGuests}
            onSelectDate={handleSelectDate}
            onHoldPass={() => setDrawerOpen(true)}
            estimatedTotal={estimatedTotal}
          />
          <ListeningRoom />
          <ClosingSection onOpenReserve={() => setDrawerOpen(true)} />
          <Footer onOpenReserve={() => setDrawerOpen(true)} />
        </main>

        <EveningPassDrawer
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          selection={selection}
          estimatedTotal={estimatedTotal}
        />
      </div>
    </MotionConfig>
  );
}

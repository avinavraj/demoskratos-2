import { type FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { CAPSULE_OPTIONS } from '../data/seed';
import { formatCurrency } from '../lib/format';
import { drawerTransition } from '../lib/motion';
import { submitEveningHold } from '../services/reservationService';
import type { EveningSelection, ReservationResponse } from '../types/hospitality';

interface EveningPassDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selection: EveningSelection;
  estimatedTotal: number;
}

export function EveningPassDrawer({
  isOpen,
  onClose,
  selection,
  estimatedTotal,
}: EveningPassDrawerProps) {
  const [guestName, setGuestName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReservationResponse | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setError(null);
      setResult(null);
    }
  }, [isOpen]);

  const stay =
    CAPSULE_OPTIONS.stay.find((item) => item.id === selection.stay) ?? CAPSULE_OPTIONS.stay[0];
  const dine =
    CAPSULE_OPTIONS.dine.find((item) => item.id === selection.dine) ?? CAPSULE_OPTIONS.dine[0];
  const pour =
    CAPSULE_OPTIONS.pour.find((item) => item.id === selection.pour) ?? CAPSULE_OPTIONS.pour[0];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const response = await submitEveningHold({
        guestName: guestName.trim(),
        contact: contact.trim(),
        notes: notes.trim() || undefined,
        selection,
        estimatedTotal,
        requestedAt: new Date().toISOString(),
      });
      setResult(response);
      setGuestName('');
      setContact('');
      setNotes('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send request right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Hold your evening pass"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={drawerTransition}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l p-7 shadow-2xl sm:p-8"
            style={{
              backgroundColor: '#141311',
              color: '#F2EEE6',
              borderColor: 'rgba(242,238,230,0.12)',
            }}
          >
            <div className="space-y-6">
              <div
                className="flex items-start justify-between gap-4 border-b pb-5"
                style={{ borderColor: 'rgba(242,238,230,0.12)' }}
              >
                <div>
                  <p
                    className="font-mono-ui text-xs uppercase tracking-[0.14em]"
                    style={{ color: '#C9A66E' }}
                  >
                    Digital Evening Pass
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-normal">Hold your night</h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:bg-white/10"
                  style={{ borderColor: 'rgba(242,238,230,0.22)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Itinerary Summary */}
              <div
                className="space-y-2.5 rounded-xl border p-4 text-sm"
                style={{
                  backgroundColor: '#1D1B18',
                  borderColor: 'rgba(242,238,230,0.10)',
                }}
              >
                <div className="flex justify-between gap-3">
                  <span style={{ color: '#ACA497' }}>Date &amp; Guests</span>
                  <strong>
                    {selection.dateLabel} · {selection.guests}{' '}
                    {selection.guests === 1 ? 'guest' : 'guests'}
                  </strong>
                </div>
                <div className="flex justify-between gap-3">
                  <span style={{ color: '#ACA497' }}>Stay</span>
                  <strong>{stay.label}</strong>
                </div>
                <div className="flex justify-between gap-3">
                  <span style={{ color: '#ACA497' }}>Table</span>
                  <strong>{dine.label}</strong>
                </div>
                <div className="flex justify-between gap-3">
                  <span style={{ color: '#ACA497' }}>First Pour</span>
                  <strong>{pour.label}</strong>
                </div>
                <div
                  className="flex justify-between gap-3 border-t pt-3"
                  style={{ borderColor: 'rgba(242,238,230,0.12)' }}
                >
                  <span style={{ color: '#ACA497' }}>Estimate</span>
                  <strong className="font-mono-ui" style={{ color: '#C9A66E' }}>
                    {formatCurrency(estimatedTotal)}
                  </strong>
                </div>
              </div>

              {result ? (
                <div
                  className="space-y-3 rounded-xl border p-5"
                  style={{
                    backgroundColor: 'rgba(201,166,110,0.12)',
                    borderColor: 'rgba(201,166,110,0.36)',
                  }}
                >
                  <p
                    className="font-mono-ui text-xs uppercase tracking-[0.14em]"
                    style={{ color: '#C9A66E' }}
                  >
                    Concept Hold · Ref #{result.referenceCode}
                  </p>
                  <p className="text-sm leading-relaxed">{result.message}</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="h-9 rounded-full px-4 text-xs font-semibold"
                    style={{ backgroundColor: '#F2EEE6', color: '#141311' }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="guestName"
                      className="mb-1.5 block text-xs uppercase tracking-[0.10em]"
                      style={{ color: '#ACA497' }}
                    >
                      Full Name
                    </label>
                    <input
                      id="guestName"
                      required
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full border-b bg-transparent py-2.5 text-sm focus:outline-none"
                      style={{
                        borderColor: 'rgba(242,238,230,0.30)',
                        color: '#F2EEE6',
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guestContact"
                      className="mb-1.5 block text-xs uppercase tracking-[0.10em]"
                      style={{ color: '#ACA497' }}
                    >
                      Email or WhatsApp
                    </label>
                    <input
                      id="guestContact"
                      required
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="guest@vayahouse.example / +00..."
                      className="w-full border-b bg-transparent py-2.5 text-sm focus:outline-none"
                      style={{
                        borderColor: 'rgba(242,238,230,0.30)',
                        color: '#F2EEE6',
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guestNotes"
                      className="mb-1.5 block text-xs uppercase tracking-[0.10em]"
                      style={{ color: '#ACA497' }}
                    >
                      Preferences (Optional)
                    </label>
                    <input
                      id="guestNotes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Dietary notes, arrival time, vinyl request..."
                      className="w-full border-b bg-transparent py-2.5 text-sm focus:outline-none"
                      style={{
                        borderColor: 'rgba(242,238,230,0.30)',
                        color: '#F2EEE6',
                      }}
                    />
                  </div>

                  {error && (
                    <p className="text-xs" style={{ color: '#E8A598' }}>
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-11 w-full rounded-full text-xs font-semibold uppercase tracking-[0.10em] transition-opacity hover:opacity-90 disabled:opacity-50"
                    style={{ backgroundColor: '#C9A66E', color: '#12110F' }}
                  >
                    {submitting ? 'Holding Pass...' : 'Request Hold'}
                  </button>
                </form>
              )}
            </div>

            <p
              className="border-t pt-5 text-xs"
              style={{ borderColor: 'rgba(242,238,230,0.12)', color: '#8A8276' }}
            >
              Valet &amp; discreet side entry available daily from 18:00.
            </p>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

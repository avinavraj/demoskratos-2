import { brandConfig } from '../config/brand.config';
import type { ReservationPayload, ReservationResponse } from '../types/hospitality';

/**
 * MERN-ready reservation service adapter.
 * When `VITE_API_BASE_URL` is configured, dispatches `POST /api/reservations` to Express + MongoDB.
 * When unset, resolves a local fictional hold confirmation for standalone frontend showcases.
 */
export async function submitEveningHold(
  payload: ReservationPayload,
): Promise<ReservationResponse> {
  if (brandConfig.apiBaseUrl) {
    const res = await fetch(`${brandConfig.apiBaseUrl}/api/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`Reservation request failed (${res.status})`);
    }
    return (await res.json()) as ReservationResponse;
  }

  await new Promise((resolve) => setTimeout(resolve, 480));
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return {
    referenceCode: `VH-${suffix}`,
    status: 'held',
    message:
      'This is a concept site — no reservation was sent and no card was charged.',
  };
}

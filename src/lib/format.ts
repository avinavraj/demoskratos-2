import { brandConfig } from '../config/brand.config';

export function formatCurrency(amount: number): string {
  return `${brandConfig.currencySymbol}${amount.toLocaleString(brandConfig.locale)}`;
}

/**
 * Maps a dimmer slider value (0..100) to a realistic hospitality clock string (07:00 → 02:00).
 */
export function formatDimmerTime(value: number): string {
  const totalMinutes = 7 * 60 + Math.round((value / 100) * 19 * 60);
  const hours24 = Math.floor(totalMinutes / 60) % 24;
  const minutes = Math.floor((totalMinutes % 60) / 15) * 15;
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  return `${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
}

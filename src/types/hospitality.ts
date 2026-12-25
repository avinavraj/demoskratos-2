export type ThemeMode = 'day' | 'night';

export type CapsuleCategory = 'stay' | 'dine' | 'pour';

export interface SpatialSpot {
  id: string;
  code: string;
  label: string;
  tag: string;
  level: string;
  name: string;
  description: string;
  material: string;
  soundProfile: string;
  bestHour: string;
  image: string;
  imageAlt: string;
  position: { left: string; top: string };
}

export interface HouseMetric {
  value: string;
  label: string;
}

export interface CapsuleOption {
  id: string;
  category: CapsuleCategory;
  label: string;
  meta: string;
  price: number;
  timeLabel: string;
  /** True when the price scales per guest (dining & pours); false for room stays */
  perGuest?: boolean;
}

export interface EveningSelection {
  stay: string;
  dine: string;
  pour: string;
  guests: number;
  dateLabel: string;
}

export interface VinylTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
}

export interface VinylSide {
  id: 'A' | 'B';
  label: string;
  bpm: string;
  title: string;
  curator: string;
  tracks: VinylTrack[];
}

export interface ReservationPayload {
  guestName: string;
  contact: string;
  notes?: string;
  selection: EveningSelection;
  estimatedTotal: number;
  requestedAt: string;
}

export interface ReservationResponse {
  referenceCode: string;
  status: 'held' | 'confirmed';
  message: string;
}

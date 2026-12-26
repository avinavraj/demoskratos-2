import courtyardImg from '../assets/courtyard.jpg';
import suiteImg from '../assets/suite.jpg';
import kitchenImg from '../assets/kitchen.jpg';
import barImg from '../assets/bar.jpg';
import type { CapsuleOption, HouseMetric, SpatialSpot, VinylSide } from '../types/hospitality';

export const MEDIA = {
  courtyard: courtyardImg,
  suite: suiteImg,
  kitchen: kitchenImg,
  bar: barImg,
} as const;

export const HOUSE_METRICS: HouseMetric[] = [
  { value: '18', label: 'Suites' },
  { value: '14', label: 'Counter Seats' },
  { value: '320+', label: 'Vinyl Pressings' },
  { value: '02:00', label: 'Last Pour' },
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

/**
 * Always returns the upcoming Friday through Sunday based on the visitor's local date.
 */
function getUpcomingWeekendDates(): readonly [string, string, string] {
  const now = new Date();
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysUntilFriday = (5 - base.getDay() + 7) % 7;

  const formatDay = (offset: number) => {
    const d = new Date(base);
    d.setDate(base.getDate() + daysUntilFriday + offset);
    return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
  };

  return [formatDay(0), formatDay(1), formatDay(2)];
}

export const EVENING_DATES = getUpcomingWeekendDates();

export const SPATIAL_SPOTS: SpatialSpot[] = [
  {
    id: 'colonnade',
    code: '01',
    label: 'Zone 01 / 04',
    tag: 'Sunlit',
    level: 'LEVEL 00 · COURT',
    name: 'Travertine Colonnade',
    description:
      'Hand-dressed limestone arches frame slow morning shadows across the ground level. Guests arrive directly into calm daylight and salt-carried courtyard air.',
    material: 'Honed Travertine',
    soundProfile: 'Still water · 32 dB',
    bestHour: '08:00 – 10:30',
    image: courtyardImg,
    imageAlt: 'Sunlit travertine courtyard and reflecting pool at Vāya House',
    position: { left: '24%', top: '56%' },
  },
  {
    id: 'sanctuary',
    code: '02',
    label: 'Zone 02 / 04',
    tag: 'Quiet',
    level: 'LEVEL 01 · SUITES',
    name: 'Lime-Plaster Sanctuary',
    description:
      'Eighteen sound-softened suites dressed in unbleached flax linen, smoked oak platforms, and walled basalt plunge courts built for complete stillness.',
    material: 'Mineral Lime Plaster',
    soundProfile: 'Hushed · 24 dB',
    bestHour: '14:00 – 17:00',
    image: suiteImg,
    imageAlt: 'Minimalist lime-plaster and unbleached flax linen suite',
    position: { left: '50%', top: '66%' },
  },
  {
    id: 'hearth',
    code: '03',
    label: 'Zone 03 / 04',
    tag: '14 seats',
    level: 'LEVEL 00 · HEARTH',
    name: 'The Fire Counter',
    description:
      'Fourteen chairs carved around a single oak-and-basalt hearth. Seven seasonal courses shaped by harbour produce, slow ferments, and tamarind embers.',
    material: 'Oak & Aged Basalt',
    soundProfile: 'Wood fire · 54 dB',
    bestHour: '19:30 – 22:30',
    image: kitchenImg,
    imageAlt: 'Oak and basalt hearth counter with handmade stoneware plate',
    position: { left: '68%', top: '42%' },
  },
  {
    id: 'sunken-bar',
    code: '04',
    label: 'Zone 04 / 04',
    tag: 'Vinyl live',
    level: 'LEVEL -01 · VAULT',
    name: 'The Sunken Bar',
    description:
      'Four steps below courtyard level sits a hushed walnut listening room serving clarified botanical highballs and full-side analog vinyl sessions.',
    material: 'Smoked Walnut',
    soundProfile: 'Analog vinyl · 68 dB',
    bestHour: '21:30 – 02:00',
    image: barImg,
    imageAlt: 'Nocturnal curved smoked walnut sunken restobar with vinyl turntable',
    position: { left: '82%', top: '60%' },
  },
];

export const CAPSULE_OPTIONS: Record<'stay' | 'dine' | 'pour', CapsuleOption[]> = {
  stay: [
    {
      id: 'courtyard',
      category: 'stay',
      label: 'Courtyard Plunge',
      meta: '68 sqm · Plunge pool',
      price: 27000,
      timeLabel: '15:00 · Stay',
      perGuest: false,
    },
    {
      id: 'horizon',
      category: 'stay',
      label: 'Horizon Terrace',
      meta: '92 sqm · Arch view',
      price: 38500,
      timeLabel: '15:00 · Stay',
      perGuest: false,
    },
    {
      id: 'skip',
      category: 'stay',
      label: 'Evening Only',
      meta: 'No overnight stay',
      price: 0,
      timeLabel: '15:00 · Stay',
      perGuest: false,
    },
  ],
  dine: [
    {
      id: 'ember',
      category: 'dine',
      label: '7-Course Ember',
      meta: '20:30 counter · per guest',
      price: 6800,
      timeLabel: '20:30 · Table',
      perGuest: true,
    },
    {
      id: 'botanical',
      category: 'dine',
      label: 'Botanical Harvest',
      meta: '19:30 plant-led · per guest',
      price: 6200,
      timeLabel: '19:30 · Table',
      perGuest: true,
    },
    {
      id: 'graze',
      category: 'dine',
      label: 'Bar Small Plates',
      meta: 'Flexible lounge · per guest',
      price: 2400,
      timeLabel: '21:00 · Table',
      perGuest: true,
    },
  ],
  pour: [
    {
      id: 'vetiver',
      category: 'pour',
      label: 'Smoked Vetiver',
      meta: 'Yuzu highball · per guest',
      price: 1150,
      timeLabel: '23:15 · Pour',
      perGuest: true,
    },
    {
      id: 'fig',
      category: 'pour',
      label: 'Black Fig Bitter',
      meta: 'Cacao nib aperitif · per guest',
      price: 1350,
      timeLabel: '23:15 · Pour',
      perGuest: true,
    },
    {
      id: 'kokum',
      category: 'pour',
      label: 'Zero-Proof Kokum',
      meta: 'Salted citrus · per guest',
      price: 750,
      timeLabel: '23:15 · Pour',
      perGuest: true,
    },
  ],
};

/* Strictly fictional track & ensemble names created for this showcase */
export const VINYL_SIDES: Record<'A' | 'B', VinylSide> = {
  A: {
    id: 'A',
    label: 'Side A',
    bpm: '92 BPM',
    title: 'Ambient & Deep Soul',
    curator: 'Session curated by the Sunken Bar',
    tracks: [
      { id: 'a1', title: 'Still Water on Limestone', artist: 'Low Tide Ensemble', duration: '04:18' },
      { id: 'a2', title: 'Cedar Loop No. 04', artist: 'Veran Trio', duration: '05:42' },
      { id: 'a3', title: 'Late Breeze, Courtyard', artist: 'N. Kaldor', duration: '06:10' },
    ],
  },
  B: {
    id: 'B',
    label: 'Side B',
    bpm: '108 BPM',
    title: 'Midnight Dub & Brass',
    curator: 'After-hours pressing · Dual decks',
    tracks: [
      { id: 'b1', title: 'Amber Room Study', artist: 'Harbour Four', duration: '04:55' },
      { id: 'b2', title: 'Lantern Over Pier Seven', artist: 'M. Torren', duration: '05:18' },
      { id: 'b3', title: 'Last Call in Basalt', artist: 'Veran Trio', duration: '06:34' },
    ],
  },
};

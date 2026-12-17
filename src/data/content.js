export const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'Nine rooms cut into the red cliff · Varkala',
    headline: 'A quiet house above the Arabian Sea.',
    image: '/images/hero-cliff.webp',
    video: null,
    origin: '72% 44%',
    showScrollHint: true,
  },
  {
    id: 'slide-2',
    eyebrow: 'The Laterite Room',
    headline: 'Wake up to the sound of the surf.',
    image: '/images/room-linen.webp',
    video: null,
    origin: '62% 40%',
  },
  {
    id: 'slide-3',
    eyebrow: 'Your veranda, at six',
    headline: 'The sun drops into the sea for you alone.',
    image: '/images/room-sunset.webp',
    video: null,
    origin: '86% 28%',
  },
  {
    id: 'slide-4',
    eyebrow: 'The cliff pool, at blue hour',
    headline: 'Carved into the red rock.',
    image: '/images/pool-bluehour.webp',
    video: null,
    origin: '35% 72%',
  },
  {
    id: 'slide-5',
    eyebrow: 'And at night',
    headline: 'The retreat keeps its lanterns lit for you.',
    image: '/images/retreat-night.webp',
    video: null,
    origin: '60% 55%',
  },
];

export const ROOMS = [
  {
    id: 'laterite-room',
    number: '01',
    title: 'The Laterite Room',
    price: 'from ₹14,500',
    nightlyRate: 14500,
    specs: '32 m² · teak king bed · arched veranda on the Arabian Sea',
    description:
      'Lime-washed walls, handwoven linen, and a breezy arched doorway opening directly onto the morning sea mist.',
    image: '/images/room-linen.webp',
    cardClass: 'room-card--1',
    imgClass: 'room-img--1',
  },
  {
    id: 'granite-bath',
    number: '02',
    title: 'The Granite Bath',
    price: 'from ₹18,000',
    nightlyRate: 18000,
    specs: '38 m² · carved black stone tub facing the horizon',
    description:
      'An open-air Kerala bathhouse suite with a hand-carved granite soaking tub and louvered teak shutters.',
    image: '/images/room-stone-bath.webp',
    cardClass: 'room-card--2',
    imgClass: 'room-img--2',
  },
  {
    id: 'cliffside-suite',
    number: '03',
    title: 'The Cliffside Suite',
    price: 'from ₹24,500',
    nightlyRate: 24500,
    specs: '54 m² · private terrace · daybed under the coconut palms',
    description:
      'Our widest sunset terrace perched on the cliff edge, with a low teak daybed beneath wild bougainvillea.',
    image: '/images/room-sunset.webp',
    cardClass: 'room-card--3',
    imgClass: 'room-img--3',
  },
  {
    id: 'palm-veranda',
    number: '04',
    title: 'The Palm Veranda',
    price: 'from ₹15,500',
    nightlyRate: 15500,
    specs: '34 m² · cane daybed · dappled palm-canopy veranda',
    description:
      'Set along the historic red laterite colonnade with terracotta roof tiles and filtered afternoon light.',
    image: '/images/house-varkala.webp',
    cardClass: 'room-card--1',
    imgClass: 'room-img--1',
  },
  {
    id: 'monsoon-loft',
    number: '05',
    title: 'The Monsoon Loft',
    price: 'from ₹16,500',
    nightlyRate: 16500,
    specs: '36 m² · woven cane screens · sea-breeze corner suite',
    description:
      'Sheer ivory curtains, warm stone floors, and cross-ventilation designed for long, unhurried afternoons.',
    image: '/images/gallery-2.webp',
    cardClass: 'room-card--2',
    imgClass: 'room-img--2',
  },
  {
    id: 'cove-studio',
    number: '06',
    title: 'The Cove Studio',
    price: 'from ₹17,500',
    nightlyRate: 17500,
    specs: '40 m² · direct cliff-step access · outdoor rain shower',
    description:
      'Tucked beside the weathered laterite steps that wind down to Papanasham’s quiet morning surf.',
    image: '/images/gallery-3.webp',
    cardClass: 'room-card--3',
    imgClass: 'room-img--3',
  },
  {
    id: 'blue-hour-room',
    number: '07',
    title: 'The Blue Hour Room',
    price: 'from ₹21,000',
    nightlyRate: 21000,
    specs: '44 m² · pool-edge terrace · twilight horizon view',
    description:
      'Steps from the rock-carved infinity pool, with warm lantern light and uninterrupted Arabian Sea views.',
    image: '/images/pool-bluehour.webp',
    cardClass: 'room-card--1',
    imgClass: 'room-img--1',
  },
  {
    id: 'banyan-pavilion',
    number: '08',
    title: 'The Banyan Pavilion',
    price: 'from ₹22,500',
    nightlyRate: 22500,
    specs: '48 m² · private garden courtyard · morning chai alcove',
    description:
      'Shaded by coastal foliage with a quiet veranda table for slow breakfasts of figs, mango, and spiced chai.',
    image: '/images/gallery-1.webp',
    cardClass: 'room-card--2',
    imgClass: 'room-img--2',
  },
  {
    id: 'horizon-sanctuary',
    number: '09',
    title: 'The Horizon Sanctuary',
    price: 'from ₹28,500',
    nightlyRate: 28500,
    specs: '62 m² · wraparound cliff deck · private lantern lounge',
    description:
      'The uppermost cliffside residence with panoramic coastal views from dawn mist to starlit tide.',
    image: '/images/retreat-night.webp',
    cardClass: 'room-card--3',
    imgClass: 'room-img--3',
  },
];

export const BOOKING_ADDONS = [
  {
    id: 'airport-transfer',
    label: 'Trivandrum Airport private car transfer',
    price: 2800,
  },
  {
    id: 'ayurveda-ritual',
    label: 'Ayurvedic steam & abhyanga ritual for two',
    price: 4200,
  },
  {
    id: 'cove-vallam',
    label: 'Morning cove vallam boat & banana-leaf lunch',
    price: 3500,
  },
];

export const GALLERY_IMAGES = [
  {
    id: 'gallery-1',
    src: '/images/gallery-1.webp',
    alt: 'Morning spiced chai and tropical fruit on the Varkala veranda',
    colClass: 'gallery-col-1',
    imgClass: 'gallery-img-1',
  },
  {
    id: 'gallery-2',
    src: '/images/gallery-2.webp',
    alt: 'Warm afternoon light through woven cane screens at Sama Varkala Retreat',
    colClass: 'gallery-col-2',
    imgClass: 'gallery-img-2',
  },
  {
    id: 'gallery-3',
    src: '/images/gallery-3.webp',
    alt: 'Red laterite steps descending to the Arabian Sea in Varkala',
    colClass: 'gallery-col-3',
    imgClass: 'gallery-img-3',
  },
];

export const MEDIA = {
  housePortrait: '/images/house-varkala.webp',
  poolBanner: '/images/pool-bluehour.webp',
  eveningTable: '/images/evening-table.webp',
  coveBoat: '/images/cove-boat.webp',
  steamRoom: '/images/steam-room.webp',
  ctaPoster: '/images/retreat-night.webp',
};

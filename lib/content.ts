export const couple = {
  groom: { first: 'Antonio', last: 'Patalinghug III' },
  bride: { first: 'Axzel Rosel', last: 'Gallares' },
  short: 'Antonio & Axzel',
};

export const event = {
  dateLabel: 'Saturday, January 9, 2027',
  day: '9',
  month: 'January',
  year: '2027',
  city: 'Cataingan',
  province: 'Masbate',
  rsvpBy: 'December 27, 2026',
  startIso: '2027-01-09T01:00:00Z', // 9:00 AM PHT
  endIso: '2027-01-09T08:00:00Z', // 4:00 PM PHT
  startUtc: '20270109T010000Z',
  endUtc: '20270109T080000Z',
};

export type Stop = {
  time: string;
  meridiem: 'AM' | 'PM';
  label: string;
  venue?: string;
  address?: string;
  mapsQuery?: string;
  note?: string;
};

export const schedule: Stop[] = [
  {
    time: '8:30',
    meridiem: 'AM',
    label: 'Guests arrive',
    venue: 'San Pedro Calungsod Parish Church',
    note: 'Please be seated by 8:50. The bride walks in at nine.',
  },
  {
    time: '9:00',
    meridiem: 'AM',
    label: 'Ceremony',
    venue: 'San Pedro Calungsod Parish Church',
    address: 'Sto. Niño, Cataingan, Masbate',
    mapsQuery: 'San Pedro Calungsod Parish Church Sto. Niño Cataingan Masbate',
  },
  {
    time: '10:15',
    meridiem: 'AM',
    label: 'Photos in the churchyard',
    note: 'Family first, then the entourage, then everyone.',
  },
  {
    time: '11:30',
    meridiem: 'AM',
    label: 'Reception & lunch',
    venue: 'Bahia Vista Resort',
    address: 'Curvada, Cataingan, Masbate',
    mapsQuery: 'Bahia Vista Resort Curvada Cataingan Masbate',
  },
  { time: '1:30', meridiem: 'PM', label: 'Toasts, first dance & games' },
  { time: '2:30', meridiem: 'PM', label: 'Dancing until four' },
];

export const venues = schedule.filter((s) => s.mapsQuery);

export const storyBeats = [
  {
    year: '2019',
    photo: '/gallery/shoot/dsc09245.jpg',
    title: 'A borrowed umbrella',
    text: 'A sudden downpour in Cebu, one umbrella between two strangers, and a walk that went three blocks past where either of them was going.',
  },
  {
    year: '2020',
    photo: '/gallery/shoot/dsc08473.jpg',
    title: 'The long way home',
    text: 'Long calls became a habit, then a comfort. When the world went quiet they learned each other in the details: how she takes her coffee, how he hums when he cooks.',
  },
  {
    year: '2023',
    photo: '/gallery/shoot/dsc09012.jpg',
    title: 'A garden in the city',
    text: 'Their first apartment had a balcony the size of a doormat. They filled it with pots anyway. Everything grew.',
  },
  {
    year: '2026',
    photo: '/gallery/shoot/dsc08711.jpg',
    title: 'The question',
    text: 'On an ordinary Sunday, under the same borrowed umbrella he had never returned, he asked. She said yes before he finished.',
  },
  {
    year: '2027',
    photo: '/gallery/shoot/dsc08605.jpg',
    title: 'The garden, for real this time',
    text: 'On the ninth of January they will say it in front of the people who carried them here. This is the beginning of the best chapter yet.',
  },
];

export const palette = [
  { name: 'Beige', hex: '#d8c6aa' },
  { name: 'Cream', hex: '#f1e7d4', border: '#dccfc6' },
  { name: 'Blush', hex: '#e6c3ba' },
];

export const looks = [
  { src: '/attire/beige-suit-edited.webp', alt: 'Beige suit with a white shirt, beige tie and brown belt', label: 'Beige suit, beige tie' },
  { src: '/attire/slip-dress-blush-edited.webp', alt: 'Blush satin slip dress with a cowl neckline and lace hem', label: 'Slip dress, blush' },
  { src: '/attire/flowing-in-beige-edited.webp', alt: 'One-shoulder beige chiffon gown with a flowing skirt', label: 'Flowing, in beige' },
  { src: '/attire/cream-and-beige-edited.webp', alt: 'Beige three-piece suit with a white shirt and brown tie', label: 'Cream & beige' },
];

export const officiants = {
  celebrant: ['Rev. Fr. Cristino Y. Lobitaña III'],
  concelebrants: ['Rev. Fr. Raymond Rhys A. Garrucho', 'Rev. Fr. Arnel C. Bruza', 'Rev. Fr. John Emerson L. Tepait'],
};

export const parents = {
  bride: ['Mr. Raul Ponpon Gallares', 'Mrs. Gemma Hermosa Gallares'],
  groom: ['Mr. Antonio Monterde Patalinghug Jr.', 'Mrs. Marilyn Dolores Patalinghug'],
};

export const roles: { title: string; names: string[]; lead?: boolean }[] = [
  { title: 'Maid of Honor', names: ['Jelenie H. Gallares'], lead: true },
  { title: 'Best Man', names: ['Solomon John B. Ybañez'], lead: true },
  { title: 'Bridesmaids', names: ['Daniela Mariz Peñaranda', 'Precious San Orcales', 'Donavie Baterna', 'Jan Ryxza C. Gallares'] },
  { title: 'Groomsmen', names: ['Ramil F. Quijano', 'Christopher James F. Abilong', 'Elmer H. Jose', 'Joshua G. Estrella'] },
  { title: 'Flower Girls', names: ['Janiela H. Gallares', 'Luna Scarlet Jose', 'Nathalie Faith V. Madale'] },
  { title: 'Bible Bearer', names: ['Arjon D. Gallares'] },
  { title: 'Ring Bearer', names: ['Aiden Jay G. Alowa'] },
  { title: 'Coin Bearer', names: ['Elijah I. Gutierrez'] },
];

export const principalSponsors: [string, string][] = [
  ['Hon. Wilton T. Kho', 'Hon. Kristine Salve Hao-Kho'],
  ['Kris Gerard A. Martinez', 'Maricar B. Butalid'],
  ['Hon. Alvin C. Adoptante', 'Ma. Cristina R. Adoptante'],
  ['Hon. Conrad Merdegia', 'Hermilina P. Dimitiman'],
  ['Emiliano Bulanon', 'Aiken Gonzales'],
  ['Bernabe Patalinghug', 'Gleena Patalinghug'],
  ['Engr. Ruel Gallares', 'Rizza Gallares'],
  ['Vicente Gonzales', 'Cherry B. Pedrera'],
  ['Ferdinand Bogavil', 'Jennie Verdida'],
  ['Engelbert Hermosa', 'Jingly C. Gentiles'],
  ['Eddie L. Ramones', 'Salve L. Mendez'],
  ['Bong Tumambing', 'Richelle V. Dolores'],
  ['Hon. Pablito Lomotos', 'Crispina Michelle R. Tulod'],
  ['Christopher Cuñado', 'Analiza Ybañez'],
  ['Hon. Jeffrey Justin T. Talisic', 'Maria Francel C. Valencia'],
  ['PMaj. Mark Jason H. Garcia', 'Rosenie J. Loberiano'],
  ['Hon. Wilson Ang', 'Atty. Nerissa Herrera-Pagusara'],
  ['Marlon Aplacador', 'Ma. Lourdes D. Alerta'],
];

export const secondarySponsors: { role: string; names: string[] }[] = [
  { role: 'Candle', names: ['Mr. and Mrs. Jay Gepiga'] },
  { role: 'Veil', names: ['Mr. and Mrs. Norman Breech Z. Legaspi'] },
  { role: 'Cord', names: ['Mr. and Mrs. Alvin Devanadera'] },
];

export const massOfferers: { role: string; names: string[] }[] = [
  { role: 'Chalice', names: ['Mr. and Mrs. Richard Hermosa'] },
  { role: 'Candle', names: ['Mr. and Mrs. Jay B. Regalario'] },
  { role: 'Bread and Wine', names: ['Mr. Jay Alowa and Ms. Jeanalyn Gallares', 'Mr. Mark Jayson C. Marfil and Ms. Princess RV Rañola', 'Mrs. Judy G. Hermosa and Mrs. Josephine H. Jose'] },
  {
    role: 'Fruits',
    names: [
      'Mr. and Mrs. Jomar Gallares',
      'Mr. and Mrs. John Rey Mallorca',
      'Mr. Remar Gallares and Ms. Jovelyn Daboda',
      'Mr. Mark Anthony Patalinghug and Mr. John Anthony Patalinghug',
    ],
  },
];

export const photos = [
  { src: '/gallery/photoshoot-1.jpg', alt: 'Two close-up frames of Antonio and Axzel nose to nose, laughing, with their names between them', wide: true },
  { src: '/gallery/photoshoot-3.jpg', alt: 'Four smiling portraits of Antonio and Axzel on the grass, including heart-hand poses' },
  { src: '/gallery/photoshoot-4.jpg', alt: 'Antonio kissing Axzel’s forehead beneath a flowering bougainvillea tree' },
  { src: '/gallery/photoshoot-2.jpg', alt: 'Three frames of Antonio and Axzel sitting on the lawn, Axzel hugging Antonio from behind', wide: true },
];

export const heroPhoto = {
  src: '/gallery/hero-couple.jpg',
  alt: 'Antonio and Axzel smiling on a garden bench beneath a flowering bougainvillea tree',
  caption: 'Antonio & Axzel · 2026',
};

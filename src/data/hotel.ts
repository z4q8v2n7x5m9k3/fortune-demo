/** Everything the hotel can change lives in this one file. */

export const HOTEL = {
  brand: 'Fortune',
  name: 'Riviera Jammu',
  descriptor: 'The Heritage Hotel',
  /** The two words set in giant type on the editorial screen. */
  display: ['Riviera', 'Jammu'] as const,
  welcome: ['A heritage stay,', 'in the heart of Jammu.'] as const,
  address: '9 Gulab Singh Marg, Jammu 180001',
  phone: '+919018081000',
  phoneLabel: '+91 90180 81000',
  whatsapp: '919018193995',
  mapsQuery: 'Fortune Riviera Jammu, 9 Gulab Singh Marg, Jammu',
  checkIn: '2:00 pm',
  checkOut: '12:00 noon',
  /** Sample values for the demo: replace with the hotel's real Wi-Fi details. */
  wifi: { network: 'Riviera Guest', password: 'welcome-riviera' },
} as const

export const whatsapp = (message: string, room?: string | null): string => {
  const text = room ? `${message} (Room ${room})` : message
  return `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(text)}`
}

export const maps = (query: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export type SectionId = 'dining' | 'services' | 'information' | 'explore' | 'contact'

export interface Entry {
  label: string
  /** Quiet text on the right of the row. */
  note?: string
  /** Prefilled WhatsApp message to the front desk. */
  ask?: string
  /** A plain link (map, phone). Takes priority over `ask`. */
  href?: string
  /** Opens the request sheet for this service instead of going straight to WhatsApp. */
  request?: RequestId
  /** Pre-selects one choice in that sheet (a restaurant, for example). */
  pick?: string
  /** Text copied to the clipboard on tap. */
  copy?: string
}

export interface Section {
  id: SectionId
  title: string
  /** One short word on the card's button. */
  verb: string
  /** Photo for the card and its panel: replace the file in public/img to change it. */
  image: string
  /** Soft tint behind the card. */
  tint: string
  line: string
  entries: Entry[]
}

export const SECTIONS: Section[] = [
  {
    id: 'dining',
    image: 'img/dining.jpg',
    verb: 'Reserve',
    tint: '#fbf1e6',
    title: 'Dining',
    line: 'Four tables under one roof, or dinner brought to your room.',
    entries: [
      { label: 'Deli', note: 'Reserve', request: 'table', pick: 'Deli' },
      { label: 'Orchid', note: 'Reserve', request: 'table', pick: 'Orchid' },
      { label: 'Sapphire', note: 'Reserve', request: 'table', pick: 'Sapphire' },
      { label: 'VUE', note: 'Reserve', request: 'table', pick: 'VUE' },
      { label: 'In-room dining', note: 'Order', request: 'dining' },
    ],
  },
  {
    id: 'services',
    image: 'img/services.jpg',
    verb: 'Request',
    tint: '#edf3fa',
    title: 'Guest Services',
    line: 'One tap, and the front desk has your request.',
    entries: [
      { label: 'Housekeeping', note: 'Request', request: 'housekeeping' },
      { label: 'Laundry', note: 'Request', request: 'laundry' },
      { label: 'Wake-up call', note: 'Book', request: 'wake' },
      { label: 'Doctor on call', note: 'Request', request: 'doctor' },
    ],
  },
  {
    id: 'information',
    image: 'img/story.jpg',
    verb: 'View',
    tint: '#f4effa',
    title: 'Wi-Fi & Information',
    line: 'The few things every guest asks on the first evening.',
    entries: [
      { label: 'Wi-Fi network', note: HOTEL.wifi.network },
      { label: 'Wi-Fi password', note: 'Tap to copy', copy: HOTEL.wifi.password },
      { label: 'Check-in', note: HOTEL.checkIn },
      { label: 'Check-out', note: HOTEL.checkOut },
    ],
  },
  {
    id: 'explore',
    image: 'img/explore.jpg',
    verb: 'Discover',
    tint: '#f6efe4',
    title: 'Explore Jammu',
    line: 'The city of temples, a short drive from the door.',
    entries: [
      { label: 'Bahu Fort', note: 'Map', href: maps('Bahu Fort Jammu') },
      { label: 'Raghunath Temple', note: 'Map', href: maps('Raghunath Temple Jammu') },
      { label: 'Mubarak Mandi Palace', note: 'Map', href: maps('Mubarak Mandi Palace Jammu') },
      { label: 'Amar Mahal Palace', note: 'Map', href: maps('Amar Mahal Palace Jammu') },
    ],
  },
  {
    id: 'contact',
    image: 'img/contact.jpg',
    verb: 'Reach us',
    tint: '#eaf0f7',
    title: 'Contact',
    line: 'The front desk is awake whenever you are.',
    entries: [
      { label: 'Call reception', note: HOTEL.phoneLabel, href: `tel:${HOTEL.phone}` },
      { label: 'WhatsApp the front desk', note: 'Message', request: 'chat' },
      { label: 'Directions', note: 'Map', href: maps(HOTEL.mapsQuery) },
    ],
  },
]

/** The cards guests swipe through. Wi-Fi has its own key card on the page. */
export const STAY: Section[] = SECTIONS.filter((section) => section.id !== 'information')

export type RequestId = 'housekeeping' | 'dining' | 'table' | 'laundry' | 'wake' | 'cab' | 'doctor' | 'chat'

export interface RequestForm {
  id: RequestId
  title: string
  line: string
  /** File name in public/img/icons, without .png. */
  icon: string
  /** The choices offered as chips. `many` lets the guest pick more than one. */
  choices?: { label: string; many?: boolean; items: string[] }
  /** Quick answers to "when?". */
  when?: string[]
  /** Shows a clock instead of the quick answers. */
  clock?: boolean
  /** Shows a guest counter. */
  guests?: boolean
}

/**
 * What each button opens before anything is sent. The guest picks, sees the exact
 * message, and only then goes to WhatsApp. The choices are a starting list for the
 * hotel to edit.
 */
export const REQUESTS: Record<RequestId, RequestForm> = {
  housekeeping: { id: 'housekeeping', title: 'Housekeeping', line: 'Tell us what the room needs.', icon: 'sparkle', choices: { label: 'What do you need?', many: true, items: ['Clean my room', 'Fresh towels', 'Extra pillow', 'Toiletries', 'Drinking water'] }, when: ['Now', 'In 30 minutes', 'In 1 hour'] },
  dining: { id: 'dining', title: 'In-room dining', line: 'We will call your room to take the order.', icon: 'tray', choices: { label: 'What would you like?', items: ['Breakfast', 'Lunch', 'Dinner', 'Tea or coffee', 'Send me the menu'] }, when: ['Now', 'In 30 minutes', 'In 1 hour'] },
  table: { id: 'table', title: 'Book a table', line: 'Four places to dine, one message to book.', icon: 'dine', choices: { label: 'Where?', items: ['Deli', 'Orchid', 'Sapphire', 'VUE'] }, when: ['Lunch today', 'Dinner tonight', 'Tomorrow'], guests: true },
  laundry: { id: 'laundry', title: 'Laundry', line: 'We collect from your room.', icon: 'shirt', choices: { label: 'Which service?', many: true, items: ['Wash and fold', 'Dry cleaning', 'Ironing only'] }, when: ['Collect now', 'In 1 hour', 'Tomorrow morning'] },
  wake: { id: 'wake', title: 'Wake-up call', line: 'Pick a time and sleep easy.', icon: 'alarm', clock: true },
  cab: { id: 'cab', title: 'Cab and travel', line: 'The front desk arranges it for you.', icon: 'cab', choices: { label: 'Where to?', items: ['Airport', 'Railway station', 'City sightseeing', 'Katra'] }, when: ['Now', 'In 1 hour', 'Tomorrow morning'] },
  doctor: { id: 'doctor', title: 'Doctor on call', line: 'For an emergency, please call reception right away.', icon: 'doctor', when: ['As soon as possible', 'Later today'] },
  chat: { id: 'chat', title: 'Message the front desk', line: 'Ask us anything.', icon: 'bell' },
}

/** The order of the service buttons on the page and behind the bell. */
export const SERVICE_ORDER: RequestId[] = ['housekeeping', 'dining', 'table', 'laundry', 'wake', 'cab', 'doctor', 'chat']

/** Short lines under the service buttons on the page. */
export const SERVICE_HINT: Record<RequestId, string> = {
  housekeeping: 'Towels and cleaning',
  dining: 'Brought to your door',
  table: 'Four restaurants',
  laundry: 'Collected from you',
  wake: 'Pick your time',
  cab: 'Airport, station, city',
  doctor: 'A visit to your room',
  chat: 'Anything else at all',
}

export interface Promise {
  icon: 'clock' | 'bed' | 'dine' | 'tray' | 'wifi' | 'shirt' | 'doctor' | 'alarm' | 'sparkle'
  lines: [string, string]
}

/** The medallions that travel round the wheel. */
export const PROMISES: Promise[] = [
  { icon: 'tray', lines: ['In-room', 'dining'] },
  { icon: 'wifi', lines: ['Guest', 'Wi-Fi'] },
  { icon: 'sparkle', lines: ['Daily', 'housekeeping'] },
  { icon: 'shirt', lines: ['Laundry', 'service'] },
  { icon: 'alarm', lines: ['Wake-up', 'calls'] },
  { icon: 'doctor', lines: ['Doctor', 'on call'] },
]

export interface Dish { name: string; note: string; price: number; veg: boolean }
export interface Course { id: string; title: string; hours: string; dishes: Dish[] }

/**
 * SAMPLE in-room dining menu for the demo. Dishes, prices and hours are placeholders:
 * replace all of it with the hotel's real menu.
 */
export const ROOM_MENU: Course[] = [
  { id: 'breakfast', title: 'Breakfast', hours: '7 am to 11 am', dishes: [
    { name: 'Aloo paratha', note: 'With curd, pickle and white butter', price: 220, veg: true },
    { name: 'Poori bhaji', note: 'Four pooris, spiced potato curry', price: 200, veg: true },
    { name: 'Masala omelette', note: 'Three eggs, toast and butter', price: 210, veg: false },
    { name: 'Fresh fruit platter', note: 'Seasonal cut fruit', price: 240, veg: true },
  ] },
  { id: 'lunch', title: 'Lunch', hours: '12 noon to 3 pm', dishes: [
    { name: 'Rajma chawal', note: 'Jammu red beans, steamed rice', price: 320, veg: true },
    { name: 'Paneer butter masala', note: 'With two butter naan', price: 380, veg: true },
    { name: 'Chicken curry', note: 'Home-style, with rice or roti', price: 440, veg: false },
    { name: 'Dal tadka thali', note: 'Dal, sabzi, rice, roti, salad', price: 360, veg: true },
  ] },
  { id: 'dinner', title: 'Dinner', hours: '7 pm to 11 pm', dishes: [
    { name: 'Mutton rogan josh', note: 'Slow-cooked, with steamed rice', price: 560, veg: false },
    { name: 'Dum aloo', note: 'Baby potatoes in a yoghurt gravy', price: 340, veg: true },
    { name: 'Tandoori chicken', note: 'Half, with mint chutney', price: 480, veg: false },
    { name: 'Vegetable biryani', note: 'With raita', price: 360, veg: true },
  ] },
  { id: 'drinks', title: 'Drinks', hours: 'All day', dishes: [
    { name: 'Kahwa', note: 'Saffron and almond green tea', price: 140, veg: true },
    { name: 'Masala chai', note: 'A pot for two', price: 120, veg: true },
    { name: 'Filter coffee', note: 'Hot, with milk', price: 130, veg: true },
    { name: 'Sweet lassi', note: 'Chilled', price: 150, veg: true },
  ] },
]

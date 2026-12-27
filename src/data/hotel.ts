/** Everything the hotel can change lives in this one file. */

/**
 * The RepixelX "guest experience demo" screen (and the scan-a-code page on computers).
 * Off while testing. Set to true before sharing the demo with the client.
 */
export const SHOW_DEMO_SCREEN: boolean = false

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
  member: 'Member of ITC Hotels',
  company: 'A unit of J&K Heritage Resort Pvt Ltd',
  /**
   * SAMPLE rule: the password is the room number followed by `ending`. Replace `ending` with the
   * hotel's real one and set `sample` to false; the word "sample" then disappears from the card.
   */
  wifi: { ending: '@fortune', sample: true as boolean },
} as const

export const whatsapp = (message: string, room?: string | null): string => {
  const text = room ? `${message} (Room ${room})` : message
  return `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(text)}`
}

export const maps = (query: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

/** Landmarks in the Explore Jammu list; each opens the map. */
export const PLACES = {
  image: 'img/explore.jpg',
  line: 'The city of temples, near your door.',
  list: [
    ['Bahu Fort', 'The old fort above the Tawi river'],
    ['Raghunath Temple', 'A grand temple of Lord Rama'],
    ['Mubarak Mandi Palace', 'The former palace of the Dogra rulers'],
    ['Amar Mahal Palace', 'A palace turned museum and library'],
  ].map(([name, line]) => ({ name, line, href: maps(`${name} Jammu`) })),
}

/** The sister property named in the hotel's directory. */
export const SISTER = { name: 'Welcomhotel by ITC Hotels, Katra', line: 'Experience warm hospitality and serene comfort.', image: 'img/story.jpg', href: maps('Welcomhotel by ITC Hotels Katra') }

export type RequestId = 'housekeeping' | 'dining' | 'laundry' | 'wake' | 'cab' | 'doctor' | 'chat'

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
}

/**
 * What each button opens before anything is sent. The guest picks, sees the exact
 * message, and only then goes to WhatsApp. The choices are a starting list for the
 * hotel to edit.
 */
export const REQUESTS: Record<RequestId, RequestForm> = {
  housekeeping: { id: 'housekeeping', title: 'Housekeeping', line: 'Tell us what the room needs.', icon: 'sparkle', choices: { label: 'What do you need?', many: true, items: ['Clean my room', 'Towels', 'Extra pillow', 'Blanket', 'Toiletries'] }, when: ['Now', 'In 30 minutes', 'In 1 hour'] },
  dining: { id: 'dining', title: 'In-room dining', line: 'Indian, Continental and regional dishes.', icon: 'tray', choices: { label: 'What would you like?', items: ['Breakfast', 'Lunch', 'Dinner', 'Tea or coffee'] }, when: ['Now', 'In 30 minutes', 'In 1 hour'] },
  laundry: { id: 'laundry', title: 'Laundry', line: 'Laundry bags and the rate list are in your wardrobe.', icon: 'shirt', choices: { label: 'Which service?', many: true, items: ['Wash and fold', 'Dry cleaning', 'Ironing only'] }, when: ['Collect now', 'In 1 hour', 'Tomorrow morning'] },
  wake: { id: 'wake', title: 'Wake-up call', line: 'Pick a time and sleep easy.', icon: 'alarm', clock: true },
  cab: { id: 'cab', title: 'Cab and travel', line: 'The front desk arranges it for you.', icon: 'cab', choices: { label: 'Where to?', items: ['Airport', 'Railway station', 'Local sightseeing', 'Katra'] }, when: ['Now', 'In 1 hour', 'Tomorrow morning'] },
  doctor: { id: 'doctor', title: 'Doctor on call', line: 'Available 24 hours. If it is urgent, dial 9 now.', icon: 'doctor', when: ['As soon as possible', 'Later today'] },
  chat: { id: 'chat', title: 'Message the front desk', line: 'Ask us anything.', icon: 'bell' },
}

/** The order of the service buttons on the page and behind the bell. */
export const SERVICE_ORDER: RequestId[] = ['housekeeping', 'dining', 'laundry', 'wake', 'cab', 'doctor', 'chat']

/** Short lines under the service buttons on the page. */
export const SERVICE_HINT: Record<RequestId, string> = {
  housekeeping: 'Towels, pillows, cleaning',
  dining: 'Indian and Continental',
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

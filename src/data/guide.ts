import type { GlyphName } from '../components/Glyph'
import type { RequestId } from './hotel'

/** Everything here comes from the hotel's In-Room Service Directory & House Rules. */

/** What a button under an answer does: opens a request, or shows a number to dial. */
export type GuideAction = { label: string; request: RequestId; pick?: string } | { label: string; dial: string }

export interface GuideEntry {
  icon: GlyphName
  title: string
  text: string
  action?: GuideAction
}

export type GuideId = 'services' | 'rules' | 'safety'

export interface GuideChapter {
  id: GuideId
  /** Short name for the tab. */
  tab: string
  title: string
  line: string
  verb: string
  image: string
  entries: GuideEntry[]
}

/** The General Manager's letter: the first page of the directory. */
export const LETTER = [
  'It is our pleasure to welcome you to Jammu. Thank you for choosing Hotel Fortune Riviera, a proud member of ITC Hotels and a unit of J&K Heritage Resort Pvt Ltd.',
  'For your convenience, this directory provides useful information about the services and facilities available during your stay. Our team is committed to anticipating your needs and making every effort to ensure that your experience is comfortable, seamless and memorable.',
  'Should you require any assistance, please contact the Front Desk or any member of our team. We will be delighted to help.',
  'Thank you once again for staying with us. We wish you a pleasant and memorable stay.',
]

export const GUIDE: GuideChapter[] = [
  {
    id: 'services', tab: 'Services', title: 'Guest services & facilities', verb: 'View services', image: 'img/services.jpg',
    line: 'Thoughtful services for a comfortable stay.',
    entries: [
      { icon: 'key', title: 'Check-in & check-out', text: 'Please contact the Front Desk for standard check-in and check-out timings. Requests for early check-in or late check-out are subject to availability and applicable charges.', action: { label: 'Ask the Front Desk', request: 'chat', pick: 'Check-in or check-out timing' } },
      { icon: 'cloche', title: 'In-room dining', text: 'Enjoy a selection of Indian, Continental and regional dishes in the comfort of your room. Please contact Room Service to place your order.', action: { label: 'Place an order', request: 'dining' } },
      { icon: 'bed', title: 'Housekeeping', text: 'Daily room servicing is provided. Extra pillows, blankets, towels and essential toiletries are available on request.', action: { label: 'Request something', request: 'housekeeping' } },
      { icon: 'shirt', title: 'Laundry & dry cleaning', text: 'Laundry bags and the rate list are placed inside your wardrobe. Please contact Housekeeping for collection.', action: { label: 'Arrange a pick-up', request: 'laundry' } },
      { icon: 'wifi', title: 'Wi-Fi connectivity', text: 'Complimentary wireless internet access is available throughout the hotel. For access details, please contact the Front Desk.', action: { label: 'Ask for access', request: 'chat', pick: 'Wi-Fi access details' } },
      { icon: 'car', title: 'Travel assistance', text: 'For local sightseeing, airport or railway station transfers, and cab arrangements, please contact the Front Desk / Travel Desk.', action: { label: 'Arrange a cab', request: 'cab' } },
      { icon: 'medical', title: 'Medical assistance', text: 'A doctor-on-call facility is available. Please contact Reception immediately if you require medical assistance.', action: { label: 'Dial Reception', dial: 'front' } },
    ],
  },
  {
    id: 'rules', tab: 'House rules', title: 'House rules & guest policies', verb: 'Read the rules', image: 'img/hero-corridor.jpg',
    line: 'Guest comfort, safety & standards.',
    entries: [
      { icon: 'visitor', title: 'Visitor & room occupancy policy', text: 'For the safety, privacy and comfort of all guests, visitors are required to register at the Front Desk with valid government-issued photo identification. Visitors are requested to meet resident guests in the lobby. Male visitors are strictly not permitted in guest rooms occupied by single lady guests, and female visitors are strictly not permitted in guest rooms occupied by single male guests. Access to guest rooms is subject to hotel policy and management approval.' },
      { icon: 'id', title: 'Registration & identification', text: 'All resident guests must present valid original government-issued photo identification at check-in, in accordance with applicable regulations. Accepted documents may include Aadhaar Card, Passport, Voter ID or Driving Licence, subject to applicable rules.' },
      { icon: 'bag', title: 'Outside food & beverages', text: "Outside food and beverages are generally discouraged within the hotel. Guests wishing to bring outside food into their rooms must complete the hotel's Outside Food Consent & Indemnity Form at the Front Desk.", action: { label: 'Ask for the form', request: 'chat', pick: 'Outside Food Consent & Indemnity Form' } },
      { icon: 'safe', title: 'Valuables & safe deposit', text: 'Please secure cash, jewellery and other valuables in the in-room safe, where available, or deposit them with the Front Desk. The hotel cannot accept responsibility for valuables left unattended.' },
      { icon: 'smoke', title: 'Non-smoking policy', text: 'Smoking is strictly prohibited inside guest rooms and enclosed public areas. Please use designated smoking areas, where provided.' },
      { icon: 'moon', title: 'Conduct & quiet hours', text: 'Please respect the comfort of fellow guests by avoiding loud music, disruptive gatherings and excessive noise, particularly during night hours.' },
      { icon: 'lamp', title: 'Damage to hotel property', text: "Any damage to or loss of hotel furnishings, linen, fixtures or equipment caused by a guest or visitor may be charged to the guest's room account." },
    ],
  },
  {
    id: 'safety', tab: 'Safety', title: 'Safety & security guidelines', verb: 'Stay safe', image: 'img/tile-wake.jpg',
    line: 'Guest protection & emergency preparedness.',
    entries: [
      { icon: 'door', title: 'In-room door & keycard security', text: 'Please ensure your room door is securely double-locked and the safety latch is engaged when inside. Use the door viewer before admitting any visitor, and never share your room keycard with unauthorized individuals.' },
      { icon: 'shield', title: '24-hour surveillance & security desk', text: 'All common areas, corridors, and entry points are monitored round-the-clock by trained security personnel. For any urgent assistance or security concern, dial 110 immediately.', action: { label: 'Dial 110', dial: 'emergency' } },
      { icon: 'flame', title: 'Fire safety & evacuation procedure', text: 'Locate the nearest emergency exit and staircase indicated on the floor plan mounted behind your room door. In case of fire or smoke, stay low, never use elevators, and proceed calmly to the designated assembly area.', action: { label: 'Dial 110', dial: 'emergency' } },
      { icon: 'plug', title: 'Electrical & appliance safety', text: 'Please switch off non-essential electrical appliances when leaving the room and refrain from using personal heating coils, irons, or open-flame items inside guest rooms.' },
      { icon: 'medical', title: 'Medical & first-aid support', text: 'First-aid kits are maintained at the Front Desk and Security Office, and a doctor-on-call service is available 24 hours a day by dialling 9.', action: { label: 'Dial 9', dial: 'front' } },
    ],
  },
]

export interface Extension {
  id: string
  name: string
  icon: GlyphName
  ext: string
  /** The request this desk can also take on WhatsApp. */
  request?: RequestId
}

/** Internal numbers: they work from the telephone in the room. */
export const EXTENSIONS: Extension[] = [
  { id: 'front', name: 'Front Desk / Reception', icon: 'key', ext: '9', request: 'chat' },
  { id: 'dining', name: 'In-Room Dining / Room Service', icon: 'cloche', ext: '124', request: 'dining' },
  { id: 'housekeeping', name: 'Housekeeping', icon: 'bed', ext: '138', request: 'housekeeping' },
  { id: 'travel', name: 'Travel Desk / Concierge', icon: 'car', ext: '6', request: 'cab' },
  { id: 'laundry', name: 'Laundry & Valet Service', icon: 'shirt', ext: '138', request: 'laundry' },
  { id: 'duty', name: 'Duty Manager', icon: 'tie', ext: '9', request: 'chat' },
  { id: 'emergency', name: 'Emergency / Security', icon: 'shield', ext: '110' },
]

/** The number that answers each request, shown in its sheet. */
export const REQUEST_EXT: Record<RequestId, string> = { housekeeping: '138', dining: '124', laundry: '138', wake: '9', cab: '6', doctor: '9', chat: '9' }

/** `image` is one of the app's demo photos: replace it with a photo of that restaurant. */
export interface Venue { icon: GlyphName; image: string; at: string; name: string; kind: string; text: string }

export const VENUES: Venue[] = [
  { icon: 'leaf', image: 'img/dining.jpg', at: '60% 75%', name: '54 Kitchen & Sage', kind: 'All-day dining restaurant', text: 'Our signature multicuisine dining venue offering curated breakfast buffets, à la carte Indian, Oriental, and Continental delicacies, and regional specialities in an elegant setting.' },
  { icon: 'bowl', image: 'img/tile-table.jpg', at: '50% 60%', name: 'The Oriental Pavilion', kind: 'Pan-Asian', text: 'Authentic Pan-Asian flavours and oriental culinary favourites prepared fresh to order.' },
  { icon: 'cup', image: 'img/tile-dining.jpg', at: '50% 45%', name: 'Fortune Deli', kind: 'Coffee & bakes', text: 'Freshly brewed coffees, teas, artisanal bakes, light snacks, and quick refreshments throughout the day.' },
  { icon: 'oven', image: 'img/dining.jpg', at: '0% 40%', name: 'Earthen Oven', kind: 'Tandoor & North Indian', text: 'Traditional tandoor specialities and authentic North Indian and Peshawari cuisine.' },
  { icon: 'glass', image: 'img/hero-dining.jpg', at: '50% 62%', name: 'Neptune', kind: 'Bar & lounge', text: 'A refined lounge experience offering selected beverages, mocktails, and light accompaniments in a relaxed ambience.' },
]

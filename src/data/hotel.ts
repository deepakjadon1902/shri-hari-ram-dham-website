export const hotel = {
  name: 'Shri Hari Ram Dham',
  logo: '/images/logo.png',
  phone: '+91 63961 47954',
  phoneHref: 'tel:+916396147954',
  email: 'shrihariramdham@gmail.com',
  whatsapp: 'https://wa.me/916396147954',
  address:
    'Shyam Vatika, Kaimarvan, Sheetal Chhaya, Near Parikrama Marg, Vrindavan, Mathura, Uttar Pradesh – 281121',
  maps: 'https://www.google.com/maps/search/?api=1&query=Shyam+Vatika+Kaimarvan+Sheetal+Chhaya+Near+Parikrama+Marg+Vrindavan+Mathura+Uttar+Pradesh+281121',
  // Set the verified production origin to enable canonical metadata.
  siteUrl: '',
}

export type Room = {
  id: 'double' | 'four'
  slug: string
  name: string
  shortName: string
  inventory: number
  guests: number
  price: number
  ratePrefix: string
  description: string
  advice: string
  image: string
  alt: string
  detail: string
  detailAlt: string
}

export const doubleRoom: Room = {
  id: 'double',
  slug: 'premium-double',
  name: 'Premium Double Room',
  shortName: 'Double room',
  inventory: 6,
  guests: 2,
  price: 1000,
  ratePrefix: 'From',
  description:
    'A private room with a double bed for solo travellers and couples visiting Vrindavan.',
  advice:
    'Travelling with family but prefer your own room? Request nearby double rooms and we’ll check the layout for your dates.',
  image: '/images/premium-double.webp',
  alt: 'Illustrative double room with a wooden headboard and crimson cushions',
  detail: '/images/room-detail.webp',
  detailAlt: 'Illustrative carved headboard and warm bedside light',
}
export const fourBedRoom: Room = {
  id: 'four',
  slug: 'premium-four-bed',
  name: 'Premium Four-Bed Room',
  shortName: 'Four-bed room',
  inventory: 4,
  guests: 4,
  price: 1400,
  ratePrefix: 'Around',
  description: 'A room for families and friends who want to stay together during their visit.',
  advice:
    'For a larger group, combine four-bed rooms with doubles in one request. Tell us who is travelling so we can confirm the bed layout.',
  image: '/images/premium-four-bed.webp',
  alt: 'Illustrative family room with gold curtains, white linen and warm pendant lights',
  detail: '/images/bedside-lighting.webp',
  detailAlt: 'Illustrative bedside lamps beside upholstered beds',
}
export const rooms = [doubleRoom, fourBedRoom]
export const allRooms = { double: doubleRoom.inventory, four: fourBedRoom.inventory }
export const rupees = (amount: number) => '₹' + amount.toLocaleString('en-IN')
export const inventory = rooms.reduce((total, room) => total + room.inventory, 0)
export const requests = [
  'Air conditioning',
  'Wi-Fi',
  'Attached bathroom',
  'Hot water',
  'Meals',
  'Extra bedding',
  'Ground-floor room',
  'Nearby rooms',
]

export const faqs = [
  [
    'How many rooms can we book?',
    `The hotel has ${allRooms.double} premium double rooms and ${allRooms.four} premium four-bed rooms. Request any combination, including all ${inventory} rooms, subject to availability.`,
  ],
  [
    'What are the nightly rates?',
    `Double rooms start at ${rupees(doubleRoom.price)}. Four-bed rooms are around ${rupees(fourBedRoom.price)}. These are per-room estimates. We’ll confirm the rate, taxes and any extras for your dates.`,
  ],
  [
    'Can we book for a day or a longer stay?',
    'Choose day use and tell us your preferred hours, or select arrival and departure dates for an overnight or extended stay. Day-use rates and timings are confirmed separately.',
  ],
  [
    'Is parking available?',
    'Yes. Please include the number and type of vehicles in your request so we can check space for your group.',
  ],
  [
    'Does a WhatsApp request confirm my reservation?',
    'Your request goes to our team when you press Send in WhatsApp. Please wait for the hotel to confirm your dates, rooms and final amount before travelling.',
  ],
  [
    'Which facilities can I request?',
    'Select your preferences when planning your stay. We’ll confirm room facilities, meals and any extra charges directly with you.',
  ],
  [
    'What are the check-in and check-out times?',
    'Please share your arrival plans with the hotel to confirm the timings, including early check-in or late check-out.',
  ],
  [
    'What is the cancellation and refund policy?',
    'Ask the hotel for the terms that apply to your dates and group size before confirming the booking.',
  ],
  ['How can I contact the hotel?', `Call or WhatsApp ${hotel.phone}, or email ${hotel.email}.`],
]

export const hotel = {
  name: 'Shri Hari Ram Dham',
  phone: '+91 63961 47954',
  phoneHref: 'tel:+916396147954',
  email: 'shrihariramdham@gmail.com',
  whatsapp: 'https://wa.me/916396147954',
  address: 'Shyam Vatika, Kaimarvan, Sheetal Chhaya, Near Parikrama Marg, Vrindavan, Mathura, Uttar Pradesh – 281121',
  maps: 'https://www.google.com/maps/search/?api=1&query=Shyam+Vatika+Kaimarvan+Sheetal+Chhaya+Near+Parikrama+Marg+Vrindavan+Mathura+Uttar+Pradesh+281121',
  // Set the verified production origin to enable canonical metadata.
  siteUrl: '',
}

export type Room = {
  slug: string
  name: string
  category: 'double' | 'four-bed'
  description: string
  image?: string
  price?: string
  occupancy?: string
  bed?: string
  size?: string
  bathroom?: string
  amenities?: string[]
  policies?: string
  sample?: boolean
}

import { rooms as roomContent } from 'virtual:room-content'

export const rooms: Room[] = roomContent

export const faqs = [
  ['What room categories are available?', 'Please contact the property for the current room categories, configurations and availability.'],
  ['How can I find out the room prices?', 'Prices may vary by date and room type. Contact us directly for a current quote and applicable charges.'],
  ['What are the check-in and check-out times?', 'Please confirm check-in and check-out times with the property when making your enquiry.'],
  ['Does an enquiry confirm my reservation?', 'No. An enquiry is a request for information, not a confirmed booking. The property will share the next steps with you directly.'],
  ['What is the cancellation and refund policy?', 'Please ask the property for the applicable cancellation and refund policy before confirming your stay.'],
  ['What facilities are available?', 'Please contact the property to confirm the facilities and services available during your stay.'],
  ['How can I contact the property?', 'Call or WhatsApp +91 63961 47954, or email shrihariramdham@gmail.com.'],
]

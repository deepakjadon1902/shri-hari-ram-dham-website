import { hotel, rooms, allRooms, doubleRoom, fourBedRoom, rupees, type Room } from './hotel.ts'

export type Stay = {
  mode: 'overnight' | 'day' | 'flexible'
  arrival: string
  departure: string
  double: number
  four: number
  adults: number
  children: number
  parking: boolean
  requests: string[]
}

export const countLabel = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`
export const whatsapp = (message: string) => `${hotel.whatsapp}?text=${encodeURIComponent(message)}`
export function askAbout(room: Room) {
  return whatsapp(
    `Hello ${hotel.name}, could you share availability, current rates and the bed layout for the ${room.name}?`,
  )
}

export function today() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())
}

const validDay = (date: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  Number.isFinite(Date.parse(date)) &&
  new Date(date).toISOString().slice(0, 10) === date

export function tomorrow(date: string) {
  return new Date(Date.parse(date) + 86400000).toISOString().slice(0, 10)
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })

export function initialStay(params: URLSearchParams): Stay {
  const selected = params.get('room')
  const all = selected === 'all'
  const four = selected === fourBedRoom.slug
  const arrival = params.get('arrival') || ''
  const departure = params.get('departure') || ''
  return {
    mode:
      params.get('mode') === 'day'
        ? 'day'
        : params.get('mode') === 'flexible'
          ? 'flexible'
          : 'overnight',
    arrival: validDay(arrival) ? arrival : '',
    departure: validDay(departure) ? departure : '',
    double: all ? allRooms.double : four ? 0 : 1,
    four: all ? allRooms.four : four ? 1 : 0,
    adults: all
      ? rooms.reduce((n, r) => n + r.guests * r.inventory, 0)
      : four
        ? fourBedRoom.guests
        : doubleRoom.guests,
    children: 0,
    parking: false,
    requests: [],
  }
}

export function summarize(stay: Stay, currentDay = today()) {
  const { mode, arrival, departure, adults, children } = stay
  const selected = rooms.filter((room) => stay[room.id] > 0)
  const totalRooms = stay.double + stay.four
  const guests = adults + children
  const capacity = rooms.reduce((sum, room) => sum + stay[room.id] * room.guests, 0)
  const nightly = selected.reduce((sum, room) => sum + stay[room.id] * room.price, 0)
  const errors: Partial<Record<'arrival' | 'departure' | 'rooms' | 'guests', string>> = {}
  if (mode !== 'flexible' && (!validDay(arrival) || arrival < currentDay)) {
    errors.arrival = 'Choose today or a future arrival date.'
  }
  if (mode === 'overnight' && (!validDay(departure) || departure <= arrival)) {
    errors.departure = 'Choose a departure after check-in.'
  }
  if (
    !totalRooms ||
    rooms.some(
      (room) =>
        !Number.isInteger(stay[room.id]) || stay[room.id] < 0 || stay[room.id] > room.inventory,
    )
  ) {
    errors.rooms = 'Choose at least one room within the hotel’s inventory.'
  }
  if (
    !Number.isInteger(adults) ||
    adults < 1 ||
    adults > 99 ||
    !Number.isInteger(children) ||
    children < 0 ||
    children > 99
  ) {
    errors.guests = 'Enter 1–99 adults and 0–99 children.'
  }
  const nights =
    mode === 'overnight' && !errors.arrival && !errors.departure
      ? (Date.parse(departure) - Date.parse(arrival)) / 86400000
      : 0
  const amount = mode === 'day' || errors.rooms ? null : nightly * (nights || 1)
  const period = mode === 'day' ? 'Day use' : nights ? countLabel(nights, 'night') : 'Per night'
  const dates =
    mode === 'flexible'
      ? 'Dates flexible'
      : errors.arrival
        ? 'Choose dates'
        : mode === 'day'
          ? formatDate(arrival)
          : nights
            ? `${formatDate(arrival)} – ${formatDate(departure)}`
            : 'Choose check-out'
  const needsAdvice = guests > capacity
  return {
    totalRooms,
    guests,
    capacity,
    selected,
    nightly,
    nights,
    amount,
    period,
    dates,
    needsAdvice,
    errors,
  }
}

export function stayMessage(stay: Stay) {
  const summary = summarize(stay)
  if (Object.keys(summary.errors).length) throw new Error('Please check the stay details.')
  const { totalRooms, selected, dates, period, amount, needsAdvice } = summary
  const kind =
    stay.mode === 'day'
      ? 'day use'
      : stay.mode === 'flexible'
        ? 'a flexible-date quote'
        : 'an overnight stay'
  return [
    `Hello ${hotel.name}, I’d like to request ${kind}.`,
    `${dates} · ${period}`,
    `${countLabel(totalRooms, 'room')} for ${countLabel(stay.adults, 'adult')}, ${stay.children} ${stay.children === 1 ? 'child' : 'children'}`,
    ...selected.map((room) => `${stay[room.id]} × ${room.name}`),
    amount === null
      ? 'Please quote the day-use rate and hours.'
      : `Website estimate: ${rupees(amount)} (${period.toLowerCase()})`,
    totalRooms > 1 && 'Please confirm your group rate.',
    needsAdvice && 'Please advise on extra guests or additional rooms.',
    stay.parking && 'Parking requested.',
    stay.requests.length > 0 && 'Please confirm: ' + stay.requests.join(', '),
    'Please confirm availability, timings and the total including taxes and extras.',
  ]
    .filter(Boolean)
    .join('\n')
}

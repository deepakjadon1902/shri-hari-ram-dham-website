import test from 'node:test'
import assert from 'node:assert/strict'
import { hotel, rooms } from '../src/data/hotel.ts'
import {
  askAbout,
  initialStay,
  stayMessage,
  summarize,
  tomorrow,
  whatsapp,
} from '../src/data/stay.ts'

const plan = (params = '') => initialStay(new URLSearchParams(params))
const dated = { ...plan(), arrival: '2099-12-31', departure: '2100-01-02' }

test('room links preserve dates and preselect the matching category', () => {
  const double = plan('room=premium-double')
  const family = plan('room=premium-four-bed&arrival=2099-12-30&departure=2099-12-31')
  assert.deepEqual([double.double, double.four, double.adults], [1, 0, 2])
  assert.deepEqual([family.double, family.four, family.adults], [0, 1, 4])
  assert.equal(summarize(double).nightly, 1000)
  assert.equal(summarize(family).amount, 1400)
  assert.equal(summarize(family).nights, 1)
  for (const room of rooms) {
    const url = new URL(askAbout(room))
    assert.equal(url.origin + url.pathname, hotel.whatsapp)
    assert(url.searchParams.get('text').includes(room.name))
  }
})

test('an overnight group quote charges each room for each night across a year boundary', () => {
  const mixed = {
    ...dated,
    double: 2,
    four: 1,
    adults: 6,
    children: 2,
    parking: true,
    requests: ['Wi-Fi', 'Meals'],
  }
  const result = summarize(mixed)
  assert.deepEqual(result.errors, {})
  assert.equal(result.amount, 6800)
  assert.equal(result.nights, 2)
  assert.equal(result.guests, 8)
  assert.equal(result.needsAdvice, false)
  const message = new URL(whatsapp(stayMessage(mixed))).searchParams.get('text')
  for (const phrase of [
    '2 × Premium Double Room',
    '1 × Premium Four-Bed Room',
    '₹6,800',
    '2 nights',
    'group rate',
    'Parking requested',
    'Wi-Fi, Meals',
    '6 adults, 2 children',
  ])
    assert(message.includes(phrase), phrase)
})

test('all rooms cost an indicative ₹11,600 per night and the hotel is asked to confirm', () => {
  const all = plan('room=all&mode=flexible')
  const result = summarize(all)
  assert.equal(result.totalRooms, 10)
  assert.equal(result.nightly, 11600)
  assert.equal(result.capacity, 28)
  assert.equal(result.period, 'Per night')
  assert.deepEqual(result.errors, {})
  assert.match(stayMessage(all), /confirm availability/)
  assert.equal(summarize({ ...dated, double: 6, four: 4 }).amount, 23200)
})

test('day use asks for a quote without charging an overnight rate or sending stale dates', () => {
  const day = { ...dated, mode: 'day' }
  const result = summarize(day)
  assert.equal(result.amount, null)
  assert.equal(result.nights, 0)
  assert.match(stayMessage(day), /day-use rate/)
  assert.doesNotMatch(stayMessage(day), /₹|2100/)
  assert.doesNotMatch(stayMessage({ ...day, mode: 'flexible' }), /2099|2100/)
})

test('invalid dates, counts and requests above inventory cannot be submitted', () => {
  for (const patch of [
    { double: 0 },
    { double: -1 },
    { double: 7 },
    { four: 5 },
    { four: 1.1 },
    { adults: 0 },
    { children: -1 },
    { arrival: '2020-01-01' },
    { departure: '2100-02-29' },
    { departure: dated.arrival },
    { arrival: dated.departure, departure: dated.arrival },
    { mode: 'day', arrival: '' },
  ]) {
    const invalid = { ...dated, ...patch }
    assert(Object.keys(summarize(invalid, '2099-01-01').errors).length > 0, JSON.stringify(patch))
    assert.throws(() => stayMessage(invalid))
  }
  assert.equal(tomorrow('2028-02-28'), '2028-02-29')
  assert.equal(tomorrow('2099-12-31'), '2100-01-01')
})

test('rooms that may be too small are flagged for hotel advice', () => {
  const stay = { ...dated, children: 1 }
  assert(summarize(stay).needsAdvice)
  assert.match(stayMessage(stay), /extra guests/)
})

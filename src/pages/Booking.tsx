import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ArrowLeft from 'lucide-react/icons/arrow-left'
import ArrowRight from 'lucide-react/icons/arrow-right'
import CalendarDays from 'lucide-react/icons/calendar-days'
import CircleParking from 'lucide-react/icons/circle-parking'
import Minus from 'lucide-react/icons/minus'
import Plus from 'lucide-react/icons/plus'
import Phone from 'lucide-react/icons/phone'
import Users from 'lucide-react/icons/users'
import { Eyebrow } from '../components/Sections'
import { EnquiryForm } from '../components/EnquiryForm'
import { hotel, rooms, inventory, requests, rupees, allRooms } from '../data/hotel'
import {
  countLabel,
  initialStay,
  stayMessage,
  summarize,
  today,
  tomorrow,
  type Stay,
} from '../data/stay'

const modes = [
  ['overnight', 'Overnight'],
  ['day', 'Day use'],
  ['flexible', 'Flexible dates'],
] as const

function Counter({
  label,
  amount,
  max,
  change,
}: {
  label: string
  amount: number
  max: number
  change: (value: number) => void
}) {
  return (
    <div className="counter" role="group" aria-label={label}>
      <button
        type="button"
        aria-label={`Remove one ${label}`}
        disabled={amount <= 0}
        onClick={() => change(amount - 1)}
      >
        <Minus size={16} />
      </button>
      <output aria-label={`Number of ${label}s`}>{amount}</output>
      <button
        type="button"
        aria-label={`Add one ${label}`}
        disabled={amount >= max}
        onClick={() => change(amount + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  )
}

export default function Booking() {
  const [params] = useSearchParams()
  const [stay, setStay] = useState(() => initialStay(params))
  const [attempted, setAttempted] = useState(false)
  const [review, setReview] = useState(false)
  const title = useRef<HTMLHeadingElement>(null)
  const currentDay = today()
  const summary = summarize(stay, currentDay)
  const { errors, selected, amount, nights, dates, period, capacity, guests, totalRooms } = summary
  const valid = !Object.keys(errors).length
  const day = stay.mode === 'day'
  const editing = !review || !valid
  const update = (patch: Partial<Stay>) => setStay((previous) => ({ ...previous, ...patch }))

  function changeStep(next: boolean) {
    if (next && !valid) {
      setAttempted(true)
      requestAnimationFrame(() => {
        const field = document.querySelector<HTMLElement>(
          '.booking [aria-invalid="true"], .booking .error',
        )
        field?.focus({ preventScroll: true })
        field?.scrollIntoView({ block: 'center' })
      })
      return
    }
    setReview(next)
    setAttempted(false)
    title.current?.focus({ preventScroll: true })
    title.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <section className="booking">
      <div className="container">
        <div className="booking-intro">
          <div>
            <Eyebrow>{editing ? '01 / 02 · STAY DETAILS' : '02 / 02 · YOUR REQUEST'}</Eyebrow>
            <h1 ref={title} tabIndex={-1}>
              {editing ? (
                <>
                  Plan your <em>stay.</em>
                </>
              ) : (
                <>
                  Review your <em>request.</em>
                </>
              )}
            </h1>
          </div>
          {editing ? (
            <Link to="/rooms" className="text-link">
              <ArrowLeft size={16} /> COMPARE ROOMS
            </Link>
          ) : (
            <button className="text-link" type="button" onClick={() => changeStep(false)}>
              <ArrowLeft size={16} /> EDIT STAY
            </button>
          )}
        </div>
        <div className={`planner ${editing ? '' : 'reviewing'}`}>
          <div className="planner-fields" hidden={!editing}>
            <fieldset>
              <legend>When are you visiting?</legend>
              <div className="stay-modes">
                {modes.map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={stay.mode === mode}
                    onClick={() => {
                      update({ mode })
                      setAttempted(false)
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {stay.mode === 'flexible' ? (
                <p className="field-note">
                  Get a nightly estimate now and agree on dates with the hotel later.
                </p>
              ) : (
                <div className="plan-inputs">
                  <label>
                    {day ? 'Date of visit' : 'Check-in'}
                    <input
                      type="date"
                      required
                      min={currentDay}
                      value={stay.arrival}
                      aria-invalid={attempted && !!errors.arrival}
                      onChange={(e) =>
                        update({
                          arrival: e.target.value,
                          departure: e.target.value >= stay.departure ? '' : stay.departure,
                        })
                      }
                    />
                    {attempted && errors.arrival && (
                      <small className="error">{errors.arrival}</small>
                    )}
                  </label>
                  {day ? (
                    <p className="field-note">
                      Add preferred hours in the next step. The hotel will quote a day rate.
                    </p>
                  ) : (
                    <label>
                      Check-out
                      <input
                        type="date"
                        required
                        min={tomorrow(stay.arrival || currentDay)}
                        value={stay.departure}
                        aria-invalid={attempted && !!errors.departure}
                        onChange={(e) => update({ departure: e.target.value })}
                      />
                      {attempted && errors.departure && (
                        <small className="error">{errors.departure}</small>
                      )}
                    </label>
                  )}
                </div>
              )}
            </fieldset>
            <fieldset>
              <legend>Rooms & guests</legend>
              <div className="group-shortcut">
                <span>Combine room types for a group.</span>
                {totalRooms === inventory ? (
                  <button type="button" onClick={() => update({ double: 1, four: 0 })}>
                    Reset rooms
                  </button>
                ) : (
                  <button type="button" onClick={() => update(allRooms)}>
                    Select all {inventory} rooms
                  </button>
                )}
              </div>
              {rooms.map((room) => (
                <div key={room.id} className="room-picker">
                  <img src={room.image} alt="" />
                  <div>
                    <strong>{room.shortName}</strong>
                    <small>
                      {room.inventory} total ·{' '}
                      {day
                        ? 'Day rate on request'
                        : `${room.ratePrefix} ${rupees(room.price)} / night`}
                    </small>
                  </div>
                  <Counter
                    label={room.shortName.toLowerCase()}
                    amount={stay[room.id]}
                    max={room.inventory}
                    change={(n) => update({ [room.id]: n })}
                  />
                </div>
              ))}
              {errors.rooms && (
                <p className="error" tabIndex={-1}>
                  {errors.rooms}
                </p>
              )}
              <p className="field-note">Photos are illustrative. Ask us for current room photos.</p>
              <div className="plan-inputs">
                <label>
                  Adults
                  <input
                    type="number"
                    min={1}
                    max={99}
                    inputMode="numeric"
                    value={stay.adults || ''}
                    aria-invalid={!!errors.guests}
                    onChange={(e) => update({ adults: Number(e.target.value) })}
                  />
                </label>
                <label>
                  Children
                  <input
                    type="number"
                    min={0}
                    max={99}
                    inputMode="numeric"
                    value={stay.children}
                    aria-invalid={!!errors.guests}
                    onChange={(e) => update({ children: Number(e.target.value) })}
                  />
                </label>
              </div>
              {errors.guests && <p className="error">{errors.guests}</p>}
              {!!totalRooms && summary.needsAdvice && !errors.guests && (
                <p className="capacity-note">
                  These rooms are planned for {capacity} guests. Add rooms or continue to ask about
                  extra guests and charges.
                </p>
              )}
            </fieldset>
            <fieldset>
              <legend>Parking & preferences</legend>
              <label className="parking-choice">
                <CircleParking size={21} /> I’ll need parking
                <input
                  type="checkbox"
                  checked={stay.parking}
                  onChange={(e) => update({ parking: e.target.checked })}
                />
              </label>
              <p className="field-note">
                Tell us what you need. We’ll check availability and any extra cost.
              </p>
              <div className="request-options">
                {requests.map((item) => (
                  <label key={item}>
                    <input
                      type="checkbox"
                      checked={stay.requests.includes(item)}
                      onChange={(e) =>
                        update({
                          requests: e.target.checked
                            ? [...stay.requests, item]
                            : stay.requests.filter((value) => value !== item),
                        })
                      }
                    />
                    {item}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="planner-fields guest-details" hidden={editing}>
            <h2>Your details</h2>
            <p>
              We’ll prepare a message for you to review and send in WhatsApp. Your booking is
              confirmed only when the hotel replies with confirmation.
            </p>
            <EnquiryForm booking={valid ? stayMessage(stay) : ''} dayUse={day} />
          </div>
          <aside className="stay-summary">
            <Eyebrow>SHRI HARI RAM DHAM</Eyebrow>
            <h2>Your stay</h2>
            <p>
              <CalendarDays size={17} />
              {dates}
            </p>
            <p>
              <Users size={17} />
              {countLabel(totalRooms, 'room')} ·{' '}
              {errors.guests ? 'Check guests' : countLabel(guests, 'guest')}
            </p>
            <div className="estimate-lines">
              {selected.map((room) => (
                <div key={room.id}>
                  <span>
                    {stay[room.id]} × {room.shortName}
                    {nights > 0 ? ` × ${countLabel(nights, 'night')}` : ''}
                  </span>
                  <b>{day ? 'Quote' : rupees(stay[room.id] * room.price * (nights || 1))}</b>
                </div>
              ))}
              {!totalRooms && 'Select your rooms to see an estimate.'}
              {stay.parking && <div>Parking requested</div>}
              {!!stay.requests.length && <div>To confirm · {stay.requests.join(', ')}</div>}
            </div>
            <div className="estimate-total" aria-live="polite" aria-atomic="true">
              <span>{day ? 'Day use' : `Estimated room cost · ${period}`}</span>
              <strong key={String(amount)}>
                {!totalRooms ? '—' : amount === null ? 'Request a quote' : rupees(amount)}
              </strong>
            </div>
            <p className="field-note">
              {totalRooms > 1 && 'We’ll ask for a group rate. '}The hotel confirms availability,
              pricing, taxes and extras directly.
            </p>
            {editing && (
              <button type="button" onClick={() => changeStep(true)} className="button button-dark">
                <span>REVIEW REQUEST</span>
                <ArrowRight size={16} />
              </button>
            )}
            <a href={hotel.phoneHref} className="call-hotel">
              <Phone size={16} />
              Call {hotel.phone}
            </a>
            <Link className="booking-inline manage-booking" to="/contact?booking=existing">
              Change an existing booking
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}

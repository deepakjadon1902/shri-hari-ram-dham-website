import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ArrowLeft from 'lucide-react/icons/arrow-left'
import ArrowRight from 'lucide-react/icons/arrow-right'
import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import BedDouble from 'lucide-react/icons/bed-double'
import CalendarDays from 'lucide-react/icons/calendar-days'
import CircleParking from 'lucide-react/icons/circle-parking'
import MessageCircle from 'lucide-react/icons/message-circle'
import Phone from 'lucide-react/icons/phone'
import Users from 'lucide-react/icons/users'
import { DepthCard } from '../components/DepthCard'
import { Eyebrow, FAQList } from '../components/Sections'
import { hotel, inventory, rooms, type Room, rupees, allRooms } from '../data/hotel'
import { askAbout, countLabel, today, tomorrow } from '../data/stay'
import { NotFound } from './Pages'

export function StaySearch({ room }: { room?: Room }) {
  const navigate = useNavigate()
  const [arrival, setArrival] = useState('')
  const [departure, setDeparture] = useState('')
  const minDate = today()
  return (
    <form
      className="stay-search"
      onSubmit={(event) => {
        event.preventDefault()
        const params = new URLSearchParams()
        const choice = new FormData(event.currentTarget).get('room')
        params.set('room', room?.slug ?? String(choice))
        if (arrival) params.set('arrival', arrival)
        if (departure) params.set('departure', departure)
        navigate('/book?' + params.toString())
      }}
    >
      {!room && (
        <label>
          <span>
            <BedDouble size={17} />
            Room type
          </span>
          <select name="room">
            {rooms.map((r) => (
              <option key={r.id} value={r.slug}>
                {r.name}
              </option>
            ))}
            <option value="all">All {inventory} rooms</option>
          </select>
        </label>
      )}
      <label>
        <span>
          <CalendarDays size={16} />
          Check-in
        </span>
        <input
          type="date"
          min={minDate}
          value={arrival}
          onChange={(e) => {
            const date = e.target.value
            setArrival(date)
            if (date >= departure) setDeparture('')
          }}
        />
      </label>
      <label>
        <span>
          <CalendarDays size={16} />
          Check-out
        </span>
        <input
          type="date"
          min={tomorrow(arrival || minDate)}
          value={departure}
          onChange={(e) => setDeparture(e.target.value)}
        />
      </label>
      <button type="submit" className="button button-dark">
        <span>PLAN YOUR STAY</span>
        <ArrowRight size={18} />
      </button>
    </form>
  )
}

function Rate({ room }: { room: Room }) {
  return (
    <div className="night-rate">
      {room.ratePrefix} <strong>{rupees(room.price)}</strong> / room per night
    </div>
  )
}

function Facts({ room }: { room: Room }) {
  return (
    <ul className="room-facts">
      <li>
        <Users />
        For {countLabel(room.guests, 'guest')}
      </li>
      <li>
        <BedDouble />
        {room.inventory} rooms
      </li>
      <li>
        <CircleParking />
        Parking
      </li>
    </ul>
  )
}

function RoomContacts({ room }: { room: Room }) {
  return (
    <div className="room-contacts">
      <a
        href={askAbout(room)}
        target="_blank"
        rel="noreferrer"
        aria-label={`WhatsApp about the ${room.name}`}
      >
        <MessageCircle size={17} />
        WhatsApp
      </a>
      <a href={hotel.phoneHref} aria-label={`Call about the ${room.name}`}>
        <Phone size={16} />
        Call hotel
      </a>
    </div>
  )
}

export function RoomGrid({ home = false }: { home?: boolean }) {
  return (
    <div className="room-list">
      {rooms.map((room, index) => {
        const Heading = home ? 'h3' : 'h2'
        return (
          <DepthCard key={room.id} as="article" className="room-card">
            <Link
              to={`/rooms/${room.slug}`}
              className="room-cover"
              aria-label={`Explore ${room.name}`}
            >
              <img src={room.image} alt={room.alt} loading={home ? 'lazy' : 'eager'} />
              <span className="image-credit">Illustrative photo</span>
              <span className="room-explore">
                <ArrowUpRight />
              </span>
            </Link>
            <div className="room-card-body">
              <div className="room-label">
                0{index + 1} <span /> {room.id === 'double' ? 'FOR ONE OR TWO' : 'FAMILY & FRIENDS'}
              </div>
              <Heading>
                <Link to={`/rooms/${room.slug}`}>{room.name}</Link>
              </Heading>
              <Facts room={room} />
              <div className="room-rate-row">
                <Rate room={room} />
                <Link className="text-link" to={`/rooms/${room.slug}`}>
                  DETAILS <ArrowRight size={16} />
                </Link>
              </div>
              <div className="room-actions">
                <Link className="button button-dark" to={`/book?room=${room.slug}`}>
                  <span>REQUEST STAY</span>
                  <ArrowUpRight size={16} />
                </Link>
                <RoomContacts room={room} />
              </div>
            </div>
          </DepthCard>
        )
      })}
    </div>
  )
}

export function RoomPreview() {
  return (
    <section id="rooms" className="section rooms-section">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>OUR ROOMS</Eyebrow>
            <h2>
              A place to <em>feel at home.</em>
            </h2>
          </div>
          <p>
            Choose a double for a quieter stay or a four-bed room for the family. For group trips,
            combine both in one request.
          </p>
        </div>
        <RoomGrid home />
        <div className="center-action">
          <Link className="text-link" to="/rooms">
            ALL ROOMS & GROUP STAYS <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}

function GroupStay() {
  return (
    <section className="group-stay">
      <div className="container group-inner">
        <div>
          <Eyebrow>GROUP BOOKINGS</Eyebrow>
          <h2>
            Visiting <em>together?</em>
          </h2>
          <p>
            Request a mix of rooms or all {inventory} for your group. Share your dates and vehicle
            details for a group quote and parking arrangements.
          </p>
        </div>
        <div className="group-links">
          <Link to="/book?room=all" className="button button-light">
            <span>REQUEST ALL {inventory} ROOMS</span>
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/book" className="text-link">
            CHOOSE A ROOM MIX <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Rooms() {
  return (
    <>
      <section className="rooms-index">
        <div className="container">
          <div className="room-intro">
            <div>
              <Eyebrow>SHRI HARI RAM DHAM · VRINDAVAN</Eyebrow>
              <h1>
                Our <em>rooms.</em>
              </h1>
            </div>
            <div>
              <p>
                {allRooms.double} doubles and {allRooms.four} family rooms near Parikrama Marg.
                Choose your room, then request the dates that suit you.
              </p>
              <Link to="/book?mode=day" className="text-link">
                ASK ABOUT DAY USE <ArrowRight size={15} />
              </Link>
            </div>
          </div>
          <RoomGrid />
          <p className="room-disclosure">
            Photos are illustrative. The hotel confirms the layout, availability, taxes and final
            rate for your dates.
          </p>
        </div>
      </section>
      <GroupStay />
      <section className="section">
        <div className="container faq-grid">
          <div>
            <Eyebrow>BEFORE YOU BOOK</Eyebrow>
            <h2>
              Stay <em>details.</em>
            </h2>
            <a className="text-link" href={hotel.phoneHref}>
              CALL {hotel.phone} <Phone size={15} />
            </a>
          </div>
          <FAQList limit={5} />
        </div>
      </section>
    </>
  )
}

function RoomImages({ room }: { room: Room }) {
  const [detail, setDetail] = useState(false)
  return (
    <figure className="room-view">
      <img
        key={String(detail)}
        src={detail ? room.detail : room.image}
        alt={detail ? room.detailAlt : room.alt}
      />
      <figcaption>Illustrative photo · Actual rooms may vary</figcaption>
      <div className="photo-switch">
        <button type="button" aria-label="Previous photo" onClick={() => setDetail(!detail)}>
          <ArrowLeft size={18} />
        </button>
        <span aria-live="polite">{detail ? '02' : '01'} / 02</span>
        <button type="button" aria-label="Next photo" onClick={() => setDetail(!detail)}>
          <ArrowRight size={18} />
        </button>
      </div>
    </figure>
  )
}

export function RoomDetail() {
  const { slug } = useParams()
  const room = rooms.find((r) => r.slug === slug)
  if (!room) return <NotFound />
  const other = rooms.find((r) => r.id !== room.id)!
  return (
    <>
      <section className="room-detail container">
        <nav className="room-nav" aria-label="Room navigation">
          <Link to="/rooms">
            <ArrowLeft size={16} />
            All rooms
          </Link>
          <Link to={`/rooms/${other.slug}`}>
            {other.name}
            <ArrowRight size={16} />
          </Link>
        </nav>
        <div className="room-split">
          <RoomImages room={room} key={room.id} />
          <div className="room-copy">
            <Eyebrow>SHRI HARI RAM DHAM</Eyebrow>
            <h1 key={room.id}>
              Premium <em>{room.id === 'double' ? 'Double' : 'Four-Bed'} Room</em>
            </h1>
            <p>{room.description}</p>
            <Facts room={room} />
            <Rate room={room} />
            <p className="price-note">
              Indicative rate. We’ll confirm the final amount, including taxes and extras, for your
              dates.
            </p>
            <StaySearch key={room.id} room={room} />
            <RoomContacts room={room} />
          </div>
        </div>
        <div className="room-notes">
          <div>
            <BedDouble />
            <h2>Your room</h2>
            <p>{room.advice}</p>
          </div>
          <div>
            <CircleParking />
            <h2>Parking available</h2>
            <p>
              Tell us how many vehicles you’ll bring. For a large vehicle or a group arrival, please
              confirm space in advance.
            </p>
          </div>
          <div>
            <CalendarDays />
            <h2>Flexible visits</h2>
            <p>
              Ask us about day use, extended stays or early arrival. We’ll confirm timings,
              facilities and cancellation terms with your quote.
            </p>
          </div>
        </div>
        <Link to="/amenities" className="text-link">
          EXPLORE FACILITIES <ArrowRight size={16} />
        </Link>
      </section>
      <GroupStay />
    </>
  )
}

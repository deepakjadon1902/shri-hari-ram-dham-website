import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import Menu from 'lucide-react/icons/menu'
import MessageCircle from 'lucide-react/icons/message-circle'
import Phone from 'lucide-react/icons/phone'
import X from 'lucide-react/icons/x'
import { askAbout } from '../data/stay'
import { hotel, type Room } from '../data/hotel'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Rooms', '/rooms'],
  ['Amenities', '/amenities'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact'],
]

export function HotelLogo({ className, size }: { className: string; size: number }) {
  return (
    <img
      className={className}
      src={hotel.logo}
      srcSet={`/apple-touch-icon.png 180w, ${hotel.logo} 1254w`}
      sizes={`${size}px`}
      alt=""
      width={size}
      height={size}
    />
  )
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      className={`brand ${light ? 'brand-light' : ''}`}
      to="/"
      aria-label="Shri Hari Ram Dham home"
    >
      <HotelLogo className="brand-symbol" size={54} />
      <span className="brand-copy">
        <strong>{hotel.name}</strong>
        <small>VRINDAVAN</small>
      </span>
    </Link>
  )
}

export function Header({ room }: { room?: Room }) {
  const bookingPath = room ? `/book?room=${room.slug}` : '/book'
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="announcement">
        <span>A peaceful stay in the heart of Vrindavan</span>
        <a href={hotel.phoneHref}>
          <Phone size={13} /> {hotel.phone}
        </a>
      </div>
      <header className="site-header">
        <div className="nav-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([label, href]) => (
              <NavLink key={href} to={href} end={href === '/'}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link className="nav-enquire" to={bookingPath}>
            <span>PLAN YOUR STAY</span> <ArrowUpRight size={15} />
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">
            {links.map(([label, href]) => (
              <NavLink key={href} onClick={() => setOpen(false)} to={href}>
                {label}
              </NavLink>
            ))}
            <Link onClick={() => setOpen(false)} to={bookingPath} className="button button-dark">
              Plan your stay <ArrowUpRight size={16} />
            </Link>
          </nav>
        )}
      </header>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand light />
          <p>A quiet pause for your journey to the sacred city of Vrindavan.</p>
          <a className="footer-link" href={hotel.whatsapp} target="_blank" rel="noreferrer">
            Talk to us on WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>
        <div>
          <h3>EXPLORE</h3>
          <Link to="/about">Our story</Link>
          <Link to="/rooms">Rooms</Link>
          <Link to="/amenities">Amenities</Link>
          <Link to="/gallery">Gallery</Link>
        </div>
        <div>
          <h3>PLAN YOUR STAY</h3>
          <Link to="/book">Request a booking</Link>
          <Link to="/contact?booking=existing">Manage a booking</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/faq">Frequently asked questions</Link>
          <Link to="/privacy">Privacy information</Link>
          <Link to="/terms">Terms & conditions</Link>
        </div>
        <div>
          <h3>FIND US</h3>
          <p>{hotel.address}</p>
          <a href={hotel.phoneHref}>{hotel.phone}</a>
          <a href={`mailto:${hotel.email}`}>{hotel.email}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Shri Hari Ram Dham. All rights reserved.</span>
        <span>Made for meaningful journeys.</span>
      </div>
    </footer>
  )
}

export function FloatingContactActions({ room }: { room?: Room }) {
  return (
    <a
      className="floating-contact"
      href={room ? askAbout(room) : hotel.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Enquire on WhatsApp"
    >
      <MessageCircle size={19} />
      <span>LET’S TALK</span>
    </a>
  )
}

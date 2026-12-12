import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { hotel } from '../data/hotel'

const links = [['Home', '/'], ['About', '/about'], ['Rooms & Suites', '/rooms'], ['Amenities', '/amenities'], ['Gallery', '/gallery'], ['Contact', '/contact']]

export function Brand({ light = false }: { light?: boolean }) {
  return <Link className={`brand ${light ? 'brand-light' : ''}`} to="/" aria-label="Shri Hari Ram Dham home"><span className="brand-symbol" aria-hidden="true"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-08%20at%2011.51.56%20PM-Photoroom-BKxYhFwREGZ6iJHKFyy3iSErdCUo3S.png" alt="" width="48" height="48" /></span><span className="brand-copy"><strong>SHRI HARI RAM DHAM</strong><small>VRINDAVAN</small></span></Link>
}

export function Header() {
  const [open, setOpen] = useState(false)
  return <><div className="announcement"><span>A peaceful stay in the heart of Vrindavan</span><a href={hotel.phoneHref}><Phone size={13} /> {hotel.phone}</a></div><header className="site-header"><div className="nav-inner"><Brand /><nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <NavLink key={href} to={href} end={href === '/'}>{label}</NavLink>)}</nav><Link className="nav-enquire" to="/contact">ENQUIRE NOW <ArrowUpRight size={15} /></Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button></div>{open && <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <NavLink key={href} onClick={() => setOpen(false)} to={href}>{label}</NavLink>)}<Link onClick={() => setOpen(false)} to="/contact" className="button button-dark">Enquire now <ArrowUpRight size={16} /></Link></nav>}</header></>
}

export function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div><Brand light /><p>A quiet pause for your journey to the sacred city of Vrindavan.</p><a className="footer-link" href={hotel.whatsapp} target="_blank" rel="noreferrer">Talk to us on WhatsApp <ArrowUpRight size={15} /></a></div><div><h3>EXPLORE</h3><Link to="/about">Our story</Link><Link to="/rooms">Rooms & suites</Link><Link to="/amenities">Amenities</Link><Link to="/gallery">Gallery</Link></div><div><h3>PLAN YOUR STAY</h3><Link to="/contact">Enquire now</Link><Link to="/faq">Frequently asked questions</Link><Link to="/privacy">Privacy information</Link><Link to="/terms">Terms & conditions</Link></div><div><h3>FIND US</h3><p>{hotel.address}</p><a href={hotel.phoneHref}>{hotel.phone}</a><a href={`mailto:${hotel.email}`}>{hotel.email}</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Shri Hari Ram Dham. All rights reserved.</span><span>Made for meaningful journeys.</span></div></footer>
}

export function FloatingContactActions() { return <a className="floating-contact" href={hotel.whatsapp} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"><MessageCircle size={18} aria-hidden="true" /><span>LET’S TALK</span></a> }

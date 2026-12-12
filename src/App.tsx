import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Route, Routes, useLocation } from 'react-router-dom'
import { FloatingContactActions, Footer, Header } from './components/Layout'
import { hotel } from './data/hotel'
import Home from './pages/Home'
import { About, Amenities, Contact, FAQ, Gallery, Legal, NotFound, RoomDetail, Rooms } from './pages/Pages'

const titles: Record<string, string> = { '/': 'A peaceful stay in Vrindavan', '/about': 'About us', '/rooms': 'Rooms & suites', '/amenities': 'Amenities', '/gallery': 'Gallery', '/contact': 'Contact & enquiries', '/faq': 'Frequently asked questions', '/privacy': 'Privacy information', '/terms': 'Terms & conditions' }
export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  const title = `${titles[pathname] || 'Your stay'} | ${hotel.name}`
  return <><Helmet><title>{title}</title><meta name="description" content={`Discover ${hotel.name} in Vrindavan. Contact our team for room details and stay enquiries.`} /><meta property="og:title" content={title} /><meta property="og:description" content="A peaceful stay in Vrindavan. Contact us to plan your visit." /><meta property="og:type" content="website" />{hotel.siteUrl && <link rel="canonical" href={`${hotel.siteUrl}${pathname}`} />}<script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'Hotel', name: hotel.name, telephone: '+916396147954', email: hotel.email, address: { '@type': 'PostalAddress', streetAddress: 'Shyam Vatika, Kaimarvan, Sheetal Chhaya, Near Parikrama Marg', addressLocality: 'Vrindavan', addressRegion: 'Uttar Pradesh', postalCode: '281121', addressCountry: 'IN' } })}</script></Helmet><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content"><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/rooms" element={<Rooms />} /><Route path="/rooms/:slug" element={<RoomDetail />} /><Route path="/amenities" element={<Amenities />} /><Route path="/gallery" element={<Gallery />} /><Route path="/contact" element={<Contact />} /><Route path="/faq" element={<FAQ />} /><Route path="/privacy" element={<Legal type="privacy" />} /><Route path="/terms" element={<Legal type="terms" />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /><FloatingContactActions /></>
}

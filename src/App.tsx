import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { FloatingContactActions, Footer, Header } from './components/Layout'
import { hotel, rooms, inventory } from './data/hotel'
import Home from './pages/Home'
import { Rooms, RoomDetail } from './pages/Rooms'
import Booking from './pages/Booking'
import { About, Amenities, Contact, FAQ, Gallery, Legal, NotFound } from './pages/Pages'

const titles: Record<string, string> = {
  '/': 'A peaceful stay in Vrindavan',
  '/about': 'About us',
  '/rooms': 'Premium rooms & group stays',
  '/book': 'Plan your stay',
  '/amenities': 'Amenities',
  '/gallery': 'Gallery',
  '/contact': 'Contact & enquiries',
  '/faq': 'Frequently asked questions',
  '/privacy': 'Privacy information',
  '/terms': 'Terms & conditions',
}
export default function App() {
  const { pathname, search } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const room = rooms.find(({ slug }) => path === `/rooms/${slug}`)
  const title = `${titles[path] ?? room?.name ?? 'Page not found'} | ${hotel.name}`
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  useEffect(() => {
    document.title = title
  }, [title])
  return (
    <>
      <meta property="og:title" content={title} />
      <meta
        property="og:description"
        content="A peaceful stay in Vrindavan. Contact us to plan your visit."
      />
      <meta property="og:type" content="website" />
      {hotel.siteUrl && <link rel="canonical" href={`${hotel.siteUrl}${pathname}`} />}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Hotel',
          name: hotel.name,
          logo: hotel.siteUrl ? new URL(hotel.logo, hotel.siteUrl).href : hotel.logo,
          telephone: hotel.phoneHref.slice(4),
          numberOfRooms: inventory,
          containsPlace: rooms.map((r) => ({
            '@type': 'HotelRoom',
            name: r.name,
            description: r.description,
          })),
          email: hotel.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Shyam Vatika, Kaimarvan, Sheetal Chhaya, Near Parikrama Marg',
            addressLocality: 'Vrindavan',
            addressRegion: 'Uttar Pradesh',
            postalCode: '281121',
            addressCountry: 'IN',
          },
        })}
      </script>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header key={pathname} room={room} />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/rooms/:slug" element={<RoomDetail />} />
          <Route path="/book" element={<Booking key={search} />} />
          <Route path="/amenities" element={<Amenities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {path !== '/book' && <FloatingContactActions room={room} />}
    </>
  )
}

import { Link } from 'react-router-dom'
import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import MapPin from 'lucide-react/icons/map-pin'
import Phone from 'lucide-react/icons/phone'
import { DepthCard } from './DepthCard'
import { HotelLogo } from './Layout'
import { faqs, hotel } from '../data/hotel'

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  )
}
export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text: string
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}
export function LocationSection() {
  return (
    <section className="section location-section">
      <div className="container location-grid">
        <div>
          <Eyebrow>FIND YOUR WAY</Eyebrow>
          <h2>
            In the heart of <em>Vrindavan.</em>
          </h2>
          <p>Let the journey bring you closer to the places and moments that matter.</p>
          <div className="address-row">
            <MapPin size={22} />
            <span>{hotel.address}</span>
          </div>
          <a className="text-link" href={hotel.maps} target="_blank" rel="noreferrer">
            GET DIRECTIONS <ArrowUpRight size={17} />
          </a>
        </div>
        <DepthCard className="location-art">
          <HotelLogo className="location-logo" size={72} />
          <span>VRINDAVAN, UTTAR PRADESH</span>
          <strong>
            A little closer
            <br />
            <em>to the divine.</em>
          </strong>
          <small>{hotel.name}</small>
        </DepthCard>
      </div>
    </section>
  )
}
export function EnquiryBanner() {
  return (
    <section className="enquiry-banner">
      <div className="container banner-inner">
        <div>
          <Eyebrow>WE LOOK FORWARD TO WELCOMING YOU</Eyebrow>
          <h2>
            Your Vrindavan journey <em>begins here.</em>
          </h2>
          <p>Have a question? We are just a message away.</p>
        </div>
        <div className="banner-actions">
          <Link className="button button-light" to="/book">
            <span>PLAN YOUR STAY</span> <ArrowUpRight size={16} />
          </Link>
          <a href={hotel.phoneHref}>
            <Phone size={16} /> {hotel.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
export function FAQList({ limit }: { limit?: number }) {
  return (
    <div className="faq-list">
      {faqs.slice(0, limit).map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  )
}

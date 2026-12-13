import { Link, useSearchParams } from 'react-router-dom'
import ArrowRight from 'lucide-react/icons/arrow-right'
import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import Mail from 'lucide-react/icons/mail'
import MapPin from 'lucide-react/icons/map-pin'
import Phone from 'lucide-react/icons/phone'
import { DepthCard } from '../components/DepthCard'
import { EnquiryForm } from '../components/EnquiryForm'
import { EnquiryBanner, Eyebrow, FAQList, LocationSection, PageHero } from '../components/Sections'
import { hotel, requests, rooms } from '../data/hotel'

export function About() {
  return (
    <>
      <PageHero
        eyebrow="OUR STORY"
        title="A place to pause, in a city that moves the soul."
        text="A warm welcome awaits in the sacred city of Vrindavan."
      />
      <section className="section">
        <div className="container editorial-grid">
          <DepthCard className="editorial-image">
            <img
              src="/images/vrindavan-inspired.png"
              alt="Illustrative heritage courtyard, not a photograph of the property"
            />
            <span className="image-credit">ILLUSTRATIVE IMAGE</span>
          </DepthCard>
          <div>
            <Eyebrow>THE SPIRIT OF VRINDAVAN</Eyebrow>
            <h2>
              Come as you are.
              <br />
              <em>Stay a little closer.</em>
            </h2>
            <p>
              Vrindavan is a place of devotion, discovery and connection. Shri Hari Ram Dham is here
              to be a part of your journey through this remarkable city.
            </p>
            <p>
              We believe the most memorable journeys begin with a simple welcome and a conversation.
              Get in touch with us to learn more about the property and plan a stay that feels right
              for you.
            </p>
            <Link className="text-link" to="/contact">
              SPEAK WITH US <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <LocationSection />
      <EnquiryBanner />
    </>
  )
}
export function Amenities() {
  return (
    <>
      <PageHero
        eyebrow="AMENITIES"
        title="Plan a comfortable stay."
        text="Parking is available at Shri Hari Ram Dham. Share your room and travel needs before arrival."
      />
      <section className="section">
        <div className="container amenity-grid">
          <div>
            <Eyebrow>GETTING HERE</Eyebrow>
            <h2>
              Arriving <em>by road?</em>
            </h2>
            <p>
              Find us near Parikrama Marg. Include the number and type of vehicles in your enquiry
              so we can check parking space for your group.
            </p>
            <a href={hotel.maps} target="_blank" rel="noreferrer" className="text-link">
              GET DIRECTIONS <MapPin size={16} />
            </a>
          </div>
          <div>
            <Eyebrow>ROOM PREFERENCES</Eyebrow>
            <h2>
              What do you <em>need?</em>
            </h2>
            <p>
              Choose your preferences when you plan your stay. The hotel will confirm availability
              and any extra costs before you book.
            </p>
            <ul>
              {requests.map((request) => (
                <li key={request}>{request}</li>
              ))}
            </ul>
            <Link to="/book" className="button button-dark">
              <span>PLAN YOUR STAY</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
export function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="GALLERY"
        title="A sense of place."
        text="These images illustrate the style of a stay in Vrindavan. Please ask us for current photographs of the property."
      />
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {rooms.map((room) => (
              <DepthCard key={room.slug} as="figure">
                <Link to={`/rooms/${room.slug}`}>
                  <img src={room.image} alt={room.alt} />
                  <figcaption>
                    {room.name} · Illustrative photo <ArrowRight size={16} />
                  </figcaption>
                </Link>
              </DepthCard>
            ))}
            <DepthCard as="figure">
              <img
                loading="lazy"
                src="/images/vrindavan-inspired.png"
                alt="Illustrative heritage courtyard inspired by north Indian architecture"
              />
              <figcaption>Vrindavan courtyard · Illustration</figcaption>
            </DepthCard>
            <DepthCard as="figure">
              <img
                loading="lazy"
                src="/images/room-inspired.png"
                alt="Illustrative guest room interior"
              />
              <figcaption>Guest room interior · Illustration</figcaption>
            </DepthCard>
          </div>
        </div>
      </section>
      <EnquiryBanner />
    </>
  )
}
export function Contact() {
  const [params] = useSearchParams()
  const existing = params.get('booking') === 'existing'
  return (
    <>
      <PageHero
        eyebrow="WE ARE HERE TO HELP"
        title={existing ? 'Manage your booking.' : 'Let’s plan your visit.'}
        text={
          existing
            ? 'Call us or ask about a change or cancellation on WhatsApp.'
            : 'Tell us a little about your journey and we’ll be happy to help.'
        }
      />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-copy">
            <Eyebrow>GET IN TOUCH</Eyebrow>
            <h2>
              {existing ? (
                <>
                  A change <em>of plans?</em>
                </>
              ) : (
                <>
                  A conversation is a <em>lovely place to start.</em>
                </>
              )}
            </h2>
            <p>
              {existing
                ? 'Have your original dates or booking reference handy. For same-day changes, please call us directly.'
                : 'For room details, current rates, facilities or any other questions, reach out to us directly.'}
            </p>
            <div className="contact-method">
              <Phone size={19} />
              <div>
                <strong>CALL OR WHATSAPP</strong>
                <a href={hotel.phoneHref}>{hotel.phone}</a>
                <a href={hotel.whatsapp} target="_blank" rel="noreferrer">
                  Message on WhatsApp <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="contact-method">
              <Mail size={19} />
              <div>
                <strong>EMAIL US</strong>
                <a href={`mailto:${hotel.email}`}>{hotel.email}</a>
              </div>
            </div>
            <div className="contact-method">
              <MapPin size={19} />
              <div>
                <strong>FIND US</strong>
                <p>{hotel.address}</p>
                <a href={hotel.maps} target="_blank" rel="noreferrer">
                  Get directions <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
          <div className="form-card">
            <h2>
              {existing ? (
                <>
                  Your <em>reservation.</em>
                </>
              ) : (
                <>
                  Enquire about <em>your stay.</em>
                </>
              )}
            </h2>
            <p>
              {existing ? (
                <>
                  We’ll confirm any charges and terms before changing your stay. For other
                  questions,{' '}
                  <Link className="booking-inline" to="/contact">
                    send a general enquiry
                  </Link>
                  .
                </>
              ) : (
                <>
                  You can also{' '}
                  <Link className="booking-inline" to="/book">
                    plan a new stay
                  </Link>{' '}
                  or{' '}
                  <Link className="booking-inline" to="/contact?booking=existing">
                    manage an existing booking
                  </Link>
                  .
                </>
              )}
            </p>
            <EnquiryForm key={String(existing)} existing={existing} />
          </div>
        </div>
      </section>
    </>
  )
}
export function FAQ() {
  return (
    <>
      <PageHero
        eyebrow="GOOD TO KNOW"
        title="Questions, answered."
        text="A little helpful information for planning your visit."
      />
      <section className="section">
        <div className="container faq-grid">
          <div>
            <Eyebrow>YOUR VISIT</Eyebrow>
            <h2>
              Here to <em>help.</em>
            </h2>
            <p>Still have a question? We would love to hear from you.</p>
            <Link className="text-link" to="/contact">
              CONTACT US <ArrowRight size={17} />
            </Link>
          </div>
          <FAQList />
        </div>
      </section>
      <EnquiryBanner />
    </>
  )
}
export function Legal({ type }: { type: 'privacy' | 'terms' }) {
  return (
    <>
      <PageHero
        eyebrow="INFORMATION"
        title={type === 'privacy' ? 'Privacy information.' : 'Terms & conditions.'}
        text="Please contact the property for the latest information."
      />
      <section className="section">
        <div className="container narrow-content">
          <h2>{type === 'privacy' ? 'About your enquiry.' : 'Before you book.'}</h2>
          <p>
            {type === 'privacy'
              ? 'This website opens your enquiry in WhatsApp. You choose whether to send it. Please contact the property for its full privacy policy and information about how enquiry details are handled.'
              : 'A website enquiry is not a confirmed reservation. Please contact the property for its current booking, cancellation, refund and other applicable terms before confirming a stay.'}
          </p>
          <Link className="text-link" to="/contact">
            CONTACT THE PROPERTY <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  )
}
export function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="PAGE NOT FOUND"
        title="Let’s find your way back."
        text="The page you are looking for is not available."
      />
      <section className="section">
        <div className="container">
          <Link className="button button-dark" to="/">
            RETURN HOME <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  )
}

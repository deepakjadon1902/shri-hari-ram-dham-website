import { Link } from 'react-router-dom'
import ArrowDown from 'lucide-react/icons/arrow-down'
import ArrowRight from 'lucide-react/icons/arrow-right'
import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import { RoomPreview, StaySearch } from './Rooms'
import MapPin from 'lucide-react/icons/map-pin'
import Phone from 'lucide-react/icons/phone'
import { EnquiryBanner, Eyebrow, FAQList, LocationSection } from '../components/Sections'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-kicker">
              <span /> WELCOME TO SHRI HARI RAM DHAM
            </div>
            <h1>
              A little closer
              <br />
              to <em>the divine.</em>
            </h1>
            <p>
              Find a moment of stillness, a feeling of belonging, and a warm welcome in the sacred
              heart of Vrindavan.
            </p>
            <div className="hero-actions">
              <Link className="button button-gold" to="/rooms">
                <span>EXPLORE OUR ROOMS</span> <ArrowUpRight size={16} />
              </Link>
              <Link className="hero-link" to="/book">
                <span>PLAN YOUR STAY</span> <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="hero-bottom">
            <span>
              <MapPin size={15} /> VRINDAVAN, UTTAR PRADESH
            </span>
            <span>ILLUSTRATIVE IMAGE · NOT THE PROPERTY</span>
            <a href="#welcome">
              SCROLL TO DISCOVER <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </section>
      <div className="quick-wrap">
        <div className="container">
          <StaySearch />
        </div>
      </div>
      <section className="section welcome" id="welcome">
        <div className="container welcome-grid">
          <div>
            <Eyebrow>WELCOME TO VRINDAVAN</Eyebrow>
            <h2>
              Some places make you
              <br />
              <em>feel a little closer.</em>
            </h2>
          </div>
          <div>
            <p>
              In a city where every path has a story and every moment invites reflection, Shri Hari
              Ram Dham welcomes you to slow down and simply be.
            </p>
            <p>
              Whether your journey brings you here in devotion, discovery or togetherness, we are
              here to help you make it a meaningful one.
            </p>
            <Link className="text-link" to="/about">
              DISCOVER OUR STORY <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <RoomPreview />
      <section className="section promise-section">
        <div className="container promise-grid">
          <div>
            <Eyebrow>THOUGHTFULLY YOURS</Eyebrow>
            <h2>
              A stay that begins
              <br />
              with <em>care.</em>
            </h2>
            <p>
              From your first enquiry to the details of your visit, we are here to help you plan
              with confidence.
            </p>
            <Link className="text-link" to="/amenities">
              DISCOVER MORE <ArrowRight size={17} />
            </Link>
          </div>
          <div className="promise-list">
            <div>
              <span>✧</span>
              <div>
                <h3>A warm welcome</h3>
                <p>Reach out to us directly for a personal conversation about your stay.</p>
              </div>
            </div>
            <div>
              <MapPin size={26} />
              <div>
                <h3>Rooted in Vrindavan</h3>
                <p>Find us near Parikrama Marg in the sacred city of Vrindavan.</p>
              </div>
            </div>
            <div>
              <Phone size={25} />
              <div>
                <h3>Here to help</h3>
                <p>Questions about your visit? Our team is only a call or message away.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LocationSection />
      <section className="section faq-section">
        <div className="container faq-grid">
          <div>
            <Eyebrow>GOOD TO KNOW</Eyebrow>
            <h2>
              A few helpful <em>answers.</em>
            </h2>
            <p>Everything else is just a conversation away.</p>
            <Link className="text-link" to="/faq">
              VIEW ALL QUESTIONS <ArrowRight size={17} />
            </Link>
          </div>
          <FAQList limit={4} />
        </div>
      </section>
      <EnquiryBanner />
    </>
  )
}

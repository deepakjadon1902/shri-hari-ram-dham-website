import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { HomeHero } from '../components/HomeHero'
import { EnquiryBanner, Eyebrow, FAQList, LocationSection, Reveal, RoomPreview } from '../components/Sections'

export default function Home() {
  return <>
    <HomeHero />
    <section className="section welcome" id="welcome"><div className="container welcome-grid"><Reveal><Eyebrow>WELCOME TO VRINDAVAN</Eyebrow><h2>Some places make you<br /><em>feel a little closer.</em></h2></Reveal><Reveal><p>In a city where every path has a story and every moment invites reflection, Shri Hari Ram Dham welcomes you to slow down and simply be.</p><p>Whether your journey brings you here in devotion, discovery or togetherness, we are here to help you make it a meaningful one.</p><Link className="text-link" to="/about">DISCOVER OUR STORY <ArrowRight size={17} /></Link></Reveal></div></section>
    <RoomPreview />
    <section className="section promise-section"><div className="container promise-grid"><div><Eyebrow>THOUGHTFULLY YOURS</Eyebrow><h2>A stay that begins<br />with <em>care.</em></h2><p>From your first enquiry to the details of your visit, we are here to help you plan with confidence.</p><Link className="text-link" to="/amenities">DISCOVER MORE <ArrowRight size={17} /></Link></div><div className="promise-list"><div><span aria-hidden="true">✧</span><div><h3>A warm welcome</h3><p>Reach out to us directly for a personal conversation about your stay.</p></div></div><div><MapPin size={26} /><div><h3>Rooted in Vrindavan</h3><p>Find us near Parikrama Marg in the sacred city of Vrindavan.</p></div></div><div><Phone size={25} /><div><h3>Here to help</h3><p>Questions about your visit? Our team is only a call or message away.</p></div></div></div></div></section>
    <section className="section home-gallery"><div className="container"><div className="section-head"><div><Eyebrow>A GLIMPSE OF THE JOURNEY</Eyebrow><h2>Inspired by <em>Vrindavan.</em></h2></div><Link className="text-link" to="/gallery">VIEW THE GALLERY <ArrowRight size={17} /></Link></div><div className="home-gallery-images"><div><img src="/images/vrindavan-inspired.png" alt="Illustrative courtyard inspired by north Indian architecture" loading="lazy" /><span className="image-credit">ILLUSTRATIVE IMAGE</span></div><div><img src="/images/room-inspired.png" alt="Illustrative guest room interior" loading="lazy" /><span className="image-credit">ILLUSTRATIVE IMAGE</span></div></div><p className="gallery-note">Illustrative images, not photographs of the property. Property photos are coming soon.</p></div></section>
    <LocationSection />
    <section className="section faq-section"><div className="container faq-grid"><div><Eyebrow>GOOD TO KNOW</Eyebrow><h2>A few helpful <em>answers.</em></h2><p>Everything else is just a conversation away.</p><Link className="text-link" to="/faq">VIEW ALL QUESTIONS <ArrowRight size={17} /></Link></div><FAQList limit={4} /></div></section>
    <EnquiryBanner />
  </>
}

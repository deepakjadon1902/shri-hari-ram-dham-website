import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function HomeHero() {
  const reduceMotion = useReducedMotion()

  return <>
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-copy">
        <motion.div className="home-hero-content" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
          <span className="home-hero-kicker"><span /> A PLACE TO PAUSE IN VRINDAVAN</span>
          <h1 id="home-title">A little closer<br />to <em>what matters.</em></h1>
          <p>Come for the journey. Stay for the moments of peace, warmth and belonging along the way.</p>
          <div className="home-hero-actions">
            <Link className="button button-dark" to="/contact">PLAN YOUR STAY <ArrowUpRight size={17} /></Link>
            <Link className="home-hero-secondary" to="/rooms">EXPLORE ROOMS <ArrowRight size={17} /></Link>
          </div>
        </motion.div>
        <div className="home-hero-bottom"><span><MapPin size={15} /> VRINDAVAN, INDIA</span><a href="#welcome">SCROLL TO EXPLORE <ArrowDown size={15} /></a></div>
      </div>
      <div className="home-hero-visual">
        <img src="/images/vrindavan-inspired.png" alt="Illustrative courtyard inspired by North Indian architecture, not a photograph of the property" />
        <div className="home-hero-image-caption"><span>THE SPIRIT OF VRINDAVAN</span><span>ILLUSTRATIVE IMAGE</span></div>
      </div>
    </section>
    <section className="stay-intro" aria-label="Plan your visit">
      <div className="container stay-intro-inner">
        <div><span className="stay-intro-label">A MORE PERSONAL STAY</span><p>Every journey begins<br /><em>with a conversation.</em></p></div>
        <p className="stay-intro-description">Tell us about your visit and we’ll help you with room options, rates and the details that matter to you.</p>
        <Link className="stay-intro-link" to="/contact"><span>START AN ENQUIRY</span><span className="stay-intro-arrow"><ArrowUpRight size={19} /></span></Link>
      </div>
    </section>
  </>
}

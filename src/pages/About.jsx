import { FiHeart, FiAward, FiCoffee } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ScrollReveal from '../components/ScrollReveal'
import ArrowLink from '../components/ArrowLink'

export default function About() {
  return (
    <div className="page-shell about-page">
      <PageHero
        eyebrow="THE KAYMAK STORY"
        lines={[['BUILT ON'], [{ text: 'REAL INGREDIENTS.', className: 'title-accent' }]]}
        description="Good food, good company and a room that makes you want to stay a little longer."
        image="/images/atmosphere.jpg"
        index="04"
      />

      <section className="section-pad about-story-section">
        <div className="about-story-image"><img src="/images/interior.jpg" alt="Kaymak Cafe interior" loading="lazy" /></div>
        <div className="about-story-copy">
          <ScrollReveal>
            <span className="eyebrow">WHO WE ARE</span>
            <h2>FOOD MADE<br /><em>WITH INTENTION.</em></h2>
            <p>
              Kaymak Cafe began with a simple idea: take the humble burger seriously. Fresh produce, properly seared beef,
              buns toasted to order and sauces made in-house. No shortcuts, no shortcuts in taste.
            </p>
            <p>
              Our kitchen and dining room were designed for the same purpose — to make every visit feel like a small occasion.
            </p>
            <ArrowLink to="/menu" variant="line">SEE WHAT WE COOK</ArrowLink>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-pad quality-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><i /> FOOD QUALITY</span>
            <h2>THE DETAILS<br /><em>MAKE THE DIFFERENCE.</em></h2>
          </div>
        </div>
        <div className="value-grid">
          {[
            [FiAward, 'Proper beef', 'Smashed hot, seared hard and finished with cheese that actually melts.'],
            [FiHeart, 'Made fresh', 'Buns toasted to order, greens washed daily and sauces prepared in-house.'],
            [FiCoffee, 'Good atmosphere', 'Warm lighting, an open grill and a team that remembers your usual.'],
          ].map(([Icon, title, text], i) => (
            <ScrollReveal key={title} delay={i * 90}>
              <article className="value-card">
                <span className="value-number">0{i + 1}</span>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="about-atmosphere">
        <div className="about-atmosphere-media"><img src="/images/atmosphere.jpg" alt="Guests dining at Kaymak Cafe" loading="lazy" /></div>
        <div className="about-atmosphere-copy">
          <span className="eyebrow">THE ROOM</span>
          <h2>COME AS YOU ARE.<br /><em>STAY A WHILE.</em></h2>
          <Link to="/contact" className="section-link">FIND US ↗</Link>
        </div>
      </section>
    </div>
  )
}

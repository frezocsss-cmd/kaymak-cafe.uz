import { FiStar } from 'react-icons/fi'
import ScrollReveal from '../ScrollReveal'

const reviews = [
  {
    name: 'Aziz K.',
    role: 'Regular guest',
    text: 'The smash burger is genuinely one of the best I have had in Tashkent. Proper crust, proper cheese, proper everything.',
  },
  {
    name: 'Malika R.',
    role: 'Food lover',
    text: 'Everything arrived hot and beautifully plated. The truffle fries are dangerous — I ordered a second portion immediately.',
  },
  {
    name: 'Doston T.',
    role: 'Night shift regular',
    text: 'Great atmosphere, friendly team and a burger that actually looks like the photos. That rare place that delivers.',
  },
]

export default function Reviews() {
  return (
    <section className="section-pad reviews" id="reviews">
      <div className="section-heading">
        <span className="eyebrow"><i /> 04 / GUEST REVIEWS</span>
        <h2>WORDS FROM<br /><em>THE TABLE.</em></h2>
      </div>
      <div className="review-grid">
        {reviews.map((review, i) => (
          <ScrollReveal key={review.name} delay={i * 90}>
            <article className="review-card">
              <div className="review-stars">{Array.from({ length: 5 }, (_, s) => <FiStar key={s} />)}</div>
              <p>“{review.text}”</p>
              <div className="review-author"><strong>{review.name}</strong><span>{review.role}</span></div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

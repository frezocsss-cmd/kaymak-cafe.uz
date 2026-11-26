import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import ArrowLink from '../components/ArrowLink'

export default function Contact() {
  return (
    <div className="page-shell contact-page">
      <PageHero
        eyebrow="COME SAY HELLO"
        lines={[['FIND US'], [{ text: 'AT KAYMAK.', className: 'title-accent' }]]}
        description="Address, hours and a direct line — everything you need before you arrive."
        image="/images/interior.jpg"
        index="05"
      />

      <section className="section-pad contact-layout">
        <div className="contact-details">
          <div><FiMapPin /><span className="eyebrow">ADDRESS</span><h3>Toshkent viloyati, O‘zbekiston</h3><p>Google Maps location: 69WC+FJ, Toshkent, O‘zbekiston. Please confirm the exact entrance by phone.</p></div>
          <div><FiPhone /><span className="eyebrow">PHONE</span><h3><a href="tel:+998919470183">+998 91 947 01 83</a></h3><p>Call us and we’ll be happy to help.</p></div>
          <div><FiClock /><span className="eyebrow">WORKING HOURS</span><h3>24 hours, every day*</h3><p>*As listed on our Google profile — please check before visiting.</p></div>
          <ArrowLink href="https://www.google.com/maps/search/?api=1&query=69WC%2BFJ%20Tashkent%20Uzbekistan" variant="solid">OPEN IN GOOGLE MAPS</ArrowLink>
        </div>

        <div className="contact-right">
          <ContactForm />
          <div className="map-frame">
            <iframe
              title="Kaymak Cafe location"
              src="https://maps.google.com/maps?q=69WC%2BFJ%20Tashkent%20Uzbekistan&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

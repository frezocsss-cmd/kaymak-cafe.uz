import PageHero from '../components/PageHero'
import BookingForm from '../components/BookingForm'
import ArrowLink from '../components/ArrowLink'

export default function Booking() {
  return (
    <div className="page-shell booking-page">
      <PageHero
        eyebrow="RESERVE YOUR MOMENT"
        lines={[['YOUR TABLE'], [{ text: 'IS WAITING.', className: 'title-accent' }]]}
        description="Fill in the details and we’ll confirm your reservation on WhatsApp."
        image="/images/interior.jpg"
        index="03"
      />

      <section className="section-pad booking-layout">
        <div className="booking-aside">
          <span className="eyebrow">A LITTLE NOTE</span>
          <h2>The best moments start around one table.</h2>
          <p>Tell us when you’re coming and how many you are. Our team will confirm availability and take care of the rest.</p>
          <div className="booking-contact"><span>PHONE</span><a href="tel:+998919470183">+998 91 947 01 83</a></div>
          <div className="booking-contact"><span>WORKING HOURS</span><b>24/7 — please confirm by phone</b></div>
          <ArrowLink href="https://wa.me/998919470183" variant="ghost" className="booking-whatsapp">MESSAGE US ON WHATSAPP</ArrowLink>
        </div>
        <BookingForm />
      </section>
    </div>
  )
}

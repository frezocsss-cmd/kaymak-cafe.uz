import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'
import { getProduct } from '../data/products'

const PHONE = '998919470183'
const today = () => new Date().toISOString().split('T')[0]

export default function BookingForm() {
  const [params] = useSearchParams()
  const product = getProduct(params.get('item') || '')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: '2',
    note: product ? `Bron: ${product.name}` : '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const minDate = useMemo(() => today(), [])
  const update = e => {
    setForm(current => ({ ...current, [e.target.name]: e.target.value }))
    setErrors(current => ({ ...current, [e.target.name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Ismni kiriting.'
    if (!/^[+\d][\d\s()-]{8,}$/.test(form.phone.trim())) next.phone = 'To‘g‘ri telefon raqamini kiriting.'
    if (!form.date || form.date < minDate) next.date = 'Bugun yoki keyingi sanani tanlang.'
    if (!form.time) next.time = 'Vaqtni tanlang.'
    if (!form.guests) next.guests = 'Mehmonlar sonini tanlang.'
    return next
  }

  const submit = e => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) return

    setSubmitting(true)
    const message = [
      'Kaymak Cafe — stol bron qilish',
      `Ism: ${form.name}`,
      `Telefon: ${form.phone}`,
      `Sana: ${form.date}`,
      `Vaqt: ${form.time}`,
      `Mehmonlar: ${form.guests}`,
      `Izoh: ${form.note || 'Yo‘q'}`,
    ].map(encodeURIComponent).join('%0A')

    window.open(`https://wa.me/${PHONE}?text=${message}`, '_blank', 'noopener,noreferrer')
    window.setTimeout(() => {
      setSubmitting(false)
      setSent(true)
    }, 450)
  }

  return (
    <form className="booking-form" onSubmit={submit} noValidate>
      <div className="form-title"><span>01 / YOUR DETAILS</span><h2>Bron ma’lumotlari</h2></div>

      <div className="form-grid">
        <label className={errors.name ? 'has-error' : ''}>
          Ismingiz
          <input name="name" value={form.name} onChange={update} placeholder="Ism familiya" autoComplete="name" />
          {errors.name && <small className="field-error">{errors.name}</small>}
        </label>
        <label className={errors.phone ? 'has-error' : ''}>
          Telefon raqamingiz
          <input name="phone" value={form.phone} onChange={update} placeholder="+998 90 123 45 67" type="tel" autoComplete="tel" />
          {errors.phone && <small className="field-error">{errors.phone}</small>}
        </label>
        <label className={errors.date ? 'has-error' : ''}>
          Sana
          <input name="date" value={form.date} onChange={update} type="date" min={minDate} />
          {errors.date && <small className="field-error">{errors.date}</small>}
        </label>
        <label>
          Vaqt
          <select name="time" value={form.time} onChange={update}>
            {['12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'].map(t => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>
          Mehmonlar soni
          <select name="guests" value={form.guests} onChange={update}>
            {Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1} kishi</option>)}
          </select>
        </label>
        <label className="full-field">
          Qo‘shimcha izoh
          <textarea name="note" value={form.note} onChange={update} placeholder="Maxsus istaklaringiz (ixtiyoriy)" rows="3" />
        </label>
      </div>

      <button className="arrow-link solid form-submit" type="submit" disabled={submitting}>
        <span className="arrow-link-label">{submitting ? 'YUBORILMOQDA...' : 'WHATSAPP ORQALI YUBORISH'}</span>
        <span className="arrow-link-icon">↗</span>
      </button>

      {sent && <p className="form-success"><FiCheckCircle /> WhatsApp oynasi ochildi. Xabarni yuborib, bronni tasdiqlang.</p>}
      <small>Bron so‘rovi yuborilgandan keyin restoran tasdig‘i talab qilinadi.</small>
    </form>
  )
}

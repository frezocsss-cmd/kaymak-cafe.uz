import { useState } from 'react'
import { FiCheckCircle } from 'react-icons/fi'

const PHONE = '998919470183'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const update = e => {
    setForm(current => ({ ...current, [e.target.name]: e.target.value }))
    setErrors(current => ({ ...current, [e.target.name]: '' }))
  }

  const submit = e => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Ismni kiriting.'
    if (!/^[+\d][\d\s()-]{8,}$/.test(form.phone.trim())) next.phone = 'To‘g‘ri telefon raqamini kiriting.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'To‘g‘ri e-pochta kiriting.'
    if (form.message.trim().length < 8) next.message = 'Xabaringizni yozing.'
    setErrors(next)
    if (Object.keys(next).length) return

    setSubmitting(true)
    const text = [
      'Kaymak Cafe — aloqa xabari',
      `Ism: ${form.name}`,
      `Telefon: ${form.phone}`,
      `E-pochta: ${form.email}`,
      `Xabar: ${form.message}`,
    ].map(encodeURIComponent).join('%0A')

    window.open(`https://wa.me/${PHONE}?text=${text}`, '_blank', 'noopener,noreferrer')
    window.setTimeout(() => {
      setSubmitting(false)
      setSent(true)
    }, 450)
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-title"><span>02 / SEND A MESSAGE</span><h2>Bizga yozing</h2></div>
      <div className="form-grid">
        <label className={errors.name ? 'has-error' : ''}>
          Ismingiz
          <input name="name" value={form.name} onChange={update} placeholder="Ism familiya" autoComplete="name" />
          {errors.name && <small className="field-error">{errors.name}</small>}
        </label>
        <label className={errors.phone ? 'has-error' : ''}>
          Telefon
          <input name="phone" value={form.phone} onChange={update} placeholder="+998 90 123 45 67" type="tel" autoComplete="tel" />
          {errors.phone && <small className="field-error">{errors.phone}</small>}
        </label>
        <label className={`full-field ${errors.email ? 'has-error' : ''}`}>
          E-pochta
          <input name="email" value={form.email} onChange={update} placeholder="you@example.com" type="email" autoComplete="email" />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>
        <label className={`full-field ${errors.message ? 'has-error' : ''}`}>
          Xabar
          <textarea name="message" value={form.message} onChange={update} placeholder="Savol yoki taklifingiz..." rows="4" />
          {errors.message && <small className="field-error">{errors.message}</small>}
        </label>
      </div>
      <button className="arrow-link solid form-submit" type="submit" disabled={submitting}>
        <span className="arrow-link-label">{submitting ? 'YUBORILMOQDA...' : 'WHATSAPP ORQALI YUBORISH'}</span>
        <span className="arrow-link-icon">↗</span>
      </button>
      {sent && <p className="form-success"><FiCheckCircle /> Xabar WhatsApp orqali yuborildi.</p>}
    </form>
  )
}

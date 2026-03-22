import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const INIT = { name: '', email: '', phone: '', subject: '', message: '' }

export default function Contact() {
  const { ref, visible } = useInView()
  const [form, setForm] = useState(INIT)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    if (errors[k]) setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const submit = ev => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSent(true)
    setTimeout(() => { setSent(false); setForm(INIT) }, 4000)
  }

  const input = 'w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-navy bg-white outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition-all placeholder:text-slate/40'
  const errCls = 'border-red-400 focus:border-red-400 focus:ring-red-100'

  return (
    <section id="contact" ref={ref} className="py-20 px-5 md:px-10 bg-offwhite">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className={`mb-12 transition-all duration-700
          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Get In Touch</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-2">Contact & Support</h2>
          <p className="text-slate text-sm max-w-lg">
            Have questions about listing your property or finding your next home? Our team is ready to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Contact info */}
          <div className={`space-y-5 transition-all duration-700 delay-100
            ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>

            {[
              { icon: 'fa-solid fa-location-dot', label: 'Office Address', value: '8F Robinsons Cybergate Tower, EDSA, Mandaluyong City, Metro Manila' },
              { icon: 'fa-solid fa-phone', label: 'Phone', value: '+63 2 8555 7890\n+63 917 800 1234' },
              { icon: 'fa-regular fa-envelope', label: 'Email', value: 'hello@estatepro.ph\nsupport@estatepro.ph' },
              { icon: 'fa-regular fa-clock', label: 'Office Hours', value: 'Mon – Fri: 8AM – 6PM\nSat: 9AM – 3PM' },
            ].map(item => (
              <div key={item.label} className="flex gap-4 bg-white rounded-sm p-5 border border-gray-100 shadow-card">
                <div className="w-10 h-10 bg-navy/5 rounded-sm flex items-center justify-center flex-shrink-0">
                  <i className={`${item.icon} text-navy text-sm`} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-navy uppercase tracking-wide mb-1">{item.label}</div>
                  <div className="text-sm text-slate leading-relaxed whitespace-pre-line">{item.value}</div>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="flex gap-3 pt-2">
              {[
                { icon: 'fa-brands fa-facebook-f', href: '#' },
                { icon: 'fa-brands fa-instagram', href: '#' },
                { icon: 'fa-brands fa-linkedin-in', href: '#' },
                { icon: 'fa-brands fa-twitter', href: '#' },
              ].map(s => (
                <a key={s.icon} href={s.href}
                  className="w-10 h-10 border border-gray-200 rounded-sm flex items-center justify-center
                    text-slate hover:bg-navy hover:text-white hover:border-navy transition-all text-sm">
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className={`lg:col-span-2 transition-all duration-700 delay-200
            ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>

            {sent ? (
              <div className="bg-green-50 border border-green-200 rounded-sm p-10 text-center h-full flex flex-col items-center justify-center animate-fade-in">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <i className="fa-solid fa-check text-green-600 text-xl" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy mb-2">Message Sent!</h3>
                <p className="text-slate text-sm">Thank you, {form.name}. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="bg-white rounded-sm shadow-card p-6 md:p-8 space-y-5">
                <h3 className="font-display font-semibold text-navy text-lg pb-4 border-b border-gray-100">
                  Send Us a Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input value={form.name} onChange={e => set('name', e.target.value)}
                      placeholder="Your full name"
                      className={`${input} ${errors.name ? errCls : ''}`} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input value={form.email} onChange={e => set('email', e.target.value)}
                      type="email" placeholder="your@email.com"
                      className={`${input} ${errors.email ? errCls : ''}`} />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">Phone</label>
                    <input value={form.phone} onChange={e => set('phone', e.target.value)}
                      type="tel" placeholder="+63 9XX XXX XXXX" className={input} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">Subject</label>
                    <select value={form.subject} onChange={e => set('subject', e.target.value)} className={input}>
                      <option value="">Select topic</option>
                      <option>Property Listing Inquiry</option>
                      <option>Buying a Property</option>
                      <option>Technical Support</option>
                      <option>Partnership & Agents</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea value={form.message} onChange={e => set('message', e.target.value)}
                    rows={5} placeholder="How can we help you?"
                    className={`${input} resize-none ${errors.message ? errCls : ''}`} />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                <button type="submit"
                  className="w-full bg-navy text-white py-4 font-semibold text-sm tracking-wide
                    hover:bg-navy-light transition-colors rounded-sm flex items-center justify-center gap-2">
                  <i className="fa-solid fa-paper-plane text-xs" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

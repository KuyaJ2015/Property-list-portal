import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const INIT = {
  type: '', title: '', location: '', price: '', size: '',
  beds: '', baths: '', description: '', photo: null,
  agentName: '', agentEmail: '', agentPhone: '',
}

const FIELD = (label, name, type = 'text', placeholder = '') => ({ label, name, type, placeholder })

export default function PropertyForm({ onSubmit }) {
  const [form, setForm] = useState(INIT)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [preview, setPreview] = useState(null)
  const { ref, visible } = useInView()

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    if (errors[k]) setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.type)         e.type = 'Select a property type'
    if (!form.title.trim()) e.title = 'Property title is required'
    if (!form.location.trim()) e.location = 'Location is required'
    if (!form.price || isNaN(form.price) || +form.price <= 0) e.price = 'Enter a valid price'
    if (!form.size  || isNaN(form.size)  || +form.size  <= 0) e.size  = 'Enter a valid size'
    if (!form.agentName.trim())  e.agentName  = 'Your name is required'
    if (!form.agentEmail.trim() || !/\S+@\S+\.\S+/.test(form.agentEmail)) e.agentEmail = 'Valid email required'
    if (!form.agentPhone.trim()) e.agentPhone = 'Phone number is required'
    return e
  }

  const handlePhoto = e => {
    const file = e.target.files[0]
    if (!file) return
    setForm(f => ({ ...f, photo: file }))
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    onSubmit({ ...form, id: Date.now(), img: preview || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80' })
    setSubmitted(true)
    setTimeout(() => { setSubmitted(false); setForm(INIT); setPreview(null) }, 4000)
  }

  const input = 'w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-navy bg-white outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition-all placeholder:text-slate/40'
  const errCls = 'border-red-400 focus:border-red-400 focus:ring-red-100'

  return (
    <section id="submit-property" ref={ref} className="py-20 px-5 md:px-10 bg-offwhite">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className={`mb-10 transition-all duration-700
          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">List Your Property</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-2">Submit Your Property</h2>
          <p className="text-slate text-sm max-w-lg">
            Fill in the details below and your listing will go live to thousands of buyers within minutes.
          </p>
        </div>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-sm p-8 text-center animate-fade-in">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-check text-green-600 text-2xl" />
            </div>
            <h3 className="font-display text-xl font-bold text-navy mb-2">Listing Submitted Successfully!</h3>
            <p className="text-slate text-sm">Your property is under review and will be live shortly. We will contact you at {form.agentEmail}.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-sm shadow-card p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* Left — Property Details */}
              <div className="lg:col-span-2 space-y-6">
                <h3 className="font-display font-semibold text-navy text-lg pb-3 border-b border-gray-100">
                  Property Details
                </h3>

                {/* Type */}
                <div>
                  <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                    Property Type <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['House & Lot', 'Rowhouse', 'Townhouse', 'Bungalow'].map(t => (
                      <button type="button" key={t} onClick={() => set('type', t)}
                        className={`py-2.5 text-sm font-semibold border rounded-sm transition-all
                          ${form.type === t
                            ? 'bg-navy text-white border-navy'
                            : 'bg-white text-slate border-gray-200 hover:border-navy hover:text-navy'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                  {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type}</p>}
                </div>

                {/* Title */}
                <div>
                  <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                    Property Title <span className="text-red-500">*</span>
                  </label>
                  <input value={form.title} onChange={e => set('title', e.target.value)}
                    placeholder="e.g. Modern 3BR House in Quezon City"
                    className={`${input} ${errors.title ? errCls : ''}`} />
                  {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                    Location / Address <span className="text-red-500">*</span>
                  </label>
                  <input value={form.location} onChange={e => set('location', e.target.value)}
                    placeholder="City, Municipality, or Barangay"
                    className={`${input} ${errors.location ? errCls : ''}`} />
                  {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                </div>

                {/* Price + Size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                      Asking Price (PHP) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate text-sm font-semibold">₱</span>
                      <input value={form.price} onChange={e => set('price', e.target.value)}
                        type="number" placeholder="5,000,000"
                        className={`${input} pl-7 ${errors.price ? errCls : ''}`} />
                    </div>
                    {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                      Floor Area (sqm) <span className="text-red-500">*</span>
                    </label>
                    <input value={form.size} onChange={e => set('size', e.target.value)}
                      type="number" placeholder="120"
                      className={`${input} ${errors.size ? errCls : ''}`} />
                    {errors.size && <p className="text-red-500 text-xs mt-1">{errors.size}</p>}
                  </div>
                </div>

                {/* Beds + Baths */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">Bedrooms</label>
                    <select value={form.beds} onChange={e => set('beds', e.target.value)} className={input}>
                      <option value="">Select</option>
                      {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Bedroom{n>1?'s':''}</option>)}
                      <option value="N/A">Not Applicable</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">Bathrooms</label>
                    <select value={form.baths} onChange={e => set('baths', e.target.value)} className={input}>
                      <option value="">Select</option>
                      {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Bathroom{n>1?'s':''}</option>)}
                      <option value="N/A">Not Applicable</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                    Property Description
                  </label>
                  <textarea value={form.description} onChange={e => set('description', e.target.value)}
                    rows={4} placeholder="Describe key features, amenities, nearby establishments..."
                    className={`${input} resize-none`} />
                  <p className="text-xs text-slate/50 mt-1">{form.description.length} / 500 characters</p>
                </div>

                {/* Photo upload */}
                <div>
                  <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                    Property Photo
                  </label>
                  <label className={`flex flex-col items-center justify-center border-2 border-dashed
                    border-gray-200 rounded-sm p-6 cursor-pointer hover:border-navy transition-colors
                    ${preview ? 'border-navy/40' : ''}`}>
                    {preview ? (
                      <img src={preview} alt="Preview" className="w-full max-h-40 object-cover rounded-sm" />
                    ) : (
                      <>
                        <i className="fa-solid fa-cloud-arrow-up text-slate/40 text-3xl mb-2" />
                        <span className="text-sm text-slate/60 font-medium">Click to upload photo</span>
                        <span className="text-xs text-slate/40 mt-1">JPG, PNG, WEBP up to 10MB</span>
                      </>
                    )}
                    <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
                  </label>
                  {preview && (
                    <button type="button" onClick={() => { setPreview(null); set('photo', null) }}
                      className="mt-2 text-xs text-red-500 hover:text-red-700 font-medium">
                      Remove photo
                    </button>
                  )}
                </div>
              </div>

              {/* Right — Contact + Summary */}
              <div className="space-y-6">
                <h3 className="font-display font-semibold text-navy text-lg pb-3 border-b border-gray-100">
                  Contact Information
                </h3>

                {[
                  FIELD('Full Name', 'agentName', 'text', 'Your full name'),
                  FIELD('Email Address', 'agentEmail', 'email', 'your@email.com'),
                  FIELD('Phone Number', 'agentPhone', 'tel', '+63 9XX XXX XXXX'),
                ].map(f => (
                  <div key={f.name}>
                    <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wide">
                      {f.label} <span className="text-red-500">*</span>
                    </label>
                    <input value={form[f.name]} onChange={e => set(f.name, e.target.value)}
                      type={f.type} placeholder={f.placeholder}
                      className={`${input} ${errors[f.name] ? errCls : ''}`} />
                    {errors[f.name] && <p className="text-red-500 text-xs mt-1">{errors[f.name]}</p>}
                  </div>
                ))}

                {/* Live preview card */}
                {(form.title || form.type || form.price) && (
                  <div className="bg-offwhite border border-gray-100 rounded-sm p-4">
                    <div className="text-xs font-semibold text-slate/60 uppercase tracking-wide mb-3">
                      Listing Preview
                    </div>
                    {preview && (
                      <img src={preview} alt="" className="w-full h-28 object-cover rounded-sm mb-3" />
                    )}
                    {form.type && (
                      <span className="text-xs font-semibold bg-navy text-white px-2 py-0.5 rounded-sm">
                        {form.type}
                      </span>
                    )}
                    <h4 className="font-display font-semibold text-navy mt-2 text-sm leading-snug">
                      {form.title || 'Property Title'}
                    </h4>
                    {form.location && (
                      <p className="text-xs text-slate mt-1 flex items-center gap-1">
                        <i className="fa-solid fa-location-dot text-gold text-xs" /> {form.location}
                      </p>
                    )}
                    {form.price && (
                      <p className="font-display font-bold text-navy mt-2">
                        ₱{Number(form.price).toLocaleString()}
                      </p>
                    )}
                  </div>
                )}

                <button type="submit"
                  className="w-full bg-navy text-white py-4 font-semibold text-sm tracking-wide
                    hover:bg-navy-light transition-colors rounded-sm shadow-lg flex items-center
                    justify-center gap-2">
                  <i className="fa-solid fa-paper-plane text-xs" />
                  Submit Listing
                </button>

                <p className="text-xs text-slate/50 text-center leading-relaxed">
                  By submitting, you agree to our Terms of Service and Privacy Policy.
                  Your listing will be reviewed within 24 hours.
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

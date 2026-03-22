import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedListings from './components/FeaturedListings'
import HowItWorks from './components/HowItWorks'
import Benefits from './components/Benefits'
import PropertyForm from './components/PropertyForm'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function Toast({ message, visible }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 bg-navy text-white px-5 py-3.5 rounded-sm
      shadow-xl text-sm font-medium flex items-center gap-2.5 transition-all duration-300
      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'}`}>
      <i className="fa-solid fa-check text-gold text-xs" />
      {message}
    </div>
  )
}

function InquiryModal({ listing, onClose }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  if (!listing) return null

  const submit = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => { setSent(false); onClose() }, 2500)
  }

  const input = 'w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm text-navy outline-none focus:border-navy transition-all placeholder:text-slate/40'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-sm shadow-2xl w-full max-w-md z-10 animate-fade-up">

        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div>
            <h3 className="font-display font-bold text-navy text-lg">Send Inquiry</h3>
            <p className="text-slate text-xs mt-1 line-clamp-1">{listing.title}</p>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-slate hover:text-navy transition-colors">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {sent ? (
          <div className="p-10 text-center animate-fade-in">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-check text-green-600 text-xl" />
            </div>
            <h4 className="font-display font-bold text-navy text-lg mb-1">Inquiry Sent!</h4>
            <p className="text-slate text-sm">The agent will contact you shortly.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="p-6 space-y-4">
            {/* Listing preview */}
            <div className="flex gap-3 bg-offwhite rounded-sm p-3 border border-gray-100">
              <img src={listing.img} alt={listing.title}
                className="w-16 h-16 object-cover rounded-sm flex-shrink-0" />
              <div className="min-w-0">
                <div className="font-semibold text-navy text-xs line-clamp-2">{listing.title}</div>
                <div className="text-slate text-xs mt-1">{listing.location}</div>
                <div className="font-display font-bold text-navy text-sm mt-1">
                  ₱{listing.price.toLocaleString()}
                </div>
              </div>
            </div>

            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="Your full name" required className={input} />
            <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              type="email" placeholder="Email address" required className={input} />
            <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
              type="tel" placeholder="Phone number" className={input} />
            <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              rows={3} placeholder="I am interested in this property..."
              className={`${input} resize-none`} />

            <button type="submit"
              className="w-full bg-navy text-white py-3.5 font-semibold text-sm
                hover:bg-navy-light transition-colors rounded-sm flex items-center justify-center gap-2">
              <i className="fa-solid fa-paper-plane text-xs" /> Send Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const [extraListings, setExtraListings] = useState([])
  const [inquiryListing, setInquiryListing] = useState(null)
  const [toast, setToast] = useState({ visible: false, message: '' })

  const showToast = useCallback((msg) => {
    setToast({ visible: true, message: msg })
    setTimeout(() => setToast({ visible: false, message: '' }), 3000)
  }, [])

  const handlePropertySubmit = useCallback((data) => {
    const newListing = {
      id: data.id,
      type: data.type || 'House',
      title: data.title,
      location: data.location,
      price: Number(data.price),
      size: Number(data.size),
      beds: data.beds && data.beds !== 'N/A' ? Number(data.beds) : null,
      baths: data.baths && data.baths !== 'N/A' ? Number(data.baths) : null,
      img: data.img,
      badge: 'New',
    }
    setExtraListings(prev => [newListing, ...prev])
    showToast('Your property listing has been submitted!')
    setTimeout(() => {
      document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' })
    }, 500)
  }, [showToast])

  const handleInquire = useCallback((listing) => {
    setInquiryListing(listing)
  }, [])

  return (
    <div className="min-h-screen bg-offwhite">
      <Navbar />

      <main>
        <Hero />
        <FeaturedListings extraListings={extraListings} onInquire={handleInquire} />
        <HowItWorks />
        <Benefits />
        <PropertyForm onSubmit={handlePropertySubmit} />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {inquiryListing && (
        <InquiryModal listing={inquiryListing} onClose={() => setInquiryListing(null)} />
      )}

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  )
}

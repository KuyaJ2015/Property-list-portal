import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { FEATURED_LISTINGS } from '../data/listings'

const BADGE_COLORS = {
  'Featured': 'bg-navy text-white',
  'New': 'bg-green-600 text-white',
  'Hot Deal': 'bg-red-600 text-white',
  'Prime Location': 'bg-gold text-white',
}

const TYPE_COLORS = {
  'House': 'bg-blue-50 text-blue-700',
  'Condo': 'bg-purple-50 text-purple-700',
  'Office': 'bg-slate-100 text-slate-700',
  'Land': 'bg-green-50 text-green-700',
}

function ListingCard({ listing, index, visible, onInquire }) {
  const fmt = n => '₱' + n.toLocaleString()

  return (
    <div className={`bg-white rounded-sm overflow-hidden shadow-card hover:shadow-card-hover
      transition-all duration-300 hover:-translate-y-1 group cursor-pointer
      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 80}ms` }}>

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img src={listing.img} alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-navy/10 group-hover:bg-navy/0 transition-colors duration-300" />

        {listing.badge && (
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-sm
            ${BADGE_COLORS[listing.badge] || 'bg-navy text-white'}`}>
            {listing.badge}
          </span>
        )}
        <span className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-sm
          ${TYPE_COLORS[listing.type] || 'bg-gray-100 text-gray-700'}`}>
          {listing.type}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-semibold text-navy text-base leading-snug line-clamp-2 flex-1">
            {listing.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 text-slate text-xs mb-4">
          <i className="fa-solid fa-location-dot text-gold text-xs" />
          <span>{listing.location}</span>
        </div>

        {/* Details row */}
        <div className="flex items-center gap-4 text-xs text-slate mb-4 pb-4 border-b border-gray-100">
          <span className="flex items-center gap-1">
            <i className="fa-solid fa-ruler-combined text-gold" />
            {listing.size} sqm
          </span>
          {listing.beds !== null && (
            <span className="flex items-center gap-1">
              <i className="fa-solid fa-bed text-gold" />
              {listing.beds} Beds
            </span>
          )}
          {listing.baths !== null && (
            <span className="flex items-center gap-1">
              <i className="fa-solid fa-bath text-gold" />
              {listing.baths} Baths
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-slate/60 font-medium">Asking Price</div>
            <div className="font-display font-bold text-navy text-lg">{fmt(listing.price)}</div>
          </div>
          <button onClick={() => onInquire(listing)}
            className="bg-navy text-white text-xs font-semibold px-4 py-2.5 rounded-sm
              hover:bg-navy-light transition-colors">
            Inquire
          </button>
        </div>
      </div>
    </div>
  )
}

export default function FeaturedListings({ extraListings = [], onInquire }) {
  const { ref, visible } = useInView()
  const [filter, setFilter] = useState('All')
  const TYPES = ['All', 'House & Lot', 'Rowhouse', 'Townhouse', 'Bungalow']
  const all = [...FEATURED_LISTINGS, ...extraListings]
  const filtered = filter === 'All' ? all : all.filter(l => l.type === filter)

  return (
    <section id="listings" ref={ref} className="py-20 px-5 md:px-10 bg-offwhite">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10
          transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs font-semibold tracking-widest uppercase">Properties</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">Featured Listings</h2>
            <p className="text-slate mt-2 text-sm max-w-md">
              Handpicked properties from verified agents and sellers across Metro Manila.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {TYPES.map(t => (
              <button key={t} onClick={() => setFilter(t)}
                className={`px-4 py-2 text-xs font-semibold rounded-sm border transition-all
                  ${filter === t
                    ? 'bg-navy text-white border-navy'
                    : 'bg-white text-slate border-gray-200 hover:border-navy hover:text-navy'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((listing, i) => (
            <ListingCard key={listing.id} listing={listing} index={i} visible={visible} onInquire={onInquire} />
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-10">
          <a href="#listings"
            className="inline-flex items-center gap-2 border border-navy text-navy px-8 py-3.5
              text-sm font-semibold hover:bg-navy hover:text-white transition-all rounded-sm">
            View All Listings <i className="fa-solid fa-arrow-right text-xs" />
          </a>
        </div>
      </div>
    </section>
  )
}

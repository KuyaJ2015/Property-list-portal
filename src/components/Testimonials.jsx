import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { TESTIMONIALS } from '../data/listings'

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <i key={i} className={`fa-solid fa-star text-xs ${i <= count ? 'text-gold' : 'text-gray-200'}`} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const { ref, visible } = useInView()
  const [active, setActive] = useState(0)

  return (
    <section ref={ref} className="py-20 px-5 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700
          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Testimonials</span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-3">
            Trusted by Thousands
          </h2>
          <p className="text-slate text-sm max-w-md mx-auto">
            Hear from property owners, buyers, and agents who've found success with EstatePro.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.id}
              className={`bg-offwhite border border-gray-100 rounded-sm p-6
                hover:shadow-card transition-all duration-300 cursor-pointer
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 80}ms` }}>

              <Stars count={t.rating} />

              <p className="text-slate text-sm leading-relaxed mt-4 mb-5 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 bg-navy-gradient rounded-full flex items-center justify-center
                  text-gold font-display font-bold text-sm flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-navy text-sm">{t.name}</div>
                  <div className="text-slate/60 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className={`mt-14 pt-10 border-t border-gray-100 flex flex-wrap items-center
          justify-center gap-8 transition-all duration-700 delay-400
          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {[
            { icon: 'fa-solid fa-shield-halved', label: 'SSL Secured' },
            { icon: 'fa-solid fa-certificate', label: 'Licensed Agents' },
            { icon: 'fa-solid fa-award', label: 'Best Portal 2024' },
            { icon: 'fa-solid fa-users', label: '500K+ Users' },
            { icon: 'fa-solid fa-building', label: '12K+ Listings' },
          ].map(b => (
            <div key={b.label} className="flex items-center gap-2 text-slate/60">
              <i className={`${b.icon} text-gold text-sm`} />
              <span className="text-xs font-semibold tracking-wide">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

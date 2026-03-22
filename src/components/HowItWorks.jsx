import { useInView } from '../hooks/useInView'
import { HOW_IT_WORKS } from '../data/listings'

export default function HowItWorks() {
  const { ref, visible } = useInView()

  return (
    <section id="how-it-works" ref={ref} className="py-20 px-5 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700
          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Process</span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-3">How It Works</h2>
          <p className="text-slate text-sm max-w-md mx-auto">
            From listing to closing, EstatePro makes every step simple, transparent, and efficient.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOW_IT_WORKS.map((item, i) => (
            <div key={item.step}
              className={`relative transition-all duration-700
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 120}ms` }}>

              {/* Connector line */}
              {i < HOW_IT_WORKS.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(100%_-_16px)] w-8 h-px bg-gray-200 z-10" />
              )}

              {/* Step number */}
              <div className="w-16 h-16 bg-navy-gradient rounded-sm flex items-center justify-center mb-5 shadow-lg">
                <span className="font-display text-gold font-bold text-lg">{item.step}</span>
              </div>

              <h3 className="font-display font-semibold text-navy text-lg mb-2">{item.title}</h3>
              <p className="text-slate text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className={`mt-16 bg-offwhite rounded-sm p-8 flex flex-col md:flex-row items-center
          justify-between gap-6 border border-gray-100 transition-all duration-700 delay-500
          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <h3 className="font-display text-xl font-bold text-navy mb-1">Ready to List Your Property?</h3>
            <p className="text-slate text-sm">Join over 12,000 property owners who trust EstatePro.</p>
          </div>
          <a href="#submit-property"
            className="flex-shrink-0 bg-gold text-white px-8 py-3.5 font-semibold text-sm
              hover:bg-gold-dark transition-colors rounded-sm shadow-md">
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  )
}

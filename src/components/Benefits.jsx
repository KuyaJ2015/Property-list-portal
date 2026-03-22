import { useInView } from '../hooks/useInView'
import { BENEFITS } from '../data/listings'

export default function Benefits() {
  const { ref, visible } = useInView()

  return (
    <section id="benefits" ref={ref} className="py-20 px-5 md:px-10 bg-navy-gradient">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700
          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Why EstatePro</span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            The Smarter Way to Buy,<br />Sell, and Rent
          </h2>
          <p className="text-white/60 text-sm max-w-md mx-auto">
            Everything you need to transact with confidence — in one professional platform.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((b, i) => (
            <div key={b.title}
              className={`bg-white/5 border border-white/10 rounded-sm p-6
                hover:bg-white/10 hover:border-white/20 transition-all duration-300
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 80}ms` }}>

              <div className="w-12 h-12 bg-gold/20 border border-gold/30 rounded-sm flex items-center
                justify-center mb-4">
                <i className={`${b.icon} text-gold`} />
              </div>

              <h3 className="font-display font-semibold text-white text-base mb-2">{b.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

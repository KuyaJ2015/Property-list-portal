export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85"
          alt="Filipino family home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/72 to-navy/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-24 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6 animate-fade-up"
            style={{ animationDelay: '0.1s', animationFillMode: 'both', opacity: 0 }}>
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              Philippines' Trusted House & Lot Portal
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6
            animate-fade-up" style={{ animationDelay: '0.2s', animationFillMode: 'both', opacity: 0 }}>
            Find Your Dream<br />
            <span className="text-gold-gradient">House & Lot</span><br />
            in the Philippines
          </h1>

          <p className="text-white/75 text-lg leading-relaxed mb-10 max-w-lg animate-fade-up"
            style={{ animationDelay: '0.35s', animationFillMode: 'both', opacity: 0 }}>
            Affordable small house and lot listings across NCR, Luzon, Visayas, and Mindanao.
            Verified sellers, trusted brokers — your new home is just a click away.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14 animate-fade-up"
            style={{ animationDelay: '0.45s', animationFillMode: 'both', opacity: 0 }}>
            <a href="#submit-property"
              className="inline-flex items-center justify-center gap-2 bg-gold text-white px-8 py-4
                font-semibold text-sm tracking-wide hover:bg-gold-dark transition-colors rounded-sm shadow-lg">
              <i className="fa-solid fa-plus" /> List Your Property
            </a>
            <a href="#listings"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm
                text-white border border-white/30 px-8 py-4 font-semibold text-sm
                hover:bg-white/20 transition-colors rounded-sm">
              <i className="fa-solid fa-magnifying-glass" /> Browse Listings
            </a>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-8 pt-8 border-t border-white/15 animate-fade-up"
            style={{ animationDelay: '0.55s', animationFillMode: 'both', opacity: 0 }}>
            {[
              ['5,800+', 'House & Lot Listings'],
              ['3,200+', 'Homes Sold'],
              ['150K+', 'Monthly Buyers'],
              ['₱1.2M', 'Avg. Starting Price'],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="font-display text-2xl font-bold text-white">{num}</div>
                <div className="text-white/55 text-xs font-medium tracking-wide mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  )
}

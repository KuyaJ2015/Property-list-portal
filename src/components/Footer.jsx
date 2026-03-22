const LINKS = {
  'Company': ['About Us', 'Our Team', 'Careers', 'Press', 'Contact'],
  'Properties': ['Houses', 'Condominiums', 'Commercial', 'Land', 'New Developments'],
  'Services': ['List a Property', 'Property Valuation', 'Agent Directory', 'Mortgage Calculator', 'Market Reports'],
  'Legal': ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Disclaimer'],
}

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/70">
      <div className="max-w-7xl mx-auto px-5 md:px-10">

        {/* Top */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 py-14 border-b border-white/8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-gold rounded-sm flex items-center justify-center">
                <i className="fa-solid fa-building text-white text-xs" />
              </div>
              <span className="font-display font-semibold text-white text-lg">
                Estate<span className="text-gold">Pro</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed mb-5">
              Philippines' most trusted property listing portal. Connecting buyers, sellers, and agents since 2018.
            </p>
            <div className="flex gap-2.5">
              {['fa-brands fa-facebook-f','fa-brands fa-instagram','fa-brands fa-linkedin-in','fa-brands fa-twitter'].map(ic => (
                <a key={ic} href="#"
                  className="w-8 h-8 border border-white/15 rounded-sm flex items-center justify-center
                    text-white/50 hover:bg-gold hover:border-gold hover:text-white transition-all text-xs">
                  <i className={ic} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <div className="text-white font-semibold text-xs uppercase tracking-widest mb-4">{section}</div>
              <ul className="space-y-2.5">
                {links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-xs hover:text-gold transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 py-6 text-xs">
          <p>© 2024 EstatePro Philippines. All rights reserved.</p>
          <p>Licensed Real Estate Portal · PRC Accredited · BSP Compliant</p>
        </div>
      </div>
    </footer>
  )
}

import { useState, useEffect } from 'react'

const NAV = ['Listings', 'How It Works', 'Benefits', 'Submit Property', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const fn = () => { if (window.innerWidth >= 768) setOpen(false) }
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  const href = n => `#${n.toLowerCase().replace(/ /g, '-')}`

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-5 md:px-10
        ${scrolled ? 'bg-white shadow-nav' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-navy-gradient rounded-sm flex items-center justify-center">
              <i className="fa-solid fa-building text-gold text-xs" />
            </div>
            <span className={`font-display font-semibold text-lg tracking-tight transition-colors
              ${scrolled ? 'text-navy' : 'text-white'}`}>
              Estate<span className="text-gold">Pro</span>
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-7 list-none">
            {NAV.map(n => (
              <li key={n}>
                <a href={href(n)}
                  className={`text-sm font-medium transition-colors hover:text-gold
                    ${scrolled ? 'text-slate' : 'text-white/80'}`}>
                  {n}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a href="#submit-property"
            className="hidden md:inline-flex items-center gap-2 bg-gold text-white px-5 py-2.5 text-sm font-semibold hover:bg-gold-dark transition-colors rounded-sm shadow-md">
            <i className="fa-solid fa-plus text-xs" /> Post Property
          </a>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(o => !o)}
            className={`md:hidden flex flex-col gap-1.5 p-1 border-none bg-transparent cursor-pointer`}
            aria-label="Toggle menu">
            {[0,1,2].map(i => (
              <span key={i} className={`block h-0.5 transition-all duration-300 rounded
                ${scrolled ? 'bg-navy' : 'bg-white'}
                ${i === 0 && open ? 'rotate-45 translate-y-2' : ''}
                ${i === 1 && open ? 'opacity-0' : ''}
                ${i === 2 && open ? '-rotate-45 -translate-y-2' : ''}`}
                style={{ width: 20 }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300
        ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-navy/60 transition-opacity duration-300
          ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)} />
        <div className={`absolute top-16 left-0 right-0 bg-white border-b border-gray-100
          transition-all duration-300 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'}`}>
          <div className="flex flex-col px-5 py-3">
            {NAV.map(n => (
              <a key={n} href={href(n)} onClick={() => setOpen(false)}
                className="py-3.5 text-sm font-medium text-slate border-b border-gray-50
                  hover:text-navy transition-colors last:border-0">
                {n}
              </a>
            ))}
            <a href="#submit-property" onClick={() => setOpen(false)}
              className="mt-4 mb-2 text-center py-3 bg-navy text-white font-semibold text-sm rounded-sm">
              Post Your Property
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

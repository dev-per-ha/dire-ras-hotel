import { useState } from 'react'

const links = ['Home', 'About Us', 'Rooms', 'Services', 'Gallery', 'Offers', 'Contact']

const PhoneIcon = () => (
  <svg
    width="15"
    height="15"
    fill="none"
    stroke="#c9a84c"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.09 12 19.79 19.79 0 011 3.18 2 2 0 013 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
  </svg>
)

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-hotel-dark flex items-center justify-between px-8 h-[70px]">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3 no-underline">
          <div className="w-12 h-12 border-2 border-hotel-gold flex flex-col items-center justify-center">
            <span className="text-hotel-gold text-[10px] leading-none">♛</span>
            <span className="text-hotel-gold font-bold text-base leading-none">
              DR
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-hotel-gold font-bold text-sm tracking-widest leading-tight">
              DIREDAWA RAS HOTEL
            </span>

            <span className="text-white/60 text-[10px] tracking-widest italic">
              Comfort. Hospitality. Diredawa.
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center list-none gap-0 m-0 p-0">
          {links.map((link, i) => (
            <li key={link}>
              <a
                href="#"
                className={`text-white text-[11px] font-bold tracking-widest uppercase px-4 py-1 hover:text-hotel-gold transition-colors no-underline block ${
                  i === 0
                    ? 'text-hotel-gold border-b-2 border-hotel-gold'
                    : ''
                }`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href="tel:+251251111223"
            className="flex items-center gap-2 text-white text-sm no-underline"
          >
            <PhoneIcon />
            +251 251 111 223
          </a>

          <a
            href="#"
            className="bg-hotel-gold text-hotel-dark border-2 border-hotel-gold font-bold text-[11px] tracking-widest uppercase px-5 py-2.5 hover:bg-hotel-gold-light transition-colors no-underline"
          >
            BOOK NOW
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(prev => !prev)}
          className="lg:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-1"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              open ? 'rotate-45 translate-y-2' : ''
            }`}
          />

          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              open ? 'opacity-0' : ''
            }`}
          />

          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              open ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed top-[70px] left-0 right-0 z-40 bg-hotel-dark border-t border-hotel-gold/30 px-8 pb-8 transition-all duration-300 ${
          open ? 'flex flex-col' : 'hidden'
        }`}
      >
        {links.map(link => (
          <a
            key={link}
            href="#"
            onClick={() => setOpen(false)}
            className="text-white font-bold text-sm tracking-widest uppercase py-4 border-b border-white/10 hover:text-hotel-gold transition-colors no-underline block"
          >
            {link}
          </a>
        ))}

        <div className="flex items-center gap-2 text-white py-4 border-b border-white/10 text-sm">
          <PhoneIcon />
          +251 251 111 223
        </div>

        <a
          href="#"
          onClick={() => setOpen(false)}
          className="mt-6 bg-hotel-gold text-hotel-dark font-bold text-sm tracking-widest uppercase py-3 text-center hover:bg-hotel-gold-light transition-colors no-underline block"
        >
          BOOK NOW
        </a>
      </div>
    </>
  )
}
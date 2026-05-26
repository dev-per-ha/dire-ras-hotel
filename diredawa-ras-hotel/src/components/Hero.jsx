import { useState } from 'react'

const HOTEL_IMAGE_URL =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80'

export default function Hero() {
  const [dot, setDot] = useState(0)

  return (
<section className="relative min-h-screen flex items-center overflow-hidden pt-[70px]">
      {/* Background Image */}
      <img
        src={HOTEL_IMAGE_URL}
        alt="Diredawa Ras Hotel"
        className="absolute inset-0 w-full h-full object-cover object-right"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-hotel-dark/90 via-hotel-dark/60 to-hotel-dark/10" />

      {/* Content */}
<div className="relative z-10 px-8 sm:px-16 pt-16 pb-36 max-w-2xl">
        <span className="block text-white/80 text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
          WELCOME TO
        </span>

        <h1 className="text-[clamp(3rem,7vw,5.5rem)] font-bold text-white leading-[1.05] mb-6">
          Diredawa Ras
          <br />
          Hotel
        </h1>

        {/* Gold underline */}
        <div className="w-14 h-[3px] bg-hotel-gold mb-6" />

        <p className="text-white/85 text-base leading-[1.75] mb-10 max-w-md">
          Experience comfort, elegance and exceptional hospitality
          in the heart of Dire Dawa.
        </p>

        <div className="flex flex-wrap gap-4">

          {/* Book Now button */}
          <a
            href="#"
            className="bg-hotel-gold text-hotel-dark border-2 border-hotel-gold font-bold text-[11px] tracking-[0.12em] uppercase px-8 py-4 hover:bg-hotel-gold-light transition-colors no-underline inline-block"
          >
            BOOK NOW
          </a>

          {/* Watch Video button */}
          <a
            href="#"
            className="flex items-center gap-2 text-white border-2 border-white/70 font-bold text-[11px] tracking-[0.12em] uppercase px-6 py-4 hover:bg-white/10 hover:border-white transition-colors no-underline"
          >
            <span className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center flex-shrink-0">
              <svg width="8" height="10" viewBox="0 0 8 10" fill="white">
                <polygon points="0,0 8,5 0,10" />
              </svg>
            </span>

            WATCH VIDEO
          </a>
        </div>
      </div>

      {/* Carousel dots */}
      <div className="absolute bottom-[180px] left-8 sm:left-16 z-10 flex gap-2">
        {[0, 1, 2].map(i => (
          <button
            key={i}
            onClick={() => setDot(i)}
            className={`w-2.5 h-2.5 rounded-full border-none cursor-pointer transition-colors ${
              dot === i ? 'bg-hotel-gold' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
export default function Footer() {
  return (
    <footer className="bg-hotel-dark text-white/75 pt-12 pb-6 px-4 text-center">

      <div className="mb-3">
        <strong className="block font-display text-hotel-gold text-xl tracking-widest">
          DIREDAWA RAS HOTEL
        </strong>
        <small className="text-white/50 text-xs italic tracking-widest">
          Comfort. Hospitality. Diredawa.
        </small>
      </div>

      <div className="w-10 h-0.5 bg-hotel-gold mx-auto my-4" />

      <p className="text-sm text-white/60">
        Dire Dawa, Ethiopia &nbsp;|&nbsp; +251 251 111 223
      </p>

      <div className="border-t border-white/10 mt-6 pt-4 text-xs text-white/35">
        © {new Date().getFullYear()} Diredawa Ras Hotel. All rights reserved.
      </div>

    </footer>
  )
}
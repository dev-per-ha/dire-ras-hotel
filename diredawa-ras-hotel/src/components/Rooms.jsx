const rooms = [
  {
    name: 'Deluxe Room',
    price: 'ETB 3,200',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Executive Suite',
    price: 'ETB 5,500',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Standard Twin Room',
    price: 'ETB 2,800',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=700&q=80',
  },
]

const ArrowIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <polyline points="9 18 15 12 9 6" />
  </svg>
)

export default function Rooms() {
  return (
    <section className="bg-white py-20 px-4">

      {/* Section Header */}
      <div className="text-center mb-12">
        <span className="block text-[11px] font-bold tracking-[0.25em] uppercase text-hotel-gold mb-3">
          OUR ROOMS
        </span>
        <h2 className="font-display text-[clamp(2rem,4vw,2.8rem)] font-bold text-gray-900">
          Find Your Perfect Stay
        </h2>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {rooms.map(room => (
          <div
            key={room.name}
            className="group cursor-pointer transition-transform duration-300 hover:-translate-y-1 overflow-hidden"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-64 object-cover block transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Card Body */}
            <div className="flex items-center justify-between px-5 py-4 bg-white border border-t-0 border-gray-100">
              <div>
                <h3 className="font-display text-lg font-semibold text-gray-900 mb-1">
                  {room.name}
                </h3>
                <p className="text-sm text-gray-400">
                  From{' '}
                  <strong className="text-hotel-gold font-bold text-base">{room.price}</strong>
                  {' '}/ Night
                </p>
              </div>
              <button
                className="w-10 h-10 rounded-full bg-hotel-dark text-white flex items-center justify-center flex-shrink-0 border-none cursor-pointer transition-colors hover:bg-hotel-gold hover:text-hotel-dark"
                aria-label={`View ${room.name}`}
              >
                <ArrowIcon />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
const CalendarIcon = () => (
  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)

const GuestIcon = () => (
  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const ChevronIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

function Field({ icon, label, value, last }) {
  return (
    <div
      className={`flex items-center gap-4 px-6 py-5 flex-1 cursor-pointer hover:bg-gray-50 transition-colors min-w-0
        ${last ? '' : 'border-b md:border-b-0 md:border-r border-gray-200'}`}
    >
      <span className="text-hotel-dark flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <span className="block text-[10px] font-bold tracking-[0.12em] uppercase text-gray-400 mb-0.5">
          {label}
        </span>
        <span className="block text-sm font-bold text-gray-800 truncate">{value}</span>
      </div>
      <span className="text-gray-400 flex-shrink-0">
        <ChevronIcon />
      </span>
    </div>
  )
}

export default function BookingBar() {
  return (
    <div className="relative z-10 -mt-20 px-4 sm:px-8 pb-12">
      <div className="bg-white shadow-2xl flex flex-col md:flex-row items-stretch max-w-5xl mx-auto overflow-hidden">

        <Field icon={<CalendarIcon />} label="Check-In"  value="Select Date" />
        <Field icon={<CalendarIcon />} label="Check-Out" value="Select Date" />
        <Field icon={<GuestIcon />}    label="Guests"     value="2 Adults, 0 Children" last />

        {/* Button */}
        <div className="p-3 flex-shrink-0">
          <button className="bg-hotel-dark text-white font-bold text-[11px] tracking-[0.12em] uppercase px-8 py-5 w-full md:w-auto hover:bg-hotel-mid transition-colors border-none cursor-pointer whitespace-nowrap">
            CHECK AVAILABILITY
          </button>
        </div>

      </div>
    </div>
  )
}
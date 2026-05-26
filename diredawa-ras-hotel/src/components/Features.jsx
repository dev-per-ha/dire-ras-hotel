const features = [
  {
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M2 7h20v13H2z" />
        <path d="M2 10h20" />
        <path d="M7 10V6a2 2 0 014 0v4" />
        <path d="M13 10V6a2 2 0 014 0v4" />
      </svg>
    ),
    title: 'Comfortable Rooms',
    desc: 'Relax in our stylish and spacious rooms',
  },
  {
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <line x1="8" y1="6" x2="8" y2="2" />
        <line x1="12" y1="6" x2="12" y2="2" />
        <line x1="16" y1="6" x2="16" y2="2" />
        <path d="M5 8h14l1 13H4L5 8z" />
      </svg>
    ),
    title: 'Fine Dining',
    desc: 'Enjoy delicious local and international cuisine',
  },
  {
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M5 12.55a11 11 0 0114.08 0" />
        <path d="M1.42 9a16 16 0 0121.16 0" />
        <path d="M8.53 16.11a6 6 0 016.95 0" />
        <circle cx="12" cy="20" r="1" fill="currentColor" />
      </svg>
    ),
    title: 'Free Wi-Fi',
    desc: 'Stay connected with high speed internet',
  },
  {
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8m-4-4v4" />
        <path d="M7 7h10v6H7z" />
      </svg>
    ),
    title: 'Meeting & Events',
    desc: 'Perfect space for your meetings and events',
  },
  {
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M18 8h1a4 4 0 010 8h-1" />
        <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    title: '24/7 Service',
    desc: 'We are here for you around the clock',
  },
]

export default function Features() {
  return (
    <section className="bg-hotel-cream border-b border-[#e8e0d0] py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-wrap justify-center">
        {features.map((f, i) => (
          <div
            key={f.title}
            className={`flex items-start gap-4 px-8 py-4 flex-1 min-w-[200px]
              ${i < features.length - 1 ? 'border-b sm:border-b-0 sm:border-r border-[#d5c8a8]' : ''}`}
          >
            <span className="text-hotel-dark flex-shrink-0 mt-0.5">{f.icon}</span>
            <div>
              <strong className="block text-sm font-bold text-gray-800 mb-1">{f.title}</strong>
              <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
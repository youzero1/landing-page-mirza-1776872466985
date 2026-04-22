const testimonials = [
  {
    quote:
      'Nexus cut our deployment time from hours to minutes. Our team ships 3x faster and we have zero infra headaches.',
    name: 'Sarah Chen',
    role: 'CTO at Mosaic',
    avatar: 'SC',
    avatarColor: 'bg-pink-500',
  },
  {
    quote:
      'The analytics dashboard alone is worth every penny. We finally have visibility into what our users actually do.',
    name: 'Marcus Johnson',
    role: 'Product Lead at Flair',
    avatar: 'MJ',
    avatarColor: 'bg-brand-500',
  },
  {
    quote:
      'Migrating from our old stack was seamless. The support team held our hand through every step. Absolutely recommend.',
    name: 'Priya Patel',
    role: 'VP Engineering at Tidal',
    avatar: 'PP',
    avatarColor: 'bg-purple-500',
  },
  {
    quote:
      "Best developer experience I've had in 10 years. The CLI is intuitive, the docs are perfect, and it just works.",
    name: 'Alex Rivera',
    role: 'Senior Engineer at Loop',
    avatar: 'AR',
    avatarColor: 'bg-green-500',
  },
  {
    quote:
      'We evaluated 5 platforms. Nexus won on every dimension — speed, reliability, price, and support. No contest.',
    name: 'Julia Kim',
    role: 'Founder at Sprout',
    avatar: 'JK',
    avatarColor: 'bg-orange-500',
  },
  {
    quote:
      'Collaboration features are incredible. Our design and engineering team finally work in the same tool without friction.',
    name: 'Tom Nguyen',
    role: 'Design Manager at Prism',
    avatar: 'TN',
    avatarColor: 'bg-indigo-500',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-600 text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Loved by builders
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Join thousands of teams who ship with confidence every day.
          </p>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex flex-col gap-4 hover:shadow-md transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              {/* Quote */}
              <p className="text-gray-700 text-sm leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

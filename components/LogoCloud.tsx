const logos = [
  { name: 'Stripe', icon: 'S' },
  { name: 'Notion', icon: 'N' },
  { name: 'Linear', icon: 'L' },
  { name: 'Vercel', icon: 'V' },
  { name: 'Figma', icon: 'F' },
  { name: 'GitHub', icon: 'G' },
];

export default function LogoCloud() {
  return (
    <section className="py-14 border-y border-gray-100 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-gray-400 uppercase tracking-widest mb-8">
          Trusted by teams at world-class companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center gap-2 text-gray-300 hover:text-gray-500 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-sm">
                {logo.icon}
              </div>
              <span className="text-lg font-semibold">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

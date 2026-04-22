const steps = [
  {
    number: '01',
    title: 'Create your project',
    description:
      'Sign up in seconds, name your project, and choose a template or start from scratch. No credit card required.',
  },
  {
    number: '02',
    title: 'Build with speed',
    description:
      'Use our drag-and-drop editor, CLI, or API. Collaborate with your team in real time with live cursors and comments.',
  },
  {
    number: '03',
    title: 'Deploy instantly',
    description:
      'Push to production with a single command. Automatic previews, rollbacks, and global CDN included out of the box.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-600 text-sm font-semibold uppercase tracking-widest">How it works</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Up and running in minutes
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            From idea to production in three simple steps. No DevOps degree required.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-10 left-1/2 -translate-x-1/2 w-[60%] h-0.5 bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {steps.map((step, i) => (
              <div key={i} className="relative text-center">
                {/* Number circle */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white border-2 border-brand-200 shadow-md mb-6 relative z-10">
                  <span className="text-2xl font-extrabold gradient-text">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

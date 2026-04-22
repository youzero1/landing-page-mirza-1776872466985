'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Is there a free plan available?',
    a: 'Yes! Our Starter plan is completely free forever with generous limits for side projects and personal use. No credit card required to sign up.',
  },
  {
    q: 'Can I change my plan at any time?',
    a: 'Absolutely. You can upgrade, downgrade, or cancel your subscription at any time. Changes take effect immediately and we prorate any billing differences.',
  },
  {
    q: 'What happens when I hit my request limit?',
    a: 'We will send you a warning at 80% usage. If you exceed your limit, requests will be throttled. You can upgrade at any time to increase your limits instantly.',
  },
  {
    q: 'Do you support custom domains?',
    a: 'Custom domains are available on the Pro plan and above. Simply add a CNAME record pointing to our servers and we handle SSL provisioning automatically.',
  },
  {
    q: 'How does team collaboration work?',
    a: 'You can invite unlimited teammates on Pro and Enterprise plans. Each member gets their own account with role-based permissions. Billing is per workspace, not per seat.',
  },
  {
    q: 'Is my data secure?',
    a: 'Security is our top priority. We are SOC 2 Type II certified, use AES-256 encryption at rest, TLS 1.3 in transit, and undergo regular third-party penetration testing.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-brand-600 text-sm font-semibold uppercase tracking-widest">FAQ</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Common questions
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Can&apos;t find what you&apos;re looking for?{' '}
            <a href="#" className="text-brand-600 hover:underline font-medium">
              Chat with us
            </a>
            .
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-gray-50 border border-gray-100 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-semibold text-gray-900 text-sm sm:text-base">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4">
                  <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

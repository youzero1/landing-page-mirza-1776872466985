'use client';

import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    monthly: 0,
    annual: 0,
    description: 'Perfect for side projects and early-stage ideas.',
    cta: 'Get started free',
    highlight: false,
    features: [
      '3 projects',
      '10,000 requests/mo',
      '1 GB storage',
      'Community support',
      'Basic analytics',
    ],
  },
  {
    name: 'Pro',
    monthly: 49,
    annual: 39,
    description: 'For growing teams who need more power and control.',
    cta: 'Start free trial',
    highlight: true,
    features: [
      'Unlimited projects',
      '500,000 requests/mo',
      '100 GB storage',
      'Priority support',
      'Advanced analytics',
      'Custom domains',
      'Team collaboration',
    ],
  },
  {
    name: 'Enterprise',
    monthly: 199,
    annual: 159,
    description: 'Custom solutions for large teams and complex needs.',
    cta: 'Contact sales',
    highlight: false,
    features: [
      'Everything in Pro',
      'Unlimited requests',
      '1 TB storage',
      'Dedicated support',
      'SLA guarantee',
      'SSO & SAML',
      'Audit logs',
      'Custom contracts',
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brand-600 text-sm font-semibold uppercase tracking-widest">Pricing</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Start free. Scale as you grow. No hidden fees, ever.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 bg-white border border-gray-200 rounded-full p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                !annual ? 'bg-gray-900 text-white shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                annual ? 'bg-gray-900 text-white shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Annual
              <span className="ml-1.5 text-xs text-green-500 font-semibold">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl p-8 border ${
                plan.highlight
                  ? 'border-brand-500 shadow-xl shadow-brand-100 scale-105'
                  : 'border-gray-200 shadow-sm'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-brand-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow">
                    Most popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">
                    ${annual ? plan.annual : plan.monthly}
                  </span>
                  {(annual ? plan.annual : plan.monthly) > 0 && (
                    <span className="text-gray-400 text-sm mb-1">/mo</span>
                  )}
                </div>
              </div>

              <a
                href="#"
                className={`block text-center font-semibold py-2.5 px-6 rounded-xl text-sm transition-all ${
                  plan.highlight
                    ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-200'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                }`}
              >
                {plan.cta}
              </a>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

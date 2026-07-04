"use client";

import Link from "next/link";

interface PricingFeature {
  title: string;
  description: string;
}

interface PlanItem {
  title: string;
  subtitle: string;
  price: string;
  features: PricingFeature[];
  icon: React.ReactNode;
}

export default function PricingPlans() {
  const plans: PlanItem[] = [
    {
      title: "Express 10 lbs",
      subtitle: "Ideal for single professionals needing basic wash & fold.",
      price: "19.99",
      icon: (
        <svg className="w-6 h-6 text-accent-orange" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="1" />
          <path d="M8 12a4 4 0 0 1 8 0" />
        </svg>
      ),
      features: [
        { title: "Washing cycle", description: "Eco-safe wash" },
        { title: "Dryer drying", description: "Warm dry cycle" },
        { title: "Neat folding", description: "Crisp packaging" },
        { title: "Steam pressing", description: "Fabric softening" },
      ],
    },
    {
      title: "Standard 15 lbs",
      subtitle: "Perfect for couples or small families with weekly laundry.",
      price: "29.99",
      icon: (
        <svg className="w-6 h-6 text-accent-orange" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M20.38 3.46L16 2.03a2 2 0 00-1.25 0l-4.38 1.43a2 2 0 01-1.25 0L4.74 2.03a1 1 0 00-1.3 1.15l1.62 8.12a4 4 0 003.92 3.2h6.04a4 4 0 003.92-3.2l1.62-8.12a1 1 0 00-1.18-1.72z" />
        </svg>
      ),
      features: [
        { title: "Washing cycle", description: "Eco-safe wash" },
        { title: "Dryer drying", description: "Warm dry cycle" },
        { title: "Neat folding", description: "Crisp packaging" },
        { title: "Steam pressing", description: "Fabric softening" },
      ],
    },
    {
      title: "Premium 30 lbs",
      subtitle: "Best for busy households looking for full-care laundry routines.",
      price: "39.99",
      icon: (
        <svg className="w-6 h-6 text-accent-orange" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1" />
        </svg>
      ),
      features: [
        { title: "Washing cycle", description: "Eco-safe wash" },
        { title: "Dryer drying", description: "Warm dry cycle" },
        { title: "Neat folding", description: "Crisp packaging" },
        { title: "Steam pressing", description: "Fabric softening" },
      ],
    },
  ];

  return (
    <section className="w-full bg-white pt-20 pb-16 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mb-16">
          <h1 className="font-sans text-4xl sm:text-5xl font-extrabold text-navy leading-tight tracking-tight">
            Care Packages &amp; Pricing
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
            Discover our clear, custom-tailored laundry subscriptions created to match your frequency and load sizes.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-slate-light border border-slate-100/60 rounded-[32px] p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group"
            >
              
              <div>
                {/* Circular Orange Icon Wrapper */}
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm">
                  {plan.icon}
                </div>

                {/* Plan Title */}
                <h2 className="font-sans font-extrabold text-2xl text-navy">
                  {plan.title}
                </h2>

                {/* Subtitle */}
                <p className="font-sans text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                  {plan.subtitle}
                </p>

                {/* Price tag */}
                <div className="flex items-baseline mt-6 pb-6 border-b border-slate-200/60">
                  <span className="font-sans font-bold text-navy text-lg">$</span>
                  <span className="font-sans font-black text-navy text-4xl sm:text-5xl ml-1 leading-none">
                    {plan.price}
                  </span>
                  <span className="font-sans text-navy text-xs font-bold ml-1.5 uppercase">USD</span>
                  <span className="font-sans text-slate-400 text-xs font-bold ml-1">/per month</span>
                </div>

                {/* Features Checklist */}
                <ul className="mt-8 space-y-5">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      
                      {/* Check Icon */}
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary mt-0.5">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>

                      {/* Feature texts */}
                      <div>
                        <h4 className="font-sans font-bold text-sm text-navy leading-none">
                          {feature.title}
                        </h4>
                        <p className="font-sans text-[11px] sm:text-xs text-slate-400 mt-1 leading-normal">
                          {feature.description}
                        </p>
                      </div>

                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-10">
                <Link
                  href="/book-now"
                  className="block w-full py-4 bg-primary hover:bg-primary-dark text-white font-sans font-bold text-sm tracking-wider uppercase rounded-2xl shadow-md transition-all duration-300 group-hover:scale-102 text-center"
                >
                  Get started
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

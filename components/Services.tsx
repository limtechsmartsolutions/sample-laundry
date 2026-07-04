"use client";

import Link from "next/link";

interface ServiceItem {
  title: string;
  description: string;
  slug: string;
  icon: React.ReactNode;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      title: "Wash & Fold",
      slug: "wash-and-fold",
      description: "Thorough cleaning, disinfection, and crisp folding for daily apparel. Prepared for immediate wardrobe placement.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      title: "Dry Cleaning",
      slug: "dry-cleaning",
      description: "Bespoke, green solvent cleaning for premium textiles, outerwear, suits, and high-maintenance apparel.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
      ),
    },
    {
      title: "Specialty Care",
      slug: "specialty-care",
      description: "Targeted stain removal and delicate care for luxury pieces such as silk dresses, leather wear, and bridal dresses.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      title: "Delivery & Pickup",
      slug: "delivery-and-pickup",
      description: "Flexible courier dispatch and drop-off at your home. We align completely with your schedule for absolute convenience.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17h2" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="w-full bg-white py-20 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mb-16">
          <h2 className="font-sans text-xs font-bold text-primary uppercase tracking-widest">
            What We Offer
          </h2>
          <p className="font-sans text-3xl sm:text-4xl font-extrabold text-navy mt-3 leading-tight">
            Expert treatment for every garment type
          </p>
          <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
            We treat your apparel with exceptional care, delivering tailored services that keep your fabrics looking bright, pristine, and good as new.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-slate-light hover:bg-white border border-slate-100 hover:border-primary/20 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1.5"
            >
              <div>
                {/* Circular Blue Icon Wrapper */}
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                </div>

                {/* Service Title */}
                <h3 className="font-sans font-extrabold text-lg sm:text-xl text-navy group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Subtitle Description */}
                <p className="font-sans text-sm text-slate-500 mt-3.5 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="mt-8 pt-4 border-t border-slate-200/50">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 font-sans text-sm font-bold text-primary hover:text-primary-dark transition-colors"
                >
                  <span>Book Service</span>
                  <span className="transform group-hover:translate-x-1.5 transition-transform duration-200">
                    →
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Warning/Info Ribbon Banner at the bottom */}
        <div className="w-full max-w-4xl mt-16 bg-blue-50 border border-blue-100 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left shadow-sm">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-5.5 h-5.5 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="font-sans font-bold text-xs text-primary uppercase tracking-wider">
              Our Guarantee of Excellence
            </p>
            <p className="font-sans text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              We employ biodegradable agents, energy-saving cycles, and sustainable procedures for every batch. If you are not completely pleased, we will re-clean your clothes free of charge.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

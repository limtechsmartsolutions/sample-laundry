"use client";

import Link from "next/link";

export default function PricingCustomCta() {
  return (
    <section className="w-full bg-white py-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Royal Blue Container */}
        <div className="bg-primary rounded-[40px] overflow-hidden relative shadow-2xl shadow-primary/20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start px-8 py-16 sm:p-16 lg:p-20 text-white">
          
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 pointer-events-none -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-white/5 pointer-events-none translate-y-1/3 -translate-x-1/4" />

          {/* Left Column: Heading & Buttons (col-span-6) */}
          <div className="lg:col-span-6 flex flex-col items-start h-full justify-between relative z-10">
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight max-w-md">
              Looking for a custom care program?
            </h2>

            {/* Action buttons at bottom */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 mt-12 w-full sm:w-auto">
              <Link
                href="/book-now"
                className="px-8 py-4 bg-white hover:bg-slate-light text-primary font-sans font-black text-sm tracking-wider uppercase rounded-full shadow-lg transition-all duration-300 hover:scale-102 text-center"
              >
                Get a custom quote
              </Link>
              
              <a
                href="tel:1234587890"
                className="flex items-center justify-center gap-3 text-white font-sans text-base font-bold group py-2"
              >
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span>123 458-7890</span>
              </a>
            </div>
          </div>

          {/* Right Column: Custom Info Text lists (col-span-6) */}
          <div className="lg:col-span-6 flex flex-col items-start gap-8 relative z-10">
            
            {/* Info Point 1 */}
            <div>
              <h3 className="font-sans font-extrabold text-lg sm:text-xl text-white">
                Custom Configuration:
              </h3>
              <p className="font-sans text-sm sm:text-base text-white/80 mt-2.5 leading-relaxed">
                Unsure about standard loads? Let us draft a tailored routine that perfectly supports your household requirements.
              </p>
            </div>

            {/* Info Point 2 */}
            <div>
              <h3 className="font-sans font-extrabold text-lg sm:text-xl text-white">
                Versatile Choices:
              </h3>
              <p className="font-sans text-sm sm:text-base text-white/80 mt-2.5 leading-relaxed">
                Determine your preferred weight limits, delivery cycles, and auxiliary garment care.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

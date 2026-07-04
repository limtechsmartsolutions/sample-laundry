"use client";

import Image from "next/image";
import Link from "next/link";

export default function ServicesCta() {
  return (
    <section className="w-full bg-white py-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Royal Blue Container */}
        <div className="bg-primary rounded-[40px] overflow-hidden relative shadow-2xl shadow-primary/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-8 py-16 sm:p-16 lg:p-20">
          
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 pointer-events-none -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-white/5 pointer-events-none translate-y-1/3 -translate-x-1/4" />

          {/* Left Column: Image with Price Badge */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start w-full order-last lg:order-first mt-8 lg:mt-0">
            <div className="relative w-full max-w-sm">
              <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border-4 border-white/20 shadow-xl">
                <Image
                  src="/contact.png"
                  alt="Steaming garments laundry"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
              </div>
              
              {/* Overlaid Orange Pricing Badge */}
              <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-accent-orange flex flex-col items-center justify-center text-white border-4 border-white shadow-xl rotate-12 scale-90 sm:scale-100 animate-bounce z-10">
                <span className="font-sans text-[10px] font-black uppercase tracking-wider">Starting at</span>
                <span className="font-sans text-2xl font-black mt-0.5">$2.12</span>
              </div>
            </div>
          </div>

          {/* Right Column: CTA Texts, Checklist, Action Buttons */}
          <div className="lg:col-span-7 flex flex-col items-start text-white relative z-10">
            
            {/* Title */}
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight max-w-xl">
              Ready for hassle-free laundry?
            </h2>

            {/* Horizontal Sub-list Checklist */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10 mt-6 w-full">
              
              {/* Checklist Item 1 */}
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-white">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <span className="font-sans text-sm sm:text-base font-bold text-white">
                  Real-time order tracking
                </span>
              </div>

              {/* Checklist Item 2 */}
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-white">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <span className="font-sans text-sm sm:text-base font-bold text-white">
                  24/7 customer support
                </span>
              </div>

            </div>

            {/* Button Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 mt-10 w-full sm:w-auto">
              <Link
                href="/#pricing"
                className="px-8 py-4 bg-white hover:bg-slate-light text-primary font-sans font-black text-sm tracking-wider uppercase rounded-full shadow-lg transition-all duration-300 hover:scale-102 text-center"
              >
                View our pricing
              </Link>
              
              <a
                href="tel:1234567890"
                className="flex items-center justify-center gap-3 text-white font-sans text-base font-bold group py-2"
              >
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span>123 456-7890</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

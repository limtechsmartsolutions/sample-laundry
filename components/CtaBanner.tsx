"use client";

import Image from "next/image";
import Link from "next/link";

export default function CtaBanner() {
  const checklist = [
    "Free pickup & next-day delivery",
    "Eco-safe, premium detergents only",
    "100% satisfaction guarantee",
  ];

  return (
    <section id="pricing" className="w-full bg-white py-12 px-6 md:px-12 relative overflow-hidden">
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
                  alt="Happy customer with folded laundry basket"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
              </div>
              
              {/* Overlaid Orange Pricing Badge */}
              <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-accent-orange flex flex-col items-center justify-center text-white border-4 border-white shadow-xl rotate-12 scale-90 sm:scale-100 animate-bounce z-10">
                <span className="font-sans text-[10px] font-black uppercase tracking-wider">Start At</span>
                <span className="font-sans text-2xl font-black mt-0.5">$19.99</span>
              </div>
            </div>
          </div>

          {/* Right Column: CTA Texts, Checklist, Action Buttons */}
          <div className="lg:col-span-7 flex flex-col items-start text-white relative z-10">
            
            {/* Header Badge */}
            <div className="bg-white/15 text-white border border-white/10 px-4 py-1.5 rounded-full font-sans text-xs font-bold tracking-wide mb-6">
              Hassle-Free Cleaning
            </div>

            {/* Title */}
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight max-w-xl">
              Ready for hassle-free laundry?
            </h2>

            {/* Description */}
            <p className="font-sans text-sm sm:text-base text-white/80 mt-4 leading-relaxed max-w-md">
              Save time and enjoy freshly cleaned, perfectly folded garments delivered directly to you. Place your first order today.
            </p>

            {/* Checklist */}
            <ul className="mt-8 space-y-3.5 w-full">
              {checklist.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-sans text-sm sm:text-base font-bold text-white">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Button Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 mt-10 w-full sm:w-auto">
              <Link
                href="#order"
                className="px-8 py-4 bg-white hover:bg-slate-light text-primary font-sans font-black text-sm tracking-wider uppercase rounded-full shadow-lg transition-all duration-300 hover:scale-102 text-center"
              >
                Order now
              </Link>
              
              <a
                href="tel:+15550192834"
                className="flex items-center justify-center gap-3 text-white font-sans text-base font-bold group py-2"
              >
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span>+1 (555) 019-2834</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

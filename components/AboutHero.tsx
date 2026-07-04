"use client";

import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="w-full bg-white pt-16 pb-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Top Grid: Title & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          
          {/* Left Column: Heading */}
          <div className="lg:col-span-7">
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy leading-tight tracking-tight">
              Your trusted partner for quality laundry care
            </h1>
          </div>

          {/* Right Column: Stats block */}
          <div className="lg:col-span-5 flex flex-row items-center gap-12 sm:gap-16 lg:justify-end">
            
            {/* Stat 1 */}
            <div className="flex flex-col">
              <div className="flex items-baseline">
                <span className="font-sans font-black text-4xl sm:text-5xl text-navy">99</span>
                <span className="font-sans font-black text-3xl sm:text-4xl text-accent-orange">%</span>
              </div>
              <span className="font-sans text-xs text-slate-500 font-bold uppercase tracking-wider mt-2.5">
                Customer satisfaction
              </span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col">
              <div className="flex items-baseline">
                <span className="font-sans font-black text-4xl sm:text-5xl text-navy">55</span>
                <span className="font-sans font-black text-3xl sm:text-4xl text-accent-orange">+</span>
              </div>
              <span className="font-sans text-xs text-slate-500 font-bold uppercase tracking-wider mt-2.5">
                Laundry machines
              </span>
            </div>

          </div>

        </div>

        {/* Middle: Large Panoramic Panoramic Team Image */}
        <div className="relative w-full aspect-[21/9] sm:aspect-[24/9] rounded-[32px] overflow-hidden shadow-2xl border-4 border-slate-50">
          <Image
            src="/team.png"
            alt="Laundry service team standing together in laundry workroom"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
          
          {/* Floating Pill Overlay (Bottom Right) */}
          <div className="absolute bottom-6 right-6 bg-white py-2.5 px-4 rounded-full shadow-lg flex items-center gap-2 border border-slate-50 cursor-pointer hover:scale-102 transition-transform duration-300">
            <span className="font-sans text-xs font-black text-navy uppercase tracking-wider">Meet the team</span>
            <div className="w-5 h-5 rounded-full bg-navy text-white flex items-center justify-center">
              <svg className="w-3 h-3 transform rotate-90" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom: Centered Description Intro Box */}
        <div className="w-full flex justify-center mt-16">
          <div className="max-w-3xl text-center">
            <p className="font-sans text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
              At Launclean, we&apos;re committed to making your laundry experience as easy and convenient as possible. With years of expertise, state-of-the-art equipment, and eco-friendly practices, we treat your clothes with the utmost care and deliver freshness with every wash.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

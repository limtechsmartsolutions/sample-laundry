"use client";

import Image from "next/image";
import Link from "next/link";

interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function Features() {
  const features: FeatureItem[] = [
    {
      title: "Biodegradable Agents",
      description: "We exclusively utilize non-toxic, health-safe detergents to safeguard your skin and the ecosystem.",
      icon: (
        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
        </svg>
      ),
    },
    {
      title: "Certified Care",
      description: "Our skilled specialists treat every garment type with custom water heat, soap blends, and tumble speeds.",
      icon: (
        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Fast Turnaround",
      description: "Need fresh clothes quickly? We assure a strict one-day turnaround for all standard washing packages.",
      icon: (
        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-6 md:px-12 relative overflow-hidden">
      
      {/* Decorative bubbles */}
      <div className="absolute top-[30%] right-[3%] w-20 h-20 rounded-full bg-primary/5 filter blur-lg pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Feature Lists */}
        <div className="lg:col-span-6 flex flex-col items-start w-full">
          <h2 className="font-sans text-xs font-bold text-primary uppercase tracking-widest">
            Our Key Strengths
          </h2>
          <p className="font-sans text-3xl sm:text-4xl font-extrabold text-navy mt-3 leading-tight">
            Reimagined garment care with modern tools
          </p>
          <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed max-w-md">
            We combine premium care with absolute convenience to bring you a superior cleaning experience.
          </p>

          {/* Features Check List */}
          <div className="mt-8 space-y-6 w-full">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4">
                
                {/* Circular Icon Holder */}
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  {feature.icon}
                </div>

                <div>
                  <h3 className="font-sans font-extrabold text-base sm:text-lg text-navy">
                    {feature.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed max-w-md">
                    {feature.description}
                  </p>
                </div>

              </div>
            ))}
          </div>

          {/* CTA Link */}
          <div className="mt-10">
            <Link
              href="#order"
              className="px-8 py-3.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-full font-sans text-sm tracking-wider uppercase shadow-lg shadow-primary/25 hover:shadow-primary/35 hover:scale-102 transition-all duration-300 inline-block"
            >
              Schedule Now
            </Link>
          </div>

        </div>

        {/* Right Column: Image of Wash Area */}
        <div className="lg:col-span-6 relative w-full flex justify-center">
          
          <div className="relative w-full max-w-md aspect-[4/5] rounded-[32px] overflow-hidden border-4 border-slate-50 shadow-2xl">
            <Image
              src="/why-us.png"
              alt="Woman smelling clean towels in front of washing machine"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 500px"
            />
            
            {/* Overlay badge (Bottom left) */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl flex items-center gap-3.5 border border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-accent-orange/10 flex items-center justify-center text-accent-orange flex-shrink-0">
                <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="font-sans font-bold text-xs text-navy uppercase tracking-wide">Organic Wash</p>
                <p className="font-sans text-[10px] text-slate-500 font-medium mt-0.5">Soft on threads, fierce on dirt</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

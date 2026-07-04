"use client";

import Image from "next/image";

interface ValueItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function AboutWhoWeAre() {
  const values: ValueItem[] = [
    {
      title: "Advanced cleaning techniques",
      description: "We use the latest methods to ensure your clothes are cleaned thoroughly and safely.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12a4 4 0 0 1 8 0" />
          <circle cx="12" cy="12" r="1" />
          <circle cx="15" cy="10" r="0.5" />
          <circle cx="9" cy="14" r="0.5" />
        </svg>
      ),
    },
    {
      title: "Eco-friendly products",
      description: "We prioritize your health and the environment by using non-toxic, biodegradable detergents.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
          <path d="M12 8v8" />
        </svg>
      ),
    },
    {
      title: "Professional handling",
      description: "Every garment is treated with care, from washing to folding and packaging.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M20.38 3.46L16 2.03a2 2 0 00-1.25 0l-4.38 1.43a2 2 0 01-1.25 0L4.74 2.03a1 1 0 00-1.3 1.15l1.62 8.12a4 4 0 003.92 3.2h6.04a4 4 0 003.92-3.2l1.62-8.12a1 1 0 00-1.18-1.72z" />
          <path d="M12 14.5v6" />
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        
        {/* Top Section: Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image */}
          <div className="lg:col-span-6 relative w-full flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/3] sm:aspect-[4/3] rounded-[32px] overflow-hidden border-4 border-slate-50 shadow-2xl">
              <Image
                src="/hero-image.png"
                alt="Assistant loading washing machines in laundry room"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </div>
          </div>

          {/* Right Column: Narrative content */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            {/* Who We Are Badge */}
            <div className="bg-accent-orange/10 text-accent-orange px-4 py-1.5 rounded-full font-sans text-xs font-extrabold tracking-wide mb-6">
              Who we are
            </div>

            {/* Title */}
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight tracking-tight">
              From humble beginnings to a trusted brand
            </h2>

            {/* Paragraphs */}
            <p className="font-sans text-sm sm:text-base text-slate-500 mt-6 leading-relaxed">
              Launclean was founded with a simple idea: to make laundry day easier for everyone. What started as a small, local service has grown into a trusted name in laundry care, serving hundreds of satisfied customers.
            </p>
            <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
              Our journey has been fueled by a passion for quality and a commitment to customer satisfaction. We continuously refine our methods and expand our team to bring you the best service possible.
            </p>

          </div>

        </div>

        {/* Bottom Section: Core Values Cards (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full pt-12 border-t border-slate-100">
          {values.map((value, idx) => (
            <div key={idx} className="flex flex-col items-center text-center px-4">
              
              {/* Circular Icon */}
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                {value.icon}
              </div>

              {/* Value Title */}
              <h3 className="font-sans font-extrabold text-lg sm:text-xl text-navy">
                {value.title}
              </h3>

              {/* Value Description */}
              <p className="font-sans text-xs sm:text-sm text-slate-500 mt-3.5 leading-relaxed">
                {value.description}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

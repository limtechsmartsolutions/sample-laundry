"use client";

export default function ServicesHero() {
  return (
    <section className="w-full bg-white pt-20 pb-10 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Our Services Badge */}
        <div className="bg-accent-orange/10 text-accent-orange px-4 py-1.5 rounded-full font-sans text-xs font-extrabold tracking-wide mb-6">
          Our services
        </div>

        {/* Section Headline */}
        <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy leading-tight tracking-tight max-w-3xl">
          A comprehensive range of services
        </h1>

      </div>
    </section>
  );
}

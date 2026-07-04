import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full bg-slate-light overflow-hidden py-16 lg:py-24 px-6 md:px-12">
      {/* Decorative background bubble shapes (lavender/blue circles) */}
      <div className="absolute -bottom-10 left-[5%] w-36 h-36 rounded-full bg-primary/5 filter blur-xl pointer-events-none" />
      <div className="absolute -bottom-16 left-[12%] w-48 h-48 rounded-full bg-primary/5 filter blur-lg pointer-events-none" />
      <div className="absolute -bottom-8 left-[22%] w-28 h-28 rounded-full bg-primary/5 filter blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Text & Rating & Buttons */}
        <div className="lg:col-span-6 flex flex-col items-start">
          
          {/* Badge Pill */}
          <div className="bg-accent-orange/10 text-accent-orange px-4 py-1.5 rounded-full font-sans text-xs font-extrabold tracking-wide flex items-center gap-1.5 mb-6 shadow-sm border border-accent-orange/10">
            <span className="text-sm">★</span>
            <span>Top-tier &amp; Budget-friendly</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy leading-tight tracking-tight max-w-xl">
            Elite garment care delivered right to your home.
          </h1>

          {/* Subtitle Description */}
          <p className="font-sans text-sm sm:text-base text-slate-500 mt-6 leading-relaxed max-w-md">
            We pick up, professionally wash, and return your clothes within a day. Revel in crisp, pristine attire effortlessly.
          </p>

          {/* CTA & Review Metrics */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-8 w-full sm:w-auto">
            <Link
              href="#order"
              className="w-full sm:w-auto px-8 py-3.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-full font-sans text-sm tracking-wider uppercase shadow-lg shadow-primary/25 hover:shadow-primary/35 hover:scale-102 transition-all duration-300 text-center"
            >
              Book Service
            </Link>

            {/* Star Rating Info */}
            <div className="flex items-center gap-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="font-sans text-sm font-bold text-navy">4.8</span>
              <span className="font-sans text-xs text-slate-500 font-medium">
                (120+ reviews)
              </span>
            </div>
          </div>

        </div>

        {/* Right Column: Large Photo & Small Overlay Card */}
        <div className="lg:col-span-6 relative w-full flex justify-center lg:justify-end">
          
          {/* Main Woman Laundry Photo */}
          <div className="relative w-full max-w-md aspect-[4/5] rounded-[32px] overflow-hidden border-4 border-white shadow-2xl">
            <Image
              src="/about-us.png"
              alt="Smiling laundry assistant holding clean towels"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 500px"
            />
          </div>

          {/* Superimposed Small Services Card (Bottom Right overlay) */}
          <div className="absolute bottom-6 right-6 sm:-right-4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-50 max-w-xs group cursor-pointer hover:scale-102 transition-transform duration-300">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
              <Image
                src="/hero-image.png"
                alt="Washing services icon"
                fill
                className="object-cover"
                sizes="60px"
              />
            </div>
            <div>
              <p className="font-sans font-bold text-xs text-navy uppercase tracking-wider">
                Expert Solutions
              </p>
              <Link
                href="#services"
                className="flex items-center gap-1 font-sans text-xs font-bold text-primary mt-1"
              >
                <span>Explore catalog</span>
                <span className="transform group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

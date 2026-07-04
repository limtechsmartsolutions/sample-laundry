"use client";

import Image from "next/image";

interface ServiceDetailHeroProps {
  title: string;
  description: string;
  image: string;
}

export default function ServiceDetailHero({ title, description, image }: ServiceDetailHeroProps) {
  return (
    <section className="w-full bg-white pt-16 pb-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Title & Description Header */}
        <div className="max-w-3xl mb-12">
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy leading-tight tracking-tight">
            {title}
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-500 mt-6 leading-relaxed">
            {description}
          </p>
        </div>

        {/* 2-Image Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          
          {/* Image 1: Service Image */}
          <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden border-4 border-slate-50 shadow-xl">
            <Image
              src={image}
              alt="Loading garments into washing machine"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 600px"
            />
          </div>

          {/* Image 2: Smiling Assistant */}
          <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden border-4 border-slate-50 shadow-xl">
            <Image
              src="/service7.png"
              alt="Smiling laundry assistant in apron standing in shop"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 600px"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

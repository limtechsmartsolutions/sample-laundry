"use client";

import Image from "next/image";

interface ProblemItem {
  title: string;
  description: string;
}

interface ServiceDetailSolvesProps {
  title: string;
  problems: ProblemItem[];
}

export default function ServiceDetailSolves({ title, problems }: ServiceDetailSolvesProps) {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Image with Iron */}
        <div className="lg:col-span-6 relative w-full flex justify-center">
          <div className="relative w-full max-w-md aspect-[4/5] rounded-[32px] overflow-hidden border-4 border-slate-50 shadow-2xl">
            <Image
              src="/about-us2.png"
              alt="Woman smiling holding iron and clean clothes stack"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 500px"
            />
          </div>
        </div>

        {/* Right Column: Title and Bullet Lists */}
        <div className="lg:col-span-6 flex flex-col items-start w-full">
          
          {/* Section Title */}
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight tracking-tight">
            {title}
          </h2>

          {/* Bullet Points */}
          <div className="mt-8 space-y-6 w-full">
            {problems.map((problem, index) => {
              const numStr = String(index + 1).padStart(2, "0");
              return (
                <div key={index} className="flex items-start gap-4 p-4 border border-slate-50 rounded-2xl hover:bg-slate-light/40 transition-colors">
                  
                  {/* Orange Number Badge */}
                  <div className="w-9 h-9 rounded-xl bg-accent-orange/10 text-accent-orange flex items-center justify-center flex-shrink-0 font-sans font-extrabold text-sm mt-0.5">
                    {numStr}
                  </div>

                  <div>
                    <h3 className="font-sans font-extrabold text-base sm:text-lg text-navy leading-tight">
                      {problem.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                      {problem.description}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

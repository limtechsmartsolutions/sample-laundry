"use client";

import { useState } from "react";
import Image from "next/image";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const steps: ProcessStep[] = [
    {
      number: "01",
      title: "Request collection",
      description: "Select a suitable date and pickup slot via our simple online portal. We will retrieve your items right from your desk or doorstep.",
    },
    {
      number: "02",
      title: "Garment treatment",
      description: "Our textile experts examine your laundry, target stubborn spots, and wash using bio-friendly agents and commercial-grade washers.",
    },
    {
      number: "03",
      title: "Next-day return",
      description: "In less than a day, your garments are neatly packed, folded, and returned to your home, clean and ready for immediate wear.",
    },
  ];

  const stats = [
    { value: "99%", label: "Happy Customers" },
    { value: "4.8★", label: "Quality Score" },
    { value: "55+", label: "Locations Served" },
  ];

  return (
    <section id="about" className="w-full bg-white py-20 px-6 md:px-12 relative overflow-hidden">
      
      {/* Decorative bubbles */}
      <div className="absolute top-[10%] left-[5%] w-16 h-16 rounded-full bg-primary/5 filter blur-md animate-pulse pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-24 h-24 rounded-full bg-primary/5 filter blur-lg pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Top Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center w-full">
          
          {/* Left Column: Image Stack */}
          <div className="lg:col-span-6 relative w-full flex justify-center">
            
            <div className="relative w-full max-w-md aspect-[4/5] rounded-[32px] overflow-hidden border-4 border-slate-50 shadow-2xl">
              <Image
                src="/about-us2.png"
                alt="Washing denim shirt with premium soap bubbles"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
              
              {/* Overlap badge */}
              <div className="absolute top-6 left-6 bg-primary/95 backdrop-blur-sm text-white px-5 py-2.5 rounded-2xl shadow-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="font-sans font-bold text-xs uppercase tracking-wider">Quick 24-Hour Return</span>
              </div>
            </div>

          </div>

          {/* Right Column: Accordion Process Steps */}
          <div className="lg:col-span-6 flex flex-col items-start w-full">
            <h2 className="font-sans text-xs font-bold text-primary uppercase tracking-widest">
              Our Simple Method
            </h2>
            <p className="font-sans text-3xl sm:text-4xl font-extrabold text-navy mt-3 leading-tight">
              Garment care made simple
            </p>
            <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed max-w-md">
              Caring for your clothes is now completely effortless. Complete our three easy stages and enjoy more free time.
            </p>

            {/* Accordion Steps List */}
            <div className="mt-8 space-y-4 w-full">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`border border-slate-100 rounded-2xl p-5 cursor-pointer transition-all duration-300 ${
                      isActive ? "bg-slate-light border-primary/20 shadow-md shadow-slate-100" : "bg-white hover:bg-slate-light/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className={`font-sans font-extrabold text-lg sm:text-xl ${isActive ? "text-primary" : "text-slate-300"}`}>
                          {step.number}
                        </span>
                        <h3 className="font-sans font-extrabold text-base sm:text-lg text-navy">
                          {step.title}
                        </h3>
                      </div>
                      <span className={`transform transition-transform duration-300 ${isActive ? "rotate-180 text-primary" : "text-slate-400"}`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </div>

                    {/* Expandable description body */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isActive ? "max-h-40 mt-3 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="font-sans text-sm text-slate-500 leading-relaxed pl-9">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Metrics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-4xl mt-20 pt-10 border-t border-slate-100">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <span className="font-sans font-black text-4xl sm:text-5xl text-primary tracking-tight">
                {stat.value}
              </span>
              <span className="font-sans text-xs sm:text-sm text-slate-500 font-bold uppercase tracking-wider mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

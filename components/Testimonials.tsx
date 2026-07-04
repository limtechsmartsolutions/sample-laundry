"use client";

import { useState } from "react";
import Image from "next/image";

interface Testimonial {
  name: string;
  role: string;
  rating: number;
  text: string;
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      name: "Jacqueline Miller",
      role: "Marketing Director",
      rating: 5,
      text: "Launclean has completely upgraded my weekly routine! Their home delivery service is incredibly punctual, leaving my clothing soft and smelling great. Their care for heavy wool coats was absolutely outstanding.",
    },
    {
      name: "Marcus Vance",
      role: "Software Engineer",
      rating: 5,
      text: "The simplicity of requesting a wash online and getting it delivered the following afternoon is unparalleled. Warm customer service, polite staff, and perfect cleaning quality every run.",
    },
    {
      name: "Sophia Chen",
      role: "Fashion Designer",
      rating: 5,
      text: "I am very meticulous when it comes to washing and pressing my apparel, but Launclean surpassed my standards. Their advanced care handles fine lace and silks with exceptional precision.",
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full bg-slate-light py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute top-[20%] right-[-10%] w-72 h-72 rounded-full bg-primary/5 filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-72 h-72 rounded-full bg-accent-orange/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Avatars & Metrics */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <h2 className="font-sans text-xs font-bold text-primary uppercase tracking-widest">
            Reviews
          </h2>
          <p className="font-sans text-3xl sm:text-4xl font-extrabold text-navy mt-3 leading-tight">
            Feedback from our community
          </p>
          <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed max-w-md">
            Hundreds of families, professionals, and corporate partners rely on Launclean to keep their wardrobes spotless and fresh.
          </p>

          {/* Social Proof Avatars */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex -space-x-3.5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="relative w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-md">
                  <Image
                    src="/profile-picture.png"
                    alt={`Customer Avatar ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-white bg-primary flex items-center justify-center text-white font-sans text-xs font-bold shadow-md">
                +10k
              </div>
            </div>

            <div>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4.5 h-4.5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-600 font-semibold mt-1">
                4.8/5 based on 1,200+ reviews
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Main Testimonial Card Slider */}
        <div className="lg:col-span-7 w-full">
          <div className="bg-white border border-slate-100 rounded-[32px] p-8 sm:p-12 shadow-xl shadow-slate-100/50 relative flex flex-col justify-between min-h-[300px]">
            
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 text-primary/10 select-none">
              <svg className="w-16 h-16 fill-current" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            <div>
              {/* Star rating for the review */}
              <div className="flex text-amber-400 gap-0.5">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Review Text */}
              <p className="font-sans text-base sm:text-lg text-navy font-medium mt-6 leading-relaxed italic">
                &ldquo;{testimonials[currentIndex].text}&rdquo;
              </p>
            </div>

            {/* Slider footer containing author details and arrow navs */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100">
              
              {/* Author Info */}
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-slate-100 flex-shrink-0">
                  <Image
                    src="/profile-picture.png"
                    alt={testimonials[currentIndex].name}
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm sm:text-base text-navy">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="font-sans text-xs text-slate-500 font-medium">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </div>

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-slate-200 hover:border-primary hover:bg-primary/5 flex items-center justify-center text-slate-500 hover:text-primary transition-all active:scale-95"
                  aria-label="Previous testimonial"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full border border-slate-200 hover:border-primary hover:bg-primary/5 flex items-center justify-center text-slate-500 hover:text-primary transition-all active:scale-95"
                  aria-label="Next testimonial"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function BookNowFaq() {
  const [openIndexes, setOpenIndexes] = useState<number[]>([0]); // First FAQ open by default

  const leftFaqs: FaqItem[] = [
    {
      question: "What services do you offer?",
      answer: "We provide a range of laundry services, including washing, drying, ironing, and dry cleaning.",
    },
    {
      question: "What is your turnaround time?",
      answer: "Standard turnaround time is 24 hours. Express same-day service is available upon request.",
    },
    {
      question: "Do you offer any discounts or promotions?",
      answer: "Yes, we offer weekly subscription discounts and holiday promotions. Sign up for our newsletter to stay updated.",
    },
  ];

  const rightFaqs: FaqItem[] = [
    {
      question: "How do I schedule a pickup?",
      answer: "You can schedule a pickup online through our website, mobile app, or by calling our customer service line.",
    },
    {
      question: "How do I pay for services?",
      answer: "We accept all major credit cards, debit cards, Apple Pay, and Google Pay through our secure online payment system.",
    },
  ];

  const toggleFaq = (globalIndex: number) => {
    if (openIndexes.includes(globalIndex)) {
      setOpenIndexes(openIndexes.filter((idx) => idx !== globalIndex));
    } else {
      setOpenIndexes([...openIndexes, globalIndex]);
    }
  };

  return (
    <section className="w-full bg-[#F5F7FB] py-20 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* FAQ Title */}
        <div className="text-center mb-16">
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        {/* 2-Column FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl">
          
          {/* Left Column (Index 0, 1, 2) */}
          <div className="flex flex-col gap-4">
            {leftFaqs.map((faq, idx) => {
              const globalIdx = idx; // 0, 1, 2
              const isOpen = openIndexes.includes(globalIdx);
              return (
                <div
                  key={globalIdx}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(globalIdx)}
                    className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-sans font-bold text-sm sm:text-base text-navy">
                      {faq.question}
                    </span>
                    <span className={`transform transition-transform duration-300 text-slate-400 ${isOpen ? "rotate-180 text-primary" : ""}`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-40 border-t border-slate-100/60 p-6" : "max-h-0"
                    }`}
                  >
                    <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column (Index 3, 4) */}
          <div className="flex flex-col gap-4">
            {rightFaqs.map((faq, idx) => {
              const globalIdx = idx + 3; // 3, 4
              const isOpen = openIndexes.includes(globalIdx);
              return (
                <div
                  key={globalIdx}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(globalIdx)}
                    className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-sans font-bold text-sm sm:text-base text-navy">
                      {faq.question}
                    </span>
                    <span className={`transform transition-transform duration-300 text-slate-400 ${isOpen ? "rotate-180 text-primary" : ""}`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-40 border-t border-slate-100/60 p-6" : "max-h-0"
                    }`}
                  >
                    <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {faq.answer}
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

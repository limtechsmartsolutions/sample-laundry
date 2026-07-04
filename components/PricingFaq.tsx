"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function PricingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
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
    {
      question: "How do I schedule a pickup?",
      answer: "You can schedule a pickup online through our website, mobile app, or by calling our customer service line.",
    },
    {
      question: "How do I pay for services?",
      answer: "We accept all major credit cards, debit cards, Apple Pay, and Google Pay through our secure online payment system.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#F5F7FB] py-20 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className="w-full space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
              >
                {/* FAQ Header (Button Toggle) */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none hover:bg-slate-50 transition-colors"
                >
                  <span className="font-sans font-bold text-sm sm:text-base text-navy">
                    {faq.question}
                  </span>
                  
                  {/* Chevron arrow indicator */}
                  <span className={`transform transition-transform duration-300 text-slate-400 ${isOpen ? "rotate-180 text-primary" : ""}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {/* FAQ Body (Expandable Answer) */}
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
    </section>
  );
}

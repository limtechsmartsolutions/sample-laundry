"use client";

import { useState } from "react";

export default function BookNowForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been sent successfully.`);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="w-full relative overflow-hidden bg-gradient-to-b from-white from-45% to-navy to-45% pb-20">
      <div className="max-w-7xl mx-auto flex flex-col items-center px-6">
        
        {/* Top Header Content (Over White Background) */}
        <div className="text-center max-w-2xl pt-16 mb-12">
          <h1 className="font-sans text-4xl sm:text-5xl font-extrabold text-navy leading-tight tracking-tight">
            We&apos;re here to help!
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
            Have questions, need assistance, or want to provide feedback? Feel free to reach out to us through any of the methods below.
          </p>
        </div>

        {/* Overlapping Booking / Contact Form Card */}
        <div className="w-full max-w-4xl bg-white border border-slate-100 rounded-[36px] p-6 sm:p-10 shadow-2xl relative z-10 mb-16">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            {/* Input fields grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Name */}
              <div className="flex flex-col">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  className="w-full bg-slate-light border border-slate-100 focus:border-primary/55 focus:ring-1 focus:ring-primary/20 rounded-2xl py-3.5 px-5 font-sans text-sm text-navy placeholder-slate-400 focus:outline-none transition-all"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="w-full bg-slate-light border border-slate-100 focus:border-primary/55 focus:ring-1 focus:ring-primary/20 rounded-2xl py-3.5 px-5 font-sans text-sm text-navy placeholder-slate-400 focus:outline-none transition-all"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="w-full bg-slate-light border border-slate-100 focus:border-primary/55 focus:ring-1 focus:ring-primary/20 rounded-2xl py-3.5 px-5 font-sans text-sm text-navy placeholder-slate-400 focus:outline-none transition-all"
                />
              </div>

              {/* Subject */}
              <div className="flex flex-col">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                  className="w-full bg-slate-light border border-slate-100 focus:border-primary/55 focus:ring-1 focus:ring-primary/20 rounded-2xl py-3.5 px-5 font-sans text-sm text-navy placeholder-slate-400 focus:outline-none transition-all"
                />
              </div>

            </div>

            {/* Message Textarea */}
            <div className="flex flex-col">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
                rows={5}
                required
                className="w-full bg-slate-light border border-slate-100 focus:border-primary/55 focus:ring-1 focus:ring-primary/20 rounded-3xl py-3.5 px-5 font-sans text-sm text-navy placeholder-slate-400 focus:outline-none transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-start">
              <button
                type="submit"
                className="px-8 py-3.5 bg-primary hover:bg-primary-dark text-white font-sans font-bold text-sm tracking-wider uppercase rounded-2xl shadow-md transition-all active:scale-97"
              >
                Submit
              </button>
            </div>

          </form>
        </div>

        {/* 4-Column Contact Cards (Rendered Over Navy Background) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-5xl text-white pt-6">
          
          {/* Card 1: Phone */}
          <div className="flex flex-col items-center text-center px-4 group">
            <div className="w-12 h-12 rounded-full bg-accent-orange flex items-center justify-center mb-4 shadow-lg shadow-accent-orange/20 group-hover:scale-105 transition-transform duration-300">
              <svg className="w-5.5 h-5.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="font-sans font-extrabold text-lg text-white">Phone</h3>
            <a href="tel:+11234567890" className="font-sans text-xs sm:text-sm text-slate-300 mt-2 hover:text-primary transition-colors">
              +1 (123) 456-7890
            </a>
          </div>

          {/* Card 2: Email */}
          <div className="flex flex-col items-center text-center px-4 group">
            <div className="w-12 h-12 rounded-full bg-accent-orange flex items-center justify-center mb-4 shadow-lg shadow-accent-orange/20 group-hover:scale-105 transition-transform duration-300">
              <svg className="w-5.5 h-5.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-sans font-extrabold text-lg text-white">Email</h3>
            <a href="mailto:support@launclean.com" className="font-sans text-xs sm:text-sm text-slate-300 mt-2 hover:text-primary transition-colors">
              support@launclean.com
            </a>
          </div>

          {/* Card 3: Address */}
          <div className="flex flex-col items-center text-center px-4 group">
            <div className="w-12 h-12 rounded-full bg-accent-orange flex items-center justify-center mb-4 shadow-lg shadow-accent-orange/20 group-hover:scale-105 transition-transform duration-300">
              <svg className="w-5.5 h-5.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <circle cx="12" cy="11" r="3" />
              </svg>
            </div>
            <h3 className="font-sans font-extrabold text-lg text-white">Address</h3>
            <p className="font-sans text-xs sm:text-sm text-slate-300 mt-2 max-w-[200px] leading-relaxed">
              123 Fresh Laundry St., Suite 456, Nashville, CA 78901, USA
            </p>
          </div>

          {/* Card 4: Business hours */}
          <div className="flex flex-col items-center text-center px-4 group">
            <div className="w-12 h-12 rounded-full bg-accent-orange flex items-center justify-center mb-4 shadow-lg shadow-accent-orange/20 group-hover:scale-105 transition-transform duration-300">
              <svg className="w-5.5 h-5.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3 className="font-sans font-extrabold text-lg text-white">Business hours</h3>
            <p className="font-sans text-xs sm:text-sm text-slate-300 mt-2 max-w-[200px] leading-relaxed">
              Monday - Friday, 9:00 am - 6:00 pm
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

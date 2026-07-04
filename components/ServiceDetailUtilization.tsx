"use client";

export default function ServiceDetailUtilization() {
  const col1 = [
    "Time-saving convenience",
    "Expert stain removal",
    "Subscription models",
    "On-demand cleaning",
  ];

  const col2 = [
    "Professional care for special items",
    "Bulk laundry needs",
    "Eco-friendly practices",
  ];

  return (
    <section className="w-full bg-white py-16 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto flex flex-col">
        
        {/* Title */}
        <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-navy leading-snug tracking-tight">
          How do people typically utilize laundry services?
        </h2>

        {/* Description */}
        <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
          Our comprehensive laundry service is designed to meet all your clothing care needs with professionalism and convenience. From everyday laundry to specialty items, we provide a range of services to ensure your garments are clean, fresh, and well-maintained.
        </p>

        {/* Checklist Grid (2 columns on desktop/tablet, stacked on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 w-full mt-8 pb-10 border-b border-slate-100">
          
          {/* Column 1 */}
          <ul className="space-y-4">
            {col1.map((item, index) => (
              <li key={index} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-sans text-sm sm:text-base font-bold text-navy">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* Column 2 */}
          <ul className="space-y-4">
            {col2.map((item, index) => (
              <li key={index} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-sans text-sm sm:text-base font-bold text-navy">
                  {item}
                </span>
              </li>
            ))}
          </ul>

        </div>

        {/* Bottom subtext summary block */}
        <p className="font-sans text-sm text-slate-500 mt-10 leading-relaxed">
          We offer a range of services, including Wash &amp; Fold, Dry Cleaning, Specialty Care, and more, ensuring every item receives the attention it deserves. With our commitment to quality and customer satisfaction.
        </p>

      </div>
    </section>
  );
}

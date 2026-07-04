"use client";

interface PriceItem {
  name: string;
  price: string;
}

export default function PricingTable() {
  const column1: PriceItem[] = [
    { name: "Arm/Leg Warmer", price: "$8.00" },
    { name: "Coat (Designer)", price: "$14.00" },
    { name: "Dress (Children)", price: "$9.00" },
    { name: "Dress (Formal)", price: "$12.00" },
    { name: "Gloves", price: "$5.00" },
    { name: "Handkerchief", price: "$4.00" },
    { name: "Jacket (Down)", price: "$20.00" },
  ];

  const column2: PriceItem[] = [
    { name: "Raincoat (With Lining)", price: "$25.00" },
    { name: "Shirt (Designer)", price: "$10.00" },
    { name: "Shorts", price: "$7.00" },
    { name: "Sweater (Cashmere)", price: "$8.00" },
    { name: "Shawl", price: "$11.00" },
    { name: "Jeans", price: "$8.00" },
    { name: "Lab Coat", price: "$8.00" },
  ];

  return (
    <section className="w-full bg-white py-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Main Price Table Box */}
        <div className="w-full max-w-5xl bg-white border border-slate-100/80 rounded-[36px] p-6 sm:p-10 shadow-lg shadow-slate-100/50">
          
          {/* Light Orange Header Banner */}
          <div className="w-full bg-[#FFEFEB] rounded-2xl py-5 px-6 mb-12 flex justify-center text-center">
            <h2 className="font-sans font-black text-2xl sm:text-3xl text-[#1E293B] tracking-tight">
              Price table
            </h2>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6 w-full">
            
            {/* Column 1 */}
            <div className="flex flex-col gap-5">
              {column1.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-1.5 border-b border-dashed border-slate-100 hover:border-primary/20 transition-colors">
                  <span className="font-sans font-semibold text-sm sm:text-base text-slate-700">
                    {item.name}
                  </span>
                  
                  {/* Dotted separator connector line */}
                  <div className="flex-1 border-b border-dotted border-slate-200 mx-4 h-2 opacity-50" />

                  <span className="font-sans font-bold text-sm sm:text-base text-navy">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-5">
              {column2.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-1.5 border-b border-dashed border-slate-100 hover:border-primary/20 transition-colors">
                  <span className="font-sans font-semibold text-sm sm:text-base text-slate-700">
                    {item.name}
                  </span>
                  
                  {/* Dotted separator connector line */}
                  <div className="flex-1 border-b border-dotted border-slate-200 mx-4 h-2 opacity-50" />

                  <span className="font-sans font-bold text-sm sm:text-base text-navy">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";

interface ServiceCard {
  title: string;
  description: string;
  slug: string;
  image: string;
}

export default function ServicesList() {
  const services: ServiceCard[] = [
    {
      title: "Wash & fold",
      slug: "wash-and-fold",
      description: "Perfect for everyday laundry. We wash, dry, and fold your clothes with precision.",
      image: "/service1.png",
    },
    {
      title: "Dry cleaning",
      slug: "dry-cleaning",
      description: "Professional dry-cleaning for your delicate fabrics and formal wear.",
      image: "/service2.png",
    },
    {
      title: "Specialty care",
      slug: "specialty-care",
      description: "Have unique fabrics? We provide custom care for items like wool, silk, and more.",
      image: "/service3.png",
    },
    {
      title: "Delivery & pickup",
      slug: "delivery-and-pickup",
      description: "Your laundry, on your schedule. We pick it up and deliver right to your door.",
      image: "/service4.png",
    },
    {
      title: "Stain removal",
      slug: "stain-removal",
      description: "Our experts use advanced techniques to treat and remove stubborn stains from your garments.",
      image: "/service5.png",
    },
    {
      title: "Ironing service",
      slug: "ironing-service",
      description: "Our ironing service ensures your clothes always look their best.",
      image: "/service6.png",
    },
  ];

  return (
    <section className="w-full bg-[#F5F7FB] py-16 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Services Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link
              key={index}
              href={`/services/${service.slug}`}
              className="bg-white border border-slate-100/80 rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col hover:-translate-y-1 block cursor-pointer"
            >
              
              {/* Top Half: Card Image */}
              <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-103 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                />
              </div>

              {/* Bottom Half: Card content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="font-sans font-extrabold text-xl text-navy group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-slate-500 mt-3 leading-relaxed">
                  {service.description}
                </p>
              </div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

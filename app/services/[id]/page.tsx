import Navbar from "@/components/Navbar";
import ServiceDetailHero from "@/components/ServiceDetailHero";
import ServiceDetailUtilization from "@/components/ServiceDetailUtilization";
import ServiceDetailSolves from "@/components/ServiceDetailSolves";
import AboutCta from "@/components/AboutCta";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";

interface ProblemItem {
  title: string;
  description: string;
}

interface ServiceData {
  title: string;
  description: string;
  solvesTitle: string;
  problems: ProblemItem[];
  image: string;
}

const servicesDataset: Record<string, ServiceData> = {
  "wash-and-fold": {
    title: "Wash & fold",
    description: "Our Wash & Fold service provides a hassle-free laundry solution tailored to fit your busy lifestyle. Simple drop off your laundry, and we'll handle the rest. From washing and drying to neatly folding your clothes, we ensure each item is cleaned to perfection and ready to wear.",
    solvesTitle: "Problems wash & fold solves",
    problems: [
      {
        title: "Time Constraints",
        description: "Busy schedules often leave little time for laundry. Wash & Fold frees up your valuable time, allowing you to focus on what matters most.",
      },
      {
        title: "Space Limitations",
        description: "Living in apartments or small homes without laundry facilities can be challenging.",
      },
      {
        title: "Quality Concerns",
        description: "Achieving professional laundry results at home can be difficult. Wash & Fold ensures your clothes receive expert care.",
      },
      {
        title: "Convenience",
        description: "Coordinating laundry around your daily routine can be inconvenient. Wash & Fold offers easy scheduling.",
      },
    ],
    image: "/service1.png",
  },
  "dry-cleaning": {
    title: "Dry cleaning",
    description: "Our Dry Cleaning service provides a professional dry chemical cleaning solution tailored to fit your busy lifestyle. Simple drop off your delicate fabrics, and we'll handle the rest.",
    solvesTitle: "Problems dry cleaning solves",
    problems: [
      {
        title: "Fabric Sensitivity",
        description: "Delicate silks, wools, and laces can expand or shrink in water. Dry cleaning protects fiber structure.",
      },
      {
        title: "Hard Stains",
        description: "Chemical solvent processing removes oils and tough stains that water cannot penetrate.",
      },
      {
        title: "Finishing Care",
        description: "Our dry cleaning includes meticulous pressing so items return crisp, clean, and ready for work.",
      },
      {
        title: "Garment Longevity",
        description: "Washing suits or formal dresses regularly damages them; dry cleaning extends their lifespan.",
      },
    ],
    image: "/service2.png",
  },
  "specialty-care": {
    title: "Specialty care",
    description: "Have unique fabrics? We provide custom care for items like wool, silk, leather, wedding gowns, and other delicate apparel.",
    solvesTitle: "Problems specialty care solves",
    problems: [
      {
        title: "Delicate Trims",
        description: "Beads, sequins, and embroidery can tear in standard washers. We inspect and treat items by hand.",
      },
      {
        title: "Leather & Suede",
        description: "These materials dry out and crack in regular laundry. Specialty solvents restore their natural oils.",
      },
      {
        title: "Yellowing Gowns",
        description: "Wedding gowns and family heirlooms yellow over time if not chemically preserved and boxed properly.",
      },
      {
        title: "Vintage Fabrics",
        description: "Older garments have weak seams that require gentle hand-wash processes and custom temperature drying.",
      },
    ],
    image: "/service3.png",
  },
  "delivery-and-pickup": {
    title: "Delivery & pickup",
    description: "Your laundry, on your schedule. We pick it up and deliver it right back to your door, perfectly cleaned and folded.",
    solvesTitle: "Problems delivery & pickup solves",
    problems: [
      {
        title: "Transport Issues",
        description: "Carrying bulky laundry bags to a laundromat is tiring and time-consuming, especially in bad weather.",
      },
      {
        title: "Calendar Clashes",
        description: "Busy calendars make it hard to visit laundry shops. We coordinate pickup windows around you.",
      },
      {
        title: "Distance Limits",
        description: "Not having a reliable laundry shop nearby is a challenge. We cover the entire city service area.",
      },
      {
        title: "Contactless Needs",
        description: "Need contactless options? Leave your laundry bags on your porch; we will handle the rest.",
      },
    ],
    image: "/service4.png",
  },
  "stain-removal": {
    title: "Stain removal",
    description: "Our experts use advanced, fabric-safe stain treatment techniques to treat and remove stubborn stains from your garments.",
    solvesTitle: "Problems stain removal solves",
    problems: [
      {
        title: "Setting Stains",
        description: "Washing and drying stained clothes makes the stain permanent. We treat stains before the wash cycle.",
      },
      {
        title: "Color Bleeding",
        description: "Harsh household bleaches ruin colored clothing. We use color-safe enzyme treatments.",
      },
      {
        title: "Ink & Grease",
        description: "Oil-based stains do not wash out with soap. We dissolve them using professional-grade solvents.",
      },
      {
        title: "Fabric Damage",
        description: "Aggressive scrubbing ruins fabric texture. We lift stains gently using steam and custom brushes.",
      },
    ],
    image: "/service5.png",
  },
  "ironing-service": {
    title: "Ironing service",
    description: "Our ironing service ensures your clothes always look their absolute best, pressed with crisp creases and zero wrinkles.",
    solvesTitle: "Problems ironing service solves",
    problems: [
      {
        title: "Wrinkled Appearance",
        description: "Wrinkled clothes look unprofessional. Our hot press treatment ensures flawless presentation.",
      },
      {
        title: "Time Waste",
        description: "Ironing a week's worth of shirts takes hours. Let us handle it so you can relax.",
      },
      {
        title: "Fabric Burns",
        description: "Incorrect iron settings burn delicate silk or nylon. We verify heat settings for every item.",
      },
      {
        title: "Collapsing Collars",
        description: "Shirts lose their shape after washes. We press and starch collars to keep them standing crisp.",
      },
    ],
    image: "/service6.png",
  },
};

type Params = Promise<{ id: string }>;

export async function generateStaticParams() {
  return [
    { id: "wash-and-fold" },
    { id: "dry-cleaning" },
    { id: "specialty-care" },
    { id: "delivery-and-pickup" },
    { id: "stain-removal" },
    { id: "ironing-service" },
  ];
}

export default async function ServiceDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const service = servicesDataset[id];

  if (!service) {
    notFound();
  }

  // 3 Values list items
  const values = [
    {
      title: "Advanced cleaning techniques",
      description: "We use the latest methods to ensure your clothes are cleaned thoroughly and safely.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12a4 4 0 0 1 8 0" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      ),
    },
    {
      title: "Eco-friendly products",
      description: "We prioritize your health and the environment by using non-toxic, biodegradable detergents.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
          <path d="M12 8v8" />
        </svg>
      ),
    },
    {
      title: "Professional handling",
      description: "Every garment is treated with care, from washing to folding and packaging.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M20.38 3.46L16 2.03a2 2 0 00-1.25 0l-4.38 1.43a2 2 0 01-1.25 0L4.74 2.03a1 1 0 00-1.3 1.15l1.62 8.12a4 4 0 003.92 3.2h6.04a4 4 0 003.92-3.2l1.62-8.12a1 1 0 00-1.18-1.72z" />
          <path d="M12 14.5v6" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        
        {/* Hero Section */}
        <ServiceDetailHero title={service.title} description={service.description} image={service.image} />
        
        {/* Utilization Section */}
        <ServiceDetailUtilization />
        
        {/* Solves Section */}
        <ServiceDetailSolves title={service.solvesTitle} problems={service.problems} />
        
        {/* Reusable values block */}
        <section className="w-full bg-white py-16 px-6 md:px-12 relative overflow-hidden border-t border-slate-100/60">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
            {values.map((value, idx) => (
              <div key={idx} className="flex flex-col items-center text-center px-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="font-sans font-extrabold text-lg sm:text-xl text-navy">
                  {value.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-500 mt-3.5 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <AboutCta />

      </main>
      <Footer />
    </div>
  );
}

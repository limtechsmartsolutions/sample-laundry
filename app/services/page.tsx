import Navbar from "@/components/Navbar";
import ServicesHero from "@/components/ServicesHero";
import ServicesList from "@/components/ServicesList";
import ServicesCta from "@/components/ServicesCta";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Our Services - Launclean",
  description: "Explore our range of laundry services, from Wash & Fold and Dry Cleaning to Specialty Care, Stain Removal, and Ironing.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <ServicesHero />
        <ServicesList />
        <ServicesCta />
      </main>
      <Footer />
    </div>
  );
}

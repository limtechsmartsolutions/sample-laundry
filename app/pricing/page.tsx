import Navbar from "@/components/Navbar";
import PricingPlans from "@/components/PricingPlans";
import PricingCustomCta from "@/components/PricingCustomCta";
import PricingTable from "@/components/PricingTable";
import PricingFaq from "@/components/PricingFaq";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Pricing Plans - Launclean",
  description: "Check out our affordable laundry plans, individual item price list, and FAQs. Find the perfect cleaning subscription for you.",
};

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <PricingPlans />
        <PricingCustomCta />
        <PricingTable />
        <PricingFaq />
      </main>
      <Footer />
    </div>
  );
}

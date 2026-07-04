import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Process />
        <Features />
        <Testimonials />
        <CtaBanner />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

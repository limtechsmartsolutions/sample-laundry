import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import AboutWhoWeAre from "@/components/AboutWhoWeAre";
import AboutTeam from "@/components/AboutTeam";
import AboutCta from "@/components/AboutCta";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us - Launclean",
  description: "Learn more about Launclean, our humble beginnings, values, team members, and professional laundry care standard.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <AboutHero />
        <AboutWhoWeAre />
        <AboutTeam />
        <AboutCta />
      </main>
      <Footer />
    </div>
  );
}

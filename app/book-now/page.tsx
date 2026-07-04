import Navbar from "@/components/Navbar";
import BookNowForm from "@/components/BookNowForm";
import BookNowFaq from "@/components/BookNowFaq";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Book Now - Launclean",
  description: "Get in touch with Launclean for questions, support, or feedback. Use our booking form or reach out directly via phone or email.",
};

export default function BookNowPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <BookNowForm />
        <BookNowFaq />
      </main>
      <Footer />
    </div>
  );
}

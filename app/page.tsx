import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Story from "@/components/Story";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Process from "@/components/Process";
import Subscription from "@/components/Subscription";
import Testimonials from "@/components/Testimonials";
import LeadForm from "@/components/LeadForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Story />
        <Products />
        <Features />
        <Process />
        <Subscription />
        <Testimonials />
        <LeadForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

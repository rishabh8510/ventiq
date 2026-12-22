import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Projects from "@/components/Projects";
import WhyChooseUs from "@/components/WhyChooseUs";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import JourneyTabs from "@/components/JourneyTabs";
import FeaturesGrid from "@/components/FeaturesGrid";
import CtaStats from "@/components/CtaStats";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-clip">
      <Header />
      <Hero />
      <Services />
      <About />
      <Projects />
      <WhyChooseUs />
      <Pricing />
      <Testimonials />
      <JourneyTabs />
      <FeaturesGrid />
      <CtaStats />
      <Blog />
      <Footer />
    </main>
  );
}

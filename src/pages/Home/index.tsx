import About from "@/components/Home/About";
import Banner from "@/components/Home/Banner/Banner";
import FAQ from "@/components/Home/FAQ";
import HowItWorks from "@/components/Home/HowItWork";
import Pricing from "@/components/Home/Pricing";
import Rules from "@/components/Home/Rules";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      {/* Hero Section */}
      <Banner />
      <About />
      <HowItWorks />
      <Pricing />
      <Rules />
      <FAQ />
    </div>
  );
}

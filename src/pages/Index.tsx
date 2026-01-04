import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TaglineSection from "@/components/TaglineSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import ProductRangeSection from "@/components/ProductRangeSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <TaglineSection />
      <WhatWeDoSection />
      <ProductRangeSection />
      <ShowcaseSection />
      <PricingSection />
      <Footer />
    </main>
  );
};

export default Index;

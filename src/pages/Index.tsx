import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import Appeals from "@/components/Appeals";
import SponsorChild from "@/components/SponsorChild";
import ImpactStories from "@/components/ImpactStories";
import OurWork from "@/components/OurWork";
import GetInvolved from "@/components/GetInvolved";
import StatsSection from "@/components/StatsSection";
import CallToAction from "@/components/CallToAction";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import DonateWidget from "@/components/DonateWidget";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      
      {/* Mobile Donate Section - Top */}
      <div className="lg:hidden container mx-auto px-4 py-6">
        <DonateWidget />
      </div>
      
      <Appeals />
      
      <div className="lg:grid lg:grid-cols-[1fr_400px] lg:gap-8 container mx-auto px-4 relative">
        <div>
          <SponsorChild />
          <ImpactStories />
          <StatsSection />
          <OurWork />
          <GetInvolved />
        </div>
        
        {/* Sticky Donate Widget - Desktop Only */}
        <div id="donate" className="hidden lg:block">
          <div className="sticky top-24">
            <DonateWidget />
          </div>
        </div>
      </div>

      <CallToAction />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;

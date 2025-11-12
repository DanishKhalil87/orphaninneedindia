import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary to-accent text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="h-16 w-16 mx-auto mb-6 fill-white" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Start Your Impact Today
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Every child deserves love, education, and hope for the future. 
            Your contribution can transform a life starting right now.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              variant="secondary"
              size="xl"
              className="hover-scale shadow-strong"
              asChild
            >
              <a href="#donate">
                Donate Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-primary transition-spring"
              asChild
            >
              <a href="/get-involved">Explore Other Ways to Help</a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/20">
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-white/80">Tax Deductible</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-white/80">Secure Donations</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold mb-2">4.9★</div>
              <div className="text-white/80">Donor Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

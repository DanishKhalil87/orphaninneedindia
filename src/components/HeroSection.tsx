import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import heroMain from "@/assets/orphan-home-banner-7-v2.webp";
import heroEducation from "@/assets/orphan-banner-image-5.webp";
import heroCare from "@/assets/orphan-banner-image-1.webp";

const HeroSection = () => {
  const heroSlides = [
    {
      image: heroMain,
      alt: "Children in education program",
      title: "Give Hope to Orphaned Children in India",
      description: "Your generosity provides orphans with education, nutrition, healthcare, and a loving home. Together, we can create lasting change.",
    },
    {
      image: heroEducation,
      alt: "Children studying together",
      title: "Empower Through Education",
      description: "Support quality education for orphaned children. Every child deserves the opportunity to learn, grow, and achieve their dreams.",
    },
    {
      image: heroCare,
      alt: "Happy children in care",
      title: "Transform Lives with Love",
      description: "Provide orphans with a safe, nurturing environment. Your support creates lasting positive change in their lives.",
    },
  ];

  return (
    <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
      {/* Background Carousel */}
      <Carousel
        className="absolute inset-0"
        opts={{ loop: true }}
      >
        <CarouselContent>
          {heroSlides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[600px] lg:h-[700px]">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 hidden lg:flex" />
        <CarouselNext className="right-4 hidden lg:flex" />
      </Carousel>

      {/* Content - Static Overlay */}
      <div className="relative h-full container mx-auto px-4 pointer-events-none">
        <div className="flex h-full items-center">
          <div className="max-w-2xl animate-fade-in pointer-events-auto">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Heart className="h-4 w-4 text-white fill-white" />
              <span className="text-white text-sm font-medium">Transforming Lives Since 2003</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {heroSlides[0].title}
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-xl">
              {heroSlides[0].description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" asChild>
                <a href="#donate">
                  Donate Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white hover:text-foreground"
                asChild
              >
                <a href="#impact">See Our Impact</a>
              </Button>
            </div>

            {/* Impact Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">15,000+</div>
                <div className="text-sm text-white/80">Children Supported</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">50+</div>
                <div className="text-sm text-white/80">Active Programs</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">20</div>
                <div className="text-sm text-white/80">Years of Service</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

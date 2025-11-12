import { useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DonateWidget from "@/components/DonateWidget";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Heart, Users, Droplet } from "lucide-react";
import appealWinterImage from "@/assets/appeal-winter-orphans.jpg";

const AppealPage = () => {
  const { slug } = useParams();

  // This would normally come from an API or CMS based on the slug
  const appealData = {
    title: "Winter Emergency Appeal",
    subtitle: "Help Families Survive the Harsh Winter",
    description: "Thousands of families are facing a brutal winter without adequate shelter, heating, or warm clothing. Your donation can provide life-saving warmth and supplies to those in desperate need.",
    videoUrl: "https://www.youtube.com/embed/jV_QWmRmB34?si=5mSXQ7-KXx-KQ-ug",
    raised: 45000,
    goal: 100000,
    impactStats: [
      { icon: Heart, value: "5,000+", label: "Families Helped" },
      { icon: Users, value: "15,000+", label: "People Reached" },
      { icon: Droplet, value: "100+", label: "Communities" },
    ],
    gallery: [
      { url: "/assets/winter-gallery-1.webp", alt: "Winter relief distribution" },
      { url: "/assets/winter-gallery-2.webp", alt: "Families receiving aid" },
      { url: "/assets/winter-gallery-3.webp", alt: "Winter supplies" },
      { url: "/assets/winter-gallery-4.webp", alt: "Community support" },
      { url: "/assets/winter-gallery-5.webp", alt: "Children receiving help" },
      { url: "/assets/winter-gallery-6.webp", alt: "Relief efforts" },
    ],
  };

  const percentageRaised = (appealData.raised / appealData.goal) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={appealWinterImage} 
            alt="Children in winter needing help"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground drop-shadow-lg">
              {appealData.title}
            </h1>
            <p className="text-xl md:text-2xl text-foreground/90 mb-8 drop-shadow-md">
              {appealData.subtitle}
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="lg:grid lg:grid-cols-[1fr_400px] lg:gap-8">
          <div className="space-y-12">
            {/* Description Section */}
            <section>
              <Card className="p-8">
                <h2 className="text-3xl font-bold mb-4 text-foreground">About This Appeal</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {appealData.description}
                </p>
              </Card>
            </section>

            {/* Video Section */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Watch Our Impact</h2>
              <Card className="overflow-hidden">
                <div className="relative aspect-video bg-muted group">
                  <iframe
                    className="w-full h-full"
                    src={appealData.videoUrl}
                    title="Appeal Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </Card>
            </section>

            {/* Impact Stats */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Our Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {appealData.impactStats.map((stat, index) => (
                  <Card key={index} className="p-6 text-center hover:shadow-strong transition-shadow">
                    <stat.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Image Gallery */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {appealData.gallery.map((image, index) => (
                  <Card key={index} className="overflow-hidden group cursor-pointer">
                    <div className="relative aspect-square">
                      <img
                        src={image.url}
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Call to Action */}
            <section>
              <Card className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 text-center">
                <h2 className="text-3xl font-bold mb-4 text-foreground">
                  Make a Difference Today
                </h2>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Every donation, no matter the size, brings hope and relief to families in need. 
                  Join us in making a lasting impact.
                </p>
                <Button size="lg" className="lg:hidden">
                  Donate Now
                </Button>
              </Card>
            </section>
          </div>

          {/* Sticky Donate Widget - Desktop */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <DonateWidget />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Donate Widget */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur border-t z-40">
        <Button className="w-full" size="lg">
          Donate Now
        </Button>
      </div>

      <Footer />
    </div>
  );
};

export default AppealPage;

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, ArrowRight } from "lucide-react";
import DonationPopup from "@/components/DonationPopup";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Child {
  id: string;
  name: string;
  age: number;
  location: string;
  story: string;
  monthlySupport: number;
  imageUrl: string;
}

const SponsorChild = () => {
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const children: Child[] = [
    {
      id: "1",
      name: "Ishan Bupender",
      age: 5,
      location: "Mumbai, Maharashtra",
      story: "Dreams of becoming a teacher to help other children learn",
      monthlySupport: 1500,
      imageUrl: "/assets/Ishan-bhupender-1.webp",
    },
    {
      id: "2",
      name: "Vidhya Naresh",
      age: 7,
      location: "Delhi, NCR",
      story: "Passionate about science and wants to become an engineer",
      monthlySupport: 1500,
      imageUrl: "/assets/vidhya-naresh-image.webp",
    },
    {
      id: "3",
      name: "Tehzeeb Manzoor",
      age: 15,
      location: "Jammu & Kashmir, India",
      story: "Loves art and painting, aspires to be an artist one day",
      monthlySupport: 1500,
      imageUrl: "/assets/tehzeeb-image.webp",
    },
    {
      id: "4",
      name: "Sadiya Nazir Lone",
      age: 13,
      location: "Jammu & Kashmir, India",
      story: "Enthusiastic about sports and dreams of representing India",
      monthlySupport: 1500,
      imageUrl: "/assets/sadiya-image.webp",
    },
  ];

  const handleSponsorClick = (child: Child) => {
    setSelectedChild(child);
    setIsPopupOpen(true);
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="secondary" className="mb-4 text-base px-4 py-1">
            Sponsor a Child
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Change a Child's Life Forever
          </h2>
          <p className="text-lg text-muted-foreground">
            For just ₹1,500 per month, you can provide a child with education, nutrition, 
            healthcare, and a loving environment to grow and thrive.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {children.map((child) => (
              <CarouselItem key={child.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card
                  className="overflow-hidden hover-lift transition-spring h-full"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={child.imageUrl}
                      alt={child.name}
                      className="w-full h-full object-cover transition-smooth hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-bold">{child.name}</h3>
                        <p className="text-sm text-muted-foreground">{child.age} years old</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                      <MapPin className="h-3 w-3" />
                      <span>{child.location}</span>
                    </div>
                    <p className="text-sm mb-4 line-clamp-2">{child.story}</p>
                    <div className="pt-4 border-t">
                      <div className="flex items-baseline justify-between mb-3">
                        <span className="text-sm text-muted-foreground">Monthly Support</span>
                        <span className="text-xl font-bold text-primary">₹{child.monthlySupport}</span>
                      </div>
                      <Button
                        variant="default"
                        className="w-full transition-spring"
                        size="sm"
                        onClick={() => handleSponsorClick(child)}
                      >
                        Sponsor Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12" />
          <CarouselNext className="hidden md:flex -right-12" />
        </Carousel>

        <div className="text-center mt-12">
          <Button variant="secondary" size="lg">
            View All Children
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {selectedChild && (
        <DonationPopup
          open={isPopupOpen}
          onOpenChange={setIsPopupOpen}
          title={`Sponsor ${selectedChild.name}`}
          description={`${selectedChild.story}. Help ${selectedChild.name} by providing monthly support.`}
          defaultAmount={selectedChild.monthlySupport / 100}
          fundId={`child-${selectedChild.id}`}
          type="sponsorship"
        />
      )}
    </section>
  );
};

export default SponsorChild;

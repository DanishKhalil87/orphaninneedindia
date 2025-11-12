import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import DonationPopup from "@/components/DonationPopup";
import { toast } from "sonner";

interface Appeal {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  donationAmount: number;
}

const Appeals = () => {
  const [selectedAppeal, setSelectedAppeal] = useState<Appeal | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const appeals: Appeal[] = [
    {
      id: 1,
      title: "Winter Emergency Appeal",
      description: "Help us provide warm clothing, blankets, and heating to vulnerable children during the harsh winter months.",
      imageUrl: "/assets/winter-featured.webp",
      donationAmount: 50
    },
    {
      id: 2,
      title: "Emergency Food Support",
      description: "Provide nutritious meals and food packages to children and families facing food insecurity across India.",
      imageUrl: "/assets/food-featured.webp",
      donationAmount: 35
    },
    {
      id: 3,
      title: "Education Support Fund",
      description: "Support school fees, supplies, and tutoring for orphaned children to continue their education.",
      imageUrl: "/assets/education-featured.webp",
      donationAmount: 45
    },
    {
      id: 4,
      title: "Medical Care Appeal",
      description: "Provide essential medical treatment, medicines, and health checkups for children in need.",
      imageUrl: "/assets/ourwork-ourprogram-medicalsupport-thumbnail-photo.webp",
      donationAmount: 60
    }
  ];

  const handleDonateClick = (appeal: Appeal) => {
    setSelectedAppeal(appeal);
    setIsPopupOpen(true);
  };

  return (
    <section className="py-16 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Current Appeals</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Support our urgent campaigns to help children in crisis. Every donation makes a real difference.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {appeals.map((appeal) => (
              <CarouselItem key={appeal.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card 
                  className="h-full transition-all duration-300 hover:shadow-strong"
                >
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <img 
                      src={appeal.imageUrl} 
                      alt={appeal.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{appeal.title}</h3>
                    <p className="text-muted-foreground line-clamp-4">{appeal.description}</p>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 flex gap-2">
                    <Button
                      variant="default"
                      className="flex-1"
                      onClick={() => handleDonateClick(appeal)}
                    >
                      Donate
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => toast.info("Learn more coming soon!")}
                    >
                      Learn More
                    </Button>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>

        <div className="text-center mt-8">
          <Button variant="secondary" size="lg" className="shadow-medium hover:shadow-strong">
            View All Appeals
          </Button>
        </div>
      </div>

      {selectedAppeal && (
        <DonationPopup
          open={isPopupOpen}
          onOpenChange={setIsPopupOpen}
          title={selectedAppeal.title}
          description={selectedAppeal.description}
          defaultAmount={selectedAppeal.donationAmount}
          fundId={`appeal-${selectedAppeal.id}`}
          type="appeal"
        />
      )}
    </section>
  );
};

export default Appeals;

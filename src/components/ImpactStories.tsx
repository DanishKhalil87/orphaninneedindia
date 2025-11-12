import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play } from "lucide-react";
import impactEducation from "@/assets/hajra-mulshu-listl-thumbnail.webp";
import impactFood from "@/assets/ismat-list-thiumbnail-photo.webp";
import impactWater from "@/assets/hajira-begum-mulshulla-thumbnail-photo.webp";

interface Story {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  hasVideo?: boolean;
}

const ImpactStories = () => {
  const stories: Story[] = [
    {
      id: "1",
      title: "Amira",
      category: "Medical Aid",
      excerpt:
        "Amira’s world shattered when her husband passed away in a terminal illness, leaving her and their 10-year-old son, Ali, alone and vulnerable.",
      image: impactEducation,
      hasVideo: false,
    },
    {
      id: "2",
      title: "Ismat",
      category: "Medical Aid",
      excerpt:
        "Ismat, faced unimaginable tragedy when her husband passed away suddenly due to high blood pressure on October 13, 2022.",
      image: impactFood,
      hasVideo: true,
    },
    {
      id: "3",
      title: "Mehjoora Kreeri",
      category: "Medical Aid",
      excerpt:
        "This widowed lady has faced immense hardship since the tragic loss of her husband in an accident in 2019. With no steady income, her family’s well-being hangs in the balance.",
      image: impactWater,
      hasVideo: true,
    },
  ];

  return (
    <section id="impact" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="outline" className="mb-4 text-base px-4 py-1 border-primary text-primary">
            Real Impact Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Your Donations Create Lasting Change
          </h2>
          <p className="text-lg text-muted-foreground">
            Every contribution, no matter the size, transforms lives. These are the real stories 
            of hope, resilience, and transformation made possible by supporters like you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story) => (
            <Card key={story.id} className="overflow-hidden hover-lift group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                />
                {story.hasVideo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-smooth">
                    <div className="bg-white rounded-full p-4 shadow-strong group-hover:scale-110 transition-spring">
                      <Play className="h-8 w-8 text-primary fill-primary" />
                    </div>
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-white">{story.category}</Badge>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 line-clamp-2">{story.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">{story.excerpt}</p>
                <Button variant="link" className="p-0 h-auto font-semibold group/btn">
                  {story.hasVideo ? "Watch Story" : "Read More"}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-smooth" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg">
            View All Stories
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ImpactStories;

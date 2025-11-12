import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Calendar, Trophy, Building2 } from "lucide-react";

interface InvolveArea {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
}

const GetInvolved = () => {
  const involveAreas: InvolveArea[] = [
    {
      id: "1",
      title: "Fundraising",
      description: "Start your own fundraising initiative or join an existing campaign to help fund our life-changing projects. Every rupee raised transforms lives.",
      icon: <DollarSign className="h-8 w-8" />,
      iconBg: "bg-primary/10 text-primary",
    },
    {
      id: "2",
      title: "Our Events",
      description: "Participate in our charity galas, awareness walks, and community events. Join us to support and spread awareness for our cause.",
      icon: <Calendar className="h-8 w-8" />,
      iconBg: "bg-secondary/10 text-secondary",
    },
    {
      id: "3",
      title: "Challenges",
      description: "Take on personal challenges like marathons, cycling, or mountain climbing. Turn your passion into purpose and raise funds while achieving your goals.",
      icon: <Trophy className="h-8 w-8" />,
      iconBg: "bg-accent/10 text-accent",
    },
    {
      id: "4",
      title: "Corporate Giving",
      description: "Partner with us through corporate donations, matching gifts, or employee volunteer programs. Make social responsibility part of your company culture.",
      icon: <Building2 className="h-8 w-8" />,
      iconBg: "bg-primary/10 text-primary",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Get Involved
          </h2>
          <p className="text-lg text-muted-foreground">
            Join us to make a direct impact on the lives of orphaned children. 
            Here are effective ways you can contribute and transform lives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {involveAreas.map((area) => (
            <Card
              key={area.id}
              className="p-6 hover-lift group cursor-pointer text-center"
            >
              <div className={`${area.iconBg} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-spring`}>
                {area.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{area.title}</h3>
              <p className="text-muted-foreground mb-4">{area.description}</p>
              <Button variant="link" className="p-0 h-auto font-semibold text-primary">
                Learn More →
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;

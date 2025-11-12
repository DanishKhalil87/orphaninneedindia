import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import workSponsorship from "@/assets/work-sponsorship.png";
import workEducation from "@/assets/work-education.png";
import workFood from "@/assets/work-food.png";
import workWater from "@/assets/work-water.png";
import workMedical from "@/assets/work-medical.png";
import workCare from "@/assets/work-care.png";

interface WorkArea {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconBg: string;
}

const OurWork = () => {
  const workAreas: WorkArea[] = [
    {
      id: "1",
      title: "Orphan Sponsorship",
      description: "Direct monthly support for orphaned children covering education, health, and basic needs.",
      icon: workSponsorship,
      iconBg: "bg-primary/10",
    },
    {
      id: "2",
      title: "Education",
      description: "School supplies, uniforms, tutoring, and scholarships to ensure every child gets quality education.",
      icon: workEducation,
      iconBg: "bg-secondary/10",
    },
    {
      id: "3",
      title: "Food Aid",
      description: "Nutritious meals and food packages for vulnerable families and orphanages across India.",
      icon: workFood,
      iconBg: "bg-accent/10",
    },
    {
      id: "4",
      title: "Water Aid",
      description: "Clean water wells, filtration systems, and sanitation facilities for communities in need.",
      icon: workWater,
      iconBg: "bg-primary/10",
    },
    {
      id: "5",
      title: "Medical Aid",
      description: "Healthcare services, medicines, and medical checkups for children and families.",
      icon: workMedical,
      iconBg: "bg-secondary/10",
    },
    {
      id: "6",
      title: "Orphan Care",
      description: "Comprehensive care programs providing shelter, emotional support, and life skills training.",
      icon: workCare,
      iconBg: "bg-accent/10",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Our Work Across India
          </h2>
          <p className="text-lg text-muted-foreground">
            We provide comprehensive support to orphans and vulnerable children through 
            multiple programs addressing their immediate needs and long-term development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workAreas.map((area) => (
            <Card
              key={area.id}
              className="p-6 hover-lift group cursor-pointer"
            >
              <div className={`${area.iconBg} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-spring`}>
                <img 
                  src={area.icon} 
                  alt={area.title}
                  className="w-10 h-10 object-contain"
                />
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

export default OurWork;

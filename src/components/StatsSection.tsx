import statsOrphans from "@/assets/stats-orphans.png";
import statsFood from "@/assets/stats-food.png";
import statsWinter from "@/assets/stats-winter.png";
import statsMedical from "@/assets/stats-medical.png";
import statsWater from "@/assets/stats-water.png";
import statsHouse from "@/assets/stats-house.png";

interface Stat {
  id: string;
  number: string;
  label: string;
  icon: string;
}

const StatsSection = () => {
  const stats: Stat[] = [
    {
      id: "1",
      number: "6000+",
      label: "Orphans Nurtured",
      icon: statsOrphans,
    },
    {
      id: "2",
      number: "20000+",
      label: "Widows Benefited from Food Programs",
      icon: statsFood,
    },
    {
      id: "3",
      number: "30000+",
      label: "Winter Kits Distributed",
      icon: statsWinter,
    },
    {
      id: "4",
      number: "1000+",
      label: "Patients Supported Medically",
      icon: statsMedical,
    },
    {
      id: "5",
      number: "100+",
      label: "Water Wells Distributed",
      icon: statsWater,
    },
    {
      id: "6",
      number: "100+",
      label: "Houses Constructed",
      icon: statsHouse,
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Our Impact in Numbers
          </h2>
          <p className="text-lg text-muted-foreground">
            We're fostering hope and nurturing 6000+ orphans, dedicated to supporting 
            and transforming young lives in India.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="text-center group hover-lift cursor-pointer"
            >
              <div className="mb-4 flex justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <img 
                  src={stat.icon} 
                  alt={stat.label}
                  className="w-20 h-20 md:w-24 md:h-24 object-contain"
                />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <p className="text-muted-foreground text-sm md:text-base font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

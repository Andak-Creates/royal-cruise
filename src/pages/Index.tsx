import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ShipCard from "@/components/ShipCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Import ship images
import starOfSeas from "@/assets/star-of-seas.jpg";
import iconOfSeas from "@/assets/icon-of-seas.jpg";
import utopiaOfSeas from "@/assets/utopia-of-seas.jpg";
import legendOfSeas from "@/assets/legend-of-seas.jpg";

const Index = () => {
  const newShips = [
    { name: "Legend of the Seas", image: legendOfSeas },
    { name: "Star of the Seas", image: starOfSeas },
    { name: "Utopia of the Seas", image: utopiaOfSeas },
    { name: "Icon of the Seas", image: iconOfSeas },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        {/* New to the Fleet Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              New to the Fleet
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Discover our newest and most innovative cruise ships, featuring cutting-edge technology, 
              world-class entertainment, and unprecedented onboard experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {newShips.map((ship, index) => (
              <ShipCard
                key={ship.name}
                name={ship.name}
                image={ship.image}
                className={`animate-float`}
                style={{ animationDelay: `${index * 0.2}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center py-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl">
          <h3 className="text-3xl font-bold text-primary mb-4">
            Ready to Set Sail?
          </h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Make the most out of every moment at sea while traveling onboard the world's best cruise ships, 
            loaded from bow to stern with game-changing thrills.
          </p>
          <Button size="lg" className="ocean-button text-lg px-8 py-4">
            Explore All Ships
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </section>
      </main>
    </div>
  );
};

export default Index;

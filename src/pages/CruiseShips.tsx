import Header from "@/components/Header";
import ShipCard from "@/components/ShipCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

// Import ship images
import starOfSeas from "@/assets/star-of-seas.jpg";
import iconOfSeas from "@/assets/icon-of-seas.jpg";
import utopiaOfSeas from "@/assets/utopia-of-seas.jpg";
import legendOfSeas from "@/assets/legend-of-seas.jpg";
import heroImage from "@/assets/hero-cruise-ship.jpg";

const CruiseShips = () => {
  const newShips = [
    { name: "Legend of the Seas", image: legendOfSeas },
    { name: "Star of the Seas", image: starOfSeas },
    { name: "Utopia of the Seas", image: utopiaOfSeas },
    { name: "Icon of the Seas", image: iconOfSeas },
  ];

  const shipClasses = [
    "All Ships",
    "Icon Class", 
    "Oasis Class",
    "Voyager Class",
    "Explorer Class",
    "Freedom Class",
    "Radiance Class",
    "Vision Class"
  ];

  const popularShips = [
    { name: "Wonder of the Seas", image: starOfSeas },
    { name: "Symphony of the Seas", image: iconOfSeas },
    { name: "Harmony of the Seas", image: utopiaOfSeas },
    { name: "Allure of the Seas", image: legendOfSeas },
    { name: "Oasis of the Seas", image: starOfSeas },
    { name: "Adventure of the Seas", image: iconOfSeas },
    { name: "Navigator of the Seas", image: utopiaOfSeas },
    { name: "Mariner of the Seas", image: legendOfSeas },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden hero-ocean">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Royal Caribbean cruise ships"
            className="w-full h-full object-cover animate-wave"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-float">
            DISCOVER THE BEST
            <span className="block text-accent">CRUISE SHIPS</span>
          </h1>
          
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            There are so many reasons to get excited about a Royal Caribbean® cruise. 
            Choose from itineraries that take you to top-rated vacation destinations, 
            from sun-soaked Caribbean isles to ancient temples in Asia and everywhere in between.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        {/* Search and Filter Section */}
        <section className="mb-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  placeholder="Search for a ship..." 
                  className="pl-10 py-3 text-lg"
                />
              </div>
              <Button size="lg" className="ocean-button px-8">
                <Filter className="w-5 h-5 mr-2" />
                Filter Ships
              </Button>
            </div>

            {/* Ship Class Filters */}
            <div className="flex flex-wrap gap-3 justify-center">
              {shipClasses.map((shipClass, index) => (
                <Button
                  key={shipClass}
                  variant={index === 0 ? "default" : "outline"}
                  className={index === 0 ? "ocean-button" : ""}
                >
                  {shipClass}
                </Button>
              ))}
            </div>
          </div>
        </section>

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
                className="animate-float"
                style={{ animationDelay: `${index * 0.2}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </section>

        {/* Popular Ships Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Popular Ships
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore our most beloved vessels, each offering unique adventures and unforgettable experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularShips.map((ship, index) => (
              <ShipCard
                key={ship.name}
                name={ship.name}
                image={ship.image}
                className="animate-float"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </section>

        {/* Ship Classes Info */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl">
            <h3 className="text-2xl font-bold text-primary mb-4">Icon Class</h3>
            <p className="text-muted-foreground mb-6">
              The newest class featuring the most innovative ships at sea
            </p>
            <Button className="ocean-button">
              Explore Icon Class
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-accent/5 to-primary/5 rounded-2xl">
            <h3 className="text-2xl font-bold text-primary mb-4">Oasis Class</h3>
            <p className="text-muted-foreground mb-6">
              The world's largest cruise ships with neighborhoods at sea
            </p>
            <Button className="ocean-button">
              Explore Oasis Class
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl">
            <h3 className="text-2xl font-bold text-primary mb-4">Voyager Class</h3>
            <p className="text-muted-foreground mb-6">
              Adventure-packed ships with unique onboard experiences
            </p>
            <Button className="ocean-button">
              Explore Voyager Class
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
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
            Find Your Perfect Ship
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </section>
      </main>
    </div>
  );
};

export default CruiseShips;
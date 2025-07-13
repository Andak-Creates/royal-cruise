import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-cruise-ship.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden hero-ocean">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Royal Caribbean cruise ship aerial view"
          className="w-full h-full object-cover animate-wave"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-float">
          DISCOVER THE BEST
          <span className="block text-accent">CRUISE SHIPS</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
          There are so many reasons to get excited about a Royal Caribbean® cruise. 
          Choose from itineraries that take you to top-rated vacation destinations, 
          from sun-soaked Caribbean isles to ancient temples in Asia and everywhere in between.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="ocean-button text-lg px-8 py-4">
            Find Your Cruise
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            className="text-black border-white/30 hover:bg-white/10 hover:text-white text-lg px-8 py-4 backdrop-blur-sm bg-white/20"
          >
            <Play className="mr-2 w-5 h-5" />
            Watch Video
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 animate-bounce">
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll to explore</span>
          <div className="w-px h-8 bg-white/30"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
import Header from "@/components/Header";
import DealCard from "@/components/DealCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import dealsHero from "@/assets/deals-hero.jpg";
import cococayParadise from "@/assets/cococay-paradise.jpg";
import caribbeanBeach from "@/assets/caribbean-beach.jpg";
import mediterranean from "@/assets/mediterranean.jpg";
import alaskaCruise from "@/assets/alaska-cruise.jpg";

const CruiseDeals = () => {
  const featuredDeals = [
    {
      title: "WEEKEND GETAWAYS",
      subtitle: "PERFECT DAY AT COCOCAY",
      image: cococayParadise,
      price: "$309",
      originalPrice: "$459"
    },
    {
      title: "CARIBBEAN CRUISES",
      subtitle: "7 NIGHT",
      image: caribbeanBeach,
      price: "$480",
      originalPrice: "$680"
    },
    {
      title: "MEDITERRANEAN",
      subtitle: "10 NIGHT",
      image: mediterranean,
      price: "$899",
      originalPrice: "$1299"
    },
    {
      title: "ALASKA ADVENTURE",
      subtitle: "7 NIGHT",
      image: alaskaCruise,
      price: "$799",
      originalPrice: "$1199"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden hero-ocean">
        <div className="absolute inset-0">
          <img
            src={dealsHero}
            alt="Cruise deals and special offers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <div className="bg-accent text-accent-foreground px-6 py-3 rounded-full inline-block mb-4 font-bold text-lg">
            THE ALL-IN SALE
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            UP TO $850 OFF
          </h1>
          <p className="text-xl mb-2">+ 3RD & 4TH GUESTS SAIL FREE</p>
          <p className="text-xl mb-6">+ UP TO 40% OFF ONBOARD EXTRAS</p>
          
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Clock className="w-5 h-5" />
            <span className="text-lg font-semibold">ONLY 3 DAYS LEFT</span>
          </div>

          <Button size="lg" className="ocean-button text-lg px-8 py-4">
            SHOP NOW
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        {/* Main Title */}
        <section className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            THE BEST CRUISE DEALS & SPECIAL OFFERS
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            The best vacation of your life starts here. Score incredible offers and last-minute deals 
            on thrilling weekend getaways to the tropics, weeklong Euro discoveries, bucket list 
            adventures in Alaska — and more. All onboard the world's boldest ships.
          </p>
        </section>

        {/* Featured Deals Grid */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredDeals.map((deal, index) => (
              <DealCard
                key={deal.title}
                title={deal.title}
                subtitle={deal.subtitle}
                image={deal.image}
                price={deal.price}
                originalPrice={deal.originalPrice}
                className="animate-float"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </section>

        {/* Quick Links */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="text-center p-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl">
            <h3 className="text-2xl font-bold text-primary mb-4">Last Minute Deals</h3>
            <p className="text-muted-foreground mb-6">
              Score big savings on spontaneous getaways
            </p>
            <Link to="/cruise-deals/last-minute-cruises">
              <Button className="ocean-button">
                View Last Minute Deals
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-accent/5 to-primary/5 rounded-2xl">
            <h3 className="text-2xl font-bold text-primary mb-4">Weekend Getaways</h3>
            <p className="text-muted-foreground mb-6">
              Perfect for quick escapes and short vacations
            </p>
            <Button className="ocean-button">
              Browse Getaways
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl">
            <h3 className="text-2xl font-bold text-primary mb-4">Extended Cruises</h3>
            <p className="text-muted-foreground mb-6">
              Longer adventures for the ultimate experience
            </p>
            <Button className="ocean-button">
              Explore Extended
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CruiseDeals;
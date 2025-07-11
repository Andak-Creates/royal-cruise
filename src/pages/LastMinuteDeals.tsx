import Header from "@/components/Header";
import DealCard from "@/components/DealCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Filter } from "lucide-react";
import cococayParadise from "@/assets/cococay-paradise.jpg";
import caribbeanBeach from "@/assets/caribbean-beach.jpg";
import mediterranean from "@/assets/mediterranean.jpg";
import alaskaCruise from "@/assets/alaska-cruise.jpg";

const LastMinuteDeals = () => {
  const lastMinuteDeals = [
    {
      title: "Southern Caribbean Cruise",
      subtitle: "7 NIGHTS",
      image: caribbeanBeach,
      price: "$399",
      originalPrice: "$799"
    },
    {
      title: "Miami To Panama Cruise", 
      subtitle: "3 NIGHTS",
      image: cococayParadise,
      price: "$199",
      originalPrice: "$399"
    },
    {
      title: "Weekend Getaway Cruise",
      subtitle: "2 NIGHTS",
      image: mediterranean,
      price: "$149",
      originalPrice: "$299"
    },
    {
      title: "Alaska Explorer",
      subtitle: "7 NIGHTS",
      image: alaskaCruise,
      price: "$599",
      originalPrice: "$1199"
    }
  ];

  const categories = [
    "Weekend Cruises",
    "Cruises from Florida", 
    "7N Sailings",
    "Gulf Coast",
    "Cruises From California",
    "Cruises from NYC",
    "Oasis Class",
    "Holiday Cruises"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden hero-ocean">
        <div className="absolute inset-0">
          <img
            src={cococayParadise}
            alt="Last minute cruise deals"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            SCORE BIG SAVINGS ON
          </h1>
          <h2 className="text-5xl md:text-7xl font-bold mb-4 text-accent">
            LAST MINUTE CRUISES
          </h2>
          <p className="text-xl mb-8">SEAS THE DAY WITH AN IMPROMPTU VACAY</p>

          <Button size="lg" className="ocean-button text-lg px-8 py-4">
            SHOP NOW
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Flash Deals Banner */}
      <section className="bg-accent text-accent-foreground py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Clock className="w-6 h-6" />
            <span className="text-lg font-bold">NEW FLASH DEALS: SAVE BIG ON CRUISES</span>
          </div>
          <Button variant="outline" className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent">
            SHOP NOW
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        {/* Main Title */}
        <section className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            SAIL LAST MINUTE DEALS FROM YOUR BACKYARD
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Ditch the everyday. Score a last minute cruise deal on that gamechanging getaway 
            you've been eyeing — because adventure is always a good idea.
          </p>
        </section>

        {/* Filter Categories */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Filter className="w-5 h-5 mr-2 text-primary" />
            <span className="font-semibold text-primary">Filter by category:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category, index) => (
              <Button
                key={category}
                variant={index === 0 ? "default" : "outline"}
                className={index === 0 ? "ocean-button" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </section>

        {/* Last Minute Deals Grid */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {lastMinuteDeals.map((deal, index) => (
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

        {/* Call to Action */}
        <section className="text-center py-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl">
          <h3 className="text-3xl font-bold text-primary mb-4">
            Don't Wait - These Deals Won't Last!
          </h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Last minute deals are selling fast. Book your spontaneous adventure today and 
            save big on your next cruise vacation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="ocean-button text-lg px-8 py-4">
              View All Last Minute Deals
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4">
              Sign Up for Deal Alerts
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LastMinuteDeals;
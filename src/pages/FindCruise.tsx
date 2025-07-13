import { useState } from "react";
import { Search, SlidersHorizontal, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/Header";
import CruiseSearchCard from "@/components/CruiseSearchCard";
import perfectDayImage from "@/assets/perfect-day-cococay.jpg";
import miamiPortImage from "@/assets/miami-port.jpg";

const FindCruise = () => {
  const [sortBy, setSortBy] = useState("recommended");

  const cruises = [
    {
      nights: 3,
      title: "Bahamas & Perfect Day Cruise",
      ship: "Wonder of the Seas",
      rating: 4.7,
      reviews: 114657,
      image: perfectDayImage,
      departurePort: "Miami, Florida",
      ports: [
        "Miami, Florida",
        "Perfect Day at CocoCay, Bahamas", 
        "Nassau, Bahamas",
        "Miami, Florida"
      ],
      price: 499,
      dates: 76,
      isFlashDeal: true
    },
    {
      nights: 7,
      title: "Eastern Caribbean & Perfect Day",
      ship: "Icon of the Seas",
      rating: 4.8,
      reviews: 25431,
      image: miamiPortImage,
      departurePort: "Miami, Florida",
      ports: [
        "Miami, Florida",
        "Labadee, Haiti",
        "San Juan, Puerto Rico",
        "Charlotte Amalie, St. Thomas",
        "Perfect Day at CocoCay, Bahamas",
        "Miami, Florida"
      ],
      price: 1157,
      dates: 2
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Sale Banner */}
      <div className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-center py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white mb-2">THE ALL-IN SALE</h1>
          <div className="space-y-1 text-white">
            <div className="text-lg">+ Up to $850 off</div>
            <div className="text-lg">+ 3rd & 4th Guests Sail Free</div>
            <div className="text-lg">+ Up to 40% Off Onboard Extras</div>
          </div>
          <div className="flex items-center justify-center gap-2 mt-4 text-white">
            <Clock className="w-4 h-4" />
            <span>Sale ends in 29 hrs 46 mins 45 secs</span>
          </div>
          <Button variant="link" className="text-white underline mt-2">
            Exclusions apply
          </Button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-6">
          <h2 className="text-xl font-semibold mb-4">Filter by:</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Cruise dates
            </Button>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Destinations
            </Button>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Departure Port
            </Button>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Number of nights
            </Button>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Number of guests
            </Button>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Ships
            </Button>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Special sailings
            </Button>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              My Offers
            </Button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Cruise Search Results (835)</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm">Sort by:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">Recommended</SelectItem>
                <SelectItem value="price-low">Price lowest to highest</SelectItem>
                <SelectItem value="price-high">Price highest to lowest</SelectItem>
                <SelectItem value="nights-low">Number of nights low to high</SelectItem>
                <SelectItem value="nights-high">Number of nights high to low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-6">
          {cruises.map((cruise, index) => (
            <CruiseSearchCard key={index} {...cruise} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FindCruise;
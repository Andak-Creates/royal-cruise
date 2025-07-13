import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, MapPin, Plus } from "lucide-react";

interface CruiseSearchCardProps {
  nights: number;
  title: string;
  ship: string;
  rating: number;
  reviews: number;
  image: string;
  departurePort: string;
  ports: string[];
  price: number;
  dates: number;
  isFlashDeal?: boolean;
}

const CruiseSearchCard = ({
  nights,
  title,
  ship,
  rating,
  reviews,
  image,
  departurePort,
  ports,
  price,
  dates,
  isFlashDeal
}: CruiseSearchCardProps) => {
  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Image Section */}
        <div className="relative">
          <img 
            src={image} 
            alt={title}
            className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {isFlashDeal && (
            <Badge className="absolute top-4 left-4 bg-pink-500 text-white">
              Flash Deals
            </Badge>
          )}
          <div className="absolute bottom-4 left-4">
            <Badge variant="secondary" className="bg-background/90 text-foreground">
              {nights} Nights
            </Badge>
          </div>
          <div className="absolute bottom-4 left-4 z-10">
            <h3 className="text-white text-xl font-bold drop-shadow-lg mt-12">
              {title}
            </h3>
          </div>
        </div>

        {/* Content Section */}
        <CardContent className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h4 className="font-bold text-lg">{ship}</h4>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{rating}</span>
                <span className="text-muted-foreground">({reviews.toLocaleString()})</span>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="font-medium">Roundtrip From:</span>
                <span className="text-muted-foreground">{departurePort}</span>
              </div>
              
              <div>
                <span className="font-medium">Visiting:</span>
                <ul className="mt-1 space-y-1">
                  {ports.map((port, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {port}
                    </li>
                  ))}
                </ul>
              </div>
              
              <Button variant="link" className="p-0 h-auto text-primary font-medium">
                <Plus className="w-4 h-4 mr-1" />
                View Ports & Map
              </Button>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <div className="text-sm text-muted-foreground">AVG PER PERSON*</div>
              <div className="text-2xl font-bold">${price}</div>
              <div className="text-xs text-muted-foreground">
                Starting price in USD, valid for Feb 20, 2026 Taxes & fees included.*
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <Button className="w-32">
                View {dates} dates
              </Button>
              <Button variant="outline" className="w-32">
                View itinerary
              </Button>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
};

export default CruiseSearchCard;
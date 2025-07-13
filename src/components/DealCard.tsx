import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import BookingDialog from "./BookingDialog";

interface DealCardProps {
  title: string;
  subtitle: string;
  image: string;
  price: string;
  originalPrice?: string;
  className?: string;
  style?: React.CSSProperties;
}

const DealCard = ({ title, subtitle, image, price, originalPrice, className = "", style }: DealCardProps) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleBookNow = () => {
    setIsBookingOpen(true);
  };

  return (
    <>
      <BookingDialog 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        cruiseTitle={title}
        cruisePrice={price}
      />
    <Card className={`ship-card group cursor-pointer ${className}`} style={style}>
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4">
          {originalPrice && (
            <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold">
              SAVE ${parseInt(originalPrice.replace('$', '')) - parseInt(price.replace('$', ''))}
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button className="ocean-button w-full" onClick={handleBookNow}>
            Book Now
          </Button>
        </div>
      </div>
      <div className="p-6">
        <div className="text-sm text-muted-foreground mb-1">{subtitle}</div>
        <h3 className="text-lg font-semibold text-primary mb-3">{title}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">{price}</span>
            {originalPrice && (
              <span className="text-lg text-muted-foreground line-through">{originalPrice}</span>
            )}
          </div>
          <span className="text-sm text-muted-foreground">Starting from</span>
        </div>
      </div>
    </Card>
    </>
  );
};

export default DealCard;
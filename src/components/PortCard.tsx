import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface PortCardProps {
  name: string;
  country: string;
  image: string;
  href: string;
}

const PortCard = ({ name, country, image, href }: PortCardProps) => {
  return (
    <Link to={href} className="group">
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:scale-105">
        <div className="relative">
          <img 
            src={image} 
            alt={`${name}, ${country}`}
            className="w-full h-24 object-cover"
          />
        </div>
        <CardContent className="p-3">
          <h3 className="font-semibold text-sm">{name}</h3>
          <p className="text-xs text-muted-foreground">{country}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default PortCard;
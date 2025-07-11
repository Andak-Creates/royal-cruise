import { Card } from "@/components/ui/card";

interface ShipCardProps {
  name: string;
  image: string;
  className?: string;
  style?: React.CSSProperties;
}

const ShipCard = ({ name, image, className = "", style }: ShipCardProps) => {
  return (
    <Card className={`ship-card group cursor-pointer ${className}`} style={style}>
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={`${name} cruise ship`}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-xl font-bold mb-2">{name}</h3>
          <p className="text-sm text-white/90">Explore this magnificent vessel</p>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-primary mb-2">{name}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Experience luxury and adventure aboard this state-of-the-art cruise ship with world-class amenities.
        </p>
      </div>
    </Card>
  );
};

export default ShipCard;
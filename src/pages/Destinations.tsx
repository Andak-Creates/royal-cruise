import Header from "@/components/Header";
import PortCard from "@/components/PortCard";
import amsterdamPort from "@/assets/amsterdam-port.jpg";
import barcelonaPort from "@/assets/barcelona-port.jpg";
import miamiPortImage from "@/assets/miami-port.jpg";

const Destinations = () => {
  const alphabetSections = [
    {
      letter: "A",
      ports: [
        {
          name: "Amsterdam",
          country: "Netherlands", 
          image: amsterdamPort,
          href: "/cruise-from/amsterdam-netherlands"
        },
        {
          name: "Athens (Piraeus)",
          country: "Greece",
          image: barcelonaPort,
          href: "/cruise-from/athens-greece"
        },
        {
          name: "Auckland",
          country: "New Zealand",
          image: miamiPortImage,
          href: "/cruise-from/auckland-new-zealand"
        }
      ]
    },
    {
      letter: "B",
      ports: [
        {
          name: "Baltimore",
          country: "Maryland",
          image: miamiPortImage,
          href: "/cruise-from/baltimore-maryland"
        },
        {
          name: "Barcelona",
          country: "Spain",
          image: barcelonaPort,
          href: "/cruise-from/barcelona-spain"
        },
        {
          name: "Boston",
          country: "Massachusetts",
          image: miamiPortImage,
          href: "/cruise-from/boston-massachusetts"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-blue-600 to-teal-500">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${miamiPortImage})`,
            backgroundBlendMode: 'overlay'
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative flex items-center justify-center h-full">
          <h1 className="text-5xl font-bold text-white">ROYAL PORTS</h1>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-8 text-muted-foreground">DEPARTURE PORTS</h2>
        
        {alphabetSections.map((section) => (
          <div key={section.letter} className="mb-12">
            <h3 className="text-3xl font-bold text-muted-foreground mb-6">{section.letter}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {section.ports.map((port, index) => (
                <PortCard
                  key={index}
                  name={port.name}
                  country={port.country}
                  image={port.image}
                  href={port.href}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
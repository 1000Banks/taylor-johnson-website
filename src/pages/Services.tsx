import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Wrench, 
  Zap, 
  Wind, 
  Home, 
  Hammer, 
  ChefHat,
} from "lucide-react";
import plumbingImage from "@/assets/plumbing-service.jpg";
import electricalImage from "@/assets/electrical-service.jpg";
import hvacImage from "@/assets/hvac-service.jpg";
import Roofing from "@/assets/roofing.jpg";
import ElectricImage from "@/assets/electritian.jpg";
import repair from "@/assets/fixing.jpg";

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: "Plumbing Services",
      description: "Complete plumbing solutions for your property",
      image: plumbingImage,
      services: [
        "Leak repair & detection",
        "Pipe maintenance & replacement", 
        "Drain unclogging",
        "Water treatment systems"
      ]
    },
    {
      icon: Zap,
      title: "Electrical Services",
      description: "Safe and reliable electrical maintenance",
      image: electricalImage,
      services: [
        "Wiring checks & upgrades",
        "Outlet installation & repair",
        "Lighting maintenance",
        "Circuit breaker services"
      ]
    },
    {
      icon: Wind,
      title: "HVAC Services",
      description: "Climate control installation and maintenance",
      image: hvacImage,
      services: [
        "Heating system service",
        "Air conditioning repair",
        "Ventilation solutions",
        "Filter replacement"
      ]
    },
    {
      icon: Home,
      title: "Roofing & Gutters",
      description: "Protect your property from the elements",
      image: Roofing,
      services: [
        "Roof inspection & repair",
        "Gutter cleaning & maintenance",
        "Downspout services",
        "Storm damage preparation"
      ]
    },
    {
      icon: Hammer,
      title: "Structural Repairs",
      description: "Foundation to finish structural solutions",
      image: repair,
      services: [
        "Foundation repairs",
        "Wall & ceiling fixes",
        "Flooring installation",
        "Door & window maintenance"
      ]
    },
    {
      icon: ChefHat,
      title: "Appliances & Interior",
      description: "Complete interior maintenance services",
      image: ElectricImage,
      services: [
        "Appliance repair & installation",
        "Interior painting",
        "Carpentry services",
        "General maintenance"
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-blue-primary/10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Complete Property
            <span className="text-primary block">Maintenance Solutions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From emergency repairs to routine maintenance, we provide comprehensive services 
            to keep your properties in perfect condition.
          </p>
        </div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {services.map((service, index) => (
    <Card
      key={index}
      className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-b from-white to-golden-muted/10"
    >
      {/* Service photo */}
      <img
        src={service.image}
        alt={service.title}
        className="w-full h-72 object-cover rounded-t-lg"
      />

      <CardHeader className="pb-4">
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
          <service.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
        </div>
        <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
          {service.title}
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          {service.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 mb-6">
          {service.services.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="flex items-center text-sm text-muted-foreground"
            >
              <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  ))}
</div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-blue-dark rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Contact us today for a free consultation and quote for your property maintenance needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="default" size="lg" className="bg-orange-accent text-white hover:bg-orange-accent/90">
                Get Free Quote
              </Button>
              <Button variant="outline" size="lg" className="border-white bg-white text-primary hover:bg-white/90 hover:text-primary">
                Call (555) 123-4567
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
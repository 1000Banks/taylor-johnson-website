import { 
  Hammer, 
  Wrench, 
  Droplets, 
  Zap, 
  ShieldQuestion, 
  Paintbrush 
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    { icon: Hammer, label: "HVAC Services" },
    { icon: Wrench, label: "General Repairs" },
    { icon: Droplets, label: "Plumbing Services" },
    { icon: Zap, label: "Electrical Work" },
    { icon: ShieldQuestion, label: "Property Inspections" },
    { icon: Paintbrush, label: "Painting & Renovation" }
  ];

  return (
    <section id="services" className="bg-blue-primary py-6 overflow-hidden">
      <div className="relative group">
        <div className="animate-marquee whitespace-nowrap flex group-hover:[animation-play-state:paused]">
          {[...services, ...services].map((service, index) => (
            <div 
              key={index} 
              className="inline-flex items-center space-x-3 text-white px-8 py-2 hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 hover:bg-white/30 transition-colors">
                <service.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-medium">{service.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
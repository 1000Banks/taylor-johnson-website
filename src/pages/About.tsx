import { Card, CardContent } from "@/components/ui/card";
import { 
  Users, 
  Clock, 
  Award, 
  Shield, 
  CheckCircle,
  Star 
} from "lucide-react";
import logo from "@/assets/logo.png";

const AboutUs = () => {
  const stats = [
    {
      icon: Users,
      number: "2000+",
      label: "Properties Managed",
      color: "text-primary"
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Emergency Service",
      color: "text-primary"
    },
    {
      icon: Award,
      number: "15+",
      label: "Years Experience",
      color: "text-primary"
    },
    {
      icon: Star,
      number: "98%",
      label: "Customer Satisfaction",
      color: "text-primary"
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Fully licensed professionals with comprehensive insurance coverage for your peace of mind."
    },
    {
      icon: CheckCircle,
      title: "Quality Guaranteed",
      description: "We stand behind our work with quality guarantees and follow-up service."
    },
    {
      icon: Clock,
      title: "Reliable Service",
      description: "On-time, professional service you can count on for all your property needs."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 mb-4">
            About Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose
            <span className="text-primary block">Taylor & Johnson</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            With over 15 years of experience in property maintenance and management, 
            we've built our reputation on reliability, quality, and exceptional customer service.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-0 shadow-lg">
              <CardContent className="pt-8 pb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-6">
              Your Trusted Property Maintenance Partner
            </h3>
            <div className="space-y-4 mb-8">
              <p className="text-muted-foreground leading-relaxed">
                Taylor & Johnson has been serving property owners and managers throughout 
                the region with comprehensive maintenance and repair services. Our team of 
                skilled professionals handles everything from routine maintenance to emergency repairs.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We understand that property maintenance is crucial for protecting your investment 
                and ensuring tenant satisfaction. That's why we've built our business around 
                reliability, quality workmanship, and exceptional customer service.
              </p>
            </div>

            {/* Values Grid */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <value.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {value.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* <div className="mt-8">
              <Button variant="default" size="lg">
                Learn More About Us
              </Button>
            </div> */}
          </div>

          {/* Right Column - Image/Visual */}
          <div className="lg:pl-8">
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-white/20 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <img 
                    src={logo} 
                    alt="Taylor & Johnson" 
                    className="h-32 w-auto mx-auto mb-6"
                  />
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <h4 className="text-2xl font-bold text-foreground mb-2">
                      Professional Excellence
                    </h4>
                    <p className="text-muted-foreground">
                      Committed to delivering outstanding results on every project
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-primary text-white rounded-full p-4 shadow-lg">
                <Award className="h-6 w-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white border-2 border-primary rounded-full p-4 shadow-lg">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
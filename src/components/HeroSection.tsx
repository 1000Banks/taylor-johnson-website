import { Button } from "@/components/ui/button";
import { Star, StarHalf, Shield, Clock, Award } from "lucide-react";
import showal from "@/assets/services-2.jpg";
import tools from "@/assets/services-1.jpg";
import womenWorking from "@/assets/hero-img.jpg";
import roofing from "@/assets/roofing2.jpg";

import testimonialUser0 from "@/assets/testimonial-user.jpg";
import testimonialUser1 from "@/assets/testimonial-user-2.jpg";
import testimonialUser2 from "@/assets/testimonial-user-31.jpg";
import testimonialUser3 from "@/assets/testimonial-user-4.jpg";
import { Link } from "react-router-dom";
const HeroSection = () => {
  const testimonials = [
    testimonialUser0,
    testimonialUser1,
    testimonialUser2,
    testimonialUser3,
  ];
  return (
    <section className="bg-gray-light py-12 lg:py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-text-dark leading-tight">
                Complete{" "}
                <span className="text-blue-primary">Home & Property</span>
                <br />
                Services Management
              </h1>

              {/* Stats */}
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    {[...Array(4)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-orange-accent fill-orange-accent"
                      />
                    ))}
                    <StarHalf className="w-4 h-4 text-orange-accent fill-orange-accent" />
                  </div>
                  <span className="text-base font-semibold text-orange-accent">
                    4.8
                  </span>
                  <span className="text-sm text-text-light">
                    (752 reviews){" "}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 bg-blue-primary rounded-full border-2 border-white flex items-center justify-center"
                      >
                        <span className="overflow-hidden rounded-full w-10 h-7">
                          <img
                            src={testimonials[i]}
                            className="w-full h-full object-cover"
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-text-light">
                    2000+ Customers
                  </span>
                </div>
              </div>
            </div>

            <p className="text-lg text-text-light">
              From cleaning to repairs, plumbing to electrical work, we handle
              all your property needs with professional expertise and care.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button className="bg-orange-accent hover:bg-orange-accent/90 text-white px-8 py-3 rounded-lg font-medium text-lg">
                <Link to='/#contact-us'>Get Free Quote</Link>
              </Button>
              <Button
                variant="outline"
                className="px-8 py-3 rounded-lg font-medium text-lg border-blue-primary text-blue-primary hover:bg-blue-primary hover:text-white"
              >
                <Link to="/Services">View Services</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-primary" />
                <span className="text-sm text-text-dark">
                  Licensed & Insured
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-primary" />
                <span className="text-sm text-text-dark">24/7 Emergency</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-primary" />
                <span className="text-sm text-text-dark">
                  Satisfaction Guaranteed
                </span>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="flex justify-center items-center py-12">
              <div className="relative w-64 h-80 lg:w-[600px] lg:h-[600px]">
                {/* Thumbnails: hidden on small/medium, visible only on lg+ */}
                <img
                  src={showal}
                  alt="Electric Service"
                  className="hidden lg:block absolute right-0 -bottom-5 w-44 h-44 rounded-xl shadow-lg"
                  style={{ zIndex: 10 }}
                />
                <img
                  src={tools}
                  alt="Plumbing Service"
                  className="hidden lg:block absolute left-12 bottom-8 w-32 h-44 rounded-xl shadow-lg object-cover"
                  style={{ zIndex: 35 }}
                />
                <img
                  src={womenWorking}
                  alt="Fixing Service"
                  className="hidden lg:block absolute -right-32 -top-16 w-52 h-52 rounded-xl shadow-lg"
                  style={{ zIndex: 10 }}
                />
                {/* Center (Hero) Image: always visible, but different size on sm/md and lg */}
                <img
                  src={roofing}
                  alt="Roofing Hero"
                  className="absolute right-20 top-10 w-64 h-80 lg:w-96 lg:h-[28rem] rounded-2xl shadow-2xl object-cover"
                  style={{ zIndex: 30 }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

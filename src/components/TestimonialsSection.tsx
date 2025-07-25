import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import testimonialUser from "@/assets/testimonial-user.jpg";
import testimonialUser2 from "@/assets/testimonial-user-2.jpg";
import testimonialUser3 from "@/assets/testimonial-user-3.jpg";
import testimonialUser4 from "@/assets/testimonial-user-4.jpg";

const testimonials = [
  {
    id: 1,
    text: "Taylor & Johnson has been maintaining our property for over a year. Their team is professional, reliable, and always goes above and beyond. From plumbing to gardening, they handle everything with expertise. Highly recommended!",
    author: "Mira Johnson",
    role: "Homeowner",
    image: testimonialUser
  },
  {
    id: 2,
    text: "I've been using their cleaning services for 6 months now and couldn't be happier. The attention to detail is exceptional and they always arrive on time. My house has never looked better!",
    author: "Michael Daves",
    role: "Property Manager",
    image: testimonialUser2
  },
  {
    id: 3,
    text: "When our AC broke down during summer, they sent someone within 2 hours. The technician was knowledgeable and fixed the issue quickly. Their emergency service is truly 24/7!",
    author: "Emily Rodriguez",
    role: "Business Owner",
    image: testimonialUser3
  },
  {
    id: 4,
    text: "We hired them for a complete home renovation. They managed everything from electrical work to painting. The project was completed on time and within budget. Exceptional service!",
    author: "David Thompson",
    role: "Homeowner",
    image: testimonialUser4
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-dark mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-text-light">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.slice(0, 2).map((testimonial) => (
              <Card key={testimonial.id} className="bg-white shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Quote className="w-8 h-8 text-blue-primary flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-text-dark mb-4">
                        "{testimonial.text}"
                      </p>
                      <div className="flex items-center space-x-3">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.author} 
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-sm font-medium text-text-dark">{testimonial.author}</p>
                          <p className="text-xs text-text-light">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
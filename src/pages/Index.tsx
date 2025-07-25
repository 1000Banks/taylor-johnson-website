import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import BottomSection from "@/components/BottomSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactForm from "@/components/ContactForm";

import contactImage from "@/assets/contactImage.jpg"; // Adjust the path as necessary

const Index = () => {
  return (

      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUs />
        <BottomSection />
        <TestimonialsSection />
        <section id="contact-us" className="bg-blue-primary pr-0 lg:pr-16">
  <div className="grid lg:grid-cols-2 gap-8 items-stretch">
    {/* Image */}
    <div className="flex items-center lg:h-full object-cover h-72 md:h-96">
      <img
        src={contactImage}
        alt="contact form image of service"
        className="w-full h-full max-h-[850px] object-cover mr-0 lg:mr-8"
      />
    </div>
    {/* Form */}
    <div className="flex flex-col justify-center h-full px-5 lg:px-0 pb-8">
      <h2 className="text-3xl font-bold text-center mb-8 mt-8 text-white">
        Get Your Free Quote
      </h2>
      <ContactForm />
    </div>
  </div>
</section>

      </main>

      
  );
};

export default Index;

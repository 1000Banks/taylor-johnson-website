import { Phone, Menu } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png"; // Adjust the path as necessary
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/"><img src={logo} alt="Taylor & Johnson Logo" className="w-20 h-16" /></Link> 
          <div className="flex items-center space-x-2">
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-text-dark font-medium hover:text-blue-primary transition-colors">
              Home
            </a>
            <a href="/Services" className="text-text-light hover:text-blue-primary transition-colors">
              Services
            </a>
            <a href="/About" className="text-text-light hover:text-blue-primary transition-colors">
              About Us
            </a>
            <a href="/#contact-us" className="text-text-light hover:text-blue-primary transition-colors">
              Contact
            </a>
          </nav>

          {/* Contact Button and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2">
              <Phone className="w-4 h-4 text-orange-accent" />
              <span className="text-orange-accent font-medium">1-800-HOME-FIX</span>
            </div>
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6 text-text-dark" />
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-text-dark font-medium hover:text-blue-primary transition-colors">
                Home
              </a>
              <a href="#services" className="text-text-light hover:text-blue-primary transition-colors">
                Services
              </a>
              <a href="#" className="text-text-light hover:text-blue-primary transition-colors">
                Pricing
              </a>
              <a href="#" className="text-text-light hover:text-blue-primary transition-colors">
                About Us
              </a>
              <a href="#contact" className="text-text-light hover:text-blue-primary transition-colors">
                Contact
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
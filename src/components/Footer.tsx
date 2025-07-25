import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; // Adjust the path as necessary
const Footer = () => {
  return (
    <footer className="bg-white py-8" id="contact">
      <div className="container mx-auto px-4">
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"> */}
        <div className="flex  flex-col md:flex-row gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Link to="/">
              <img src={logo} alt="Taylor & Johnson Logo" className="w-20 h-16" />
              </Link>
            </div>
            <p className="text-sm text-text-light mb-4">
              Professional home and property<br />
              services management company
            </p>
            <p className="text-sm text-text-light">
              © 2024 Taylor & Johnson. All Rights Reserved.
            </p>
          </div>

          {/* Home Services */}
          {/* <div>
            <h4 className="font-semibold text-text-dark mb-4">Home Services</h4>
            <ul className="space-y-2 text-sm text-text-light">
              <li>House Cleaning</li>
              <li>Deep Cleaning</li>
              <li>Move-in/Move-out</li>
              <li>Regular Maintenance</li>
            </ul>
          </div> */}

          {/* Property Services */}
          <div className="md:ml-auto">
            <h4 className="font-semibold text-text-dark mb-4">Property Services</h4>
            <ul className="space-y-2 text-sm text-text-light">
              <li>Plumbing & Electrical</li>
              <li>General Repairs</li>
              <li>Painting & Renovation</li>
              <li>HAVC Services</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:ml-16">
            <h4 className="font-semibold text-text-dark mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-text-light">
              <li>1-800-HOME-FIX</li>
              <li>info@movinguphomes.com</li>
              <li>Mon-Sat: 8AM-8PM</li>
              <li>Emergency: 24/7</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
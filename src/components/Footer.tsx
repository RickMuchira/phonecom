
import React from "react";
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
  // Gallery link removed
    { name: "Contact", href: "#contact" }
  ];

  const services = [
    "CCTV Cameras",
    "Access Controls",
    "IP PABX Systems", 
    "Networking Solutions",
    "Internet Services"
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-pulse-500 mb-4">PhoneCom Trading</h3>
            <p className="text-gray-300 mb-6">
              Your trusted partner for cutting-edge telecommunications and security solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-pulse-500 transition-colors duration-300 hover:scale-110 transform">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pulse-500 transition-colors duration-300 hover:scale-110 transform">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pulse-500 transition-colors duration-300 hover:scale-110 transform">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-pulse-500 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-300 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-pulse-500" />
                <div>
                  <a 
                    href="tel:+254722700777" 
                    className="text-gray-300 hover:text-pulse-500 transition-colors duration-300"
                  >
                    +254 722 700 777
                  </a>
                  <a 
                    href="https://wa.me/254722700777" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-green-400 hover:text-green-300 text-sm transition-colors duration-300"
                  >
                    WhatsApp Available
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-pulse-500" />
                <a 
                  href="mailto:phonecom.trading@gmail.com" 
                  className="text-gray-300 hover:text-pulse-500 transition-colors duration-300"
                >
                  phonecom.trading@gmail.com
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-pulse-500" />
                <span className="text-gray-300">Nairobi, Kenya</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 PhoneCom Trading. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-pulse-500 text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-pulse-500 text-sm transition-colors duration-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

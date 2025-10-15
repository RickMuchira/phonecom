import React, { useState, useEffect, useRef } from "react";
import { Phone, Mail, MapPin, Send, MessageSquare } from "lucide-react";

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.animate-on-scroll');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in');
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    "CCTV Cameras",
    "Access Controls", 
    "IP PABX Systems",
    "Analog IPBX Systems",
    "Telephone Sets",
    "Networking Solutions",
    "Internet Services (Starlink)"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: ""
      });
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1000);
  };


  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 px-2 sm:px-0 bg-gradient-to-br from-pulse-900 via-gray-900 to-pulse-800 text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none select-none opacity-10">
        {/* Decorative background shapes, can be SVG or gradients for visual interest */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-pulse-500 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pulse-400 rounded-full blur-3xl opacity-20" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-extrabold mb-4 animate-on-scroll tracking-tight drop-shadow-lg">
            Get In Touch
          </h2>
          <p className="text-lg sm:text-2xl text-gray-300 max-w-2xl mx-auto animate-on-scroll">
            Ready to secure your world? Let's discuss your telecommunications and security needs.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="animate-on-scroll bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-xl p-8 border border-pulse-700">
            <h3 className="text-2xl font-bold mb-8 text-pulse-400 tracking-wide">Contact Information</h3>
            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="bg-pulse-500 p-4 rounded-xl shadow-lg">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Phone</h4>
                  <div className="flex gap-4 mt-1">
                    <a
                      href="tel:+254722700777"
                      className="text-pulse-400 hover:text-pulse-300 font-medium transition-colors duration-300"
                    >
                      +254 722 700 777
                    </a>
                    <a
                      href="https://wa.me/254722700777"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow transition-colors duration-300"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="bg-pulse-500 p-4 rounded-xl shadow-lg">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Email</h4>
                  <a
                    href="mailto:phonecom.trading@gmail.com"
                    className="text-pulse-400 hover:text-pulse-300 font-medium transition-colors duration-300"
                  >
                    phonecom.trading@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="bg-pulse-500 p-4 rounded-xl shadow-lg">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Service Areas</h4>
                  <p className="text-gray-300">Nairobi & surrounding areas</p>
                </div>
              </div>
            </div>
            {/* Quick Actions */}
            <div className="mt-10 space-y-4">
              <a
                href="tel:+254722700777"
                className="flex items-center justify-center w-full bg-pulse-500 hover:bg-pulse-600 text-white py-3 px-6 rounded-xl font-bold shadow transition-all duration-300 group"
              >
                <Phone className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                Call Now for Emergency Service
              </a>
              <a
                href="https://wa.me/254722700777?text=Hello, I'm interested in your security solutions"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-xl font-bold shadow transition-all duration-300 group"
              >
                <MessageSquare className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
          {/* Contact Form */}
          <div className="animate-on-scroll bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-xl p-8 border border-pulse-700">
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2 text-pulse-400">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-pulse-700 rounded-lg focus:border-pulse-500 focus:outline-none transition-all duration-300 focus:ring-2 focus:ring-pulse-500/20 text-white placeholder-gray-400"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2 text-pulse-400">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-pulse-700 rounded-lg focus:border-pulse-500 focus:outline-none transition-all duration-300 focus:ring-2 focus:ring-pulse-500/20 text-white placeholder-gray-400"
                    placeholder="you@email.com"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold mb-2 text-pulse-400">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-pulse-700 rounded-lg focus:border-pulse-500 focus:outline-none transition-all duration-300 focus:ring-2 focus:ring-pulse-500/20 text-white placeholder-gray-400"
                    placeholder="Your Phone Number"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold mb-2 text-pulse-400">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-pulse-700 rounded-lg focus:border-pulse-500 focus:outline-none transition-all duration-300 focus:ring-2 focus:ring-pulse-500/20 text-white placeholder-gray-400"
                    placeholder="Company Name"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-semibold mb-2 text-pulse-400">Service Interested In</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-pulse-700 rounded-lg focus:border-pulse-500 focus:outline-none transition-all duration-300 focus:ring-2 focus:ring-pulse-500/20 text-white"
                >
                  <option value="">Select a service...</option>
                  {services.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2 text-pulse-400">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-800 border border-pulse-700 rounded-lg focus:border-pulse-500 focus:outline-none transition-all duration-300 focus:ring-2 focus:ring-pulse-500/20 text-white placeholder-gray-400 resize-none"
                  placeholder="Tell us about your project requirements..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-pulse-500 hover:bg-pulse-600 disabled:bg-gray-600 text-white py-4 px-6 rounded-xl font-bold shadow transition-all duration-300 flex items-center justify-center relative overflow-hidden group"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                    Sending...
                  </div>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2 transition-transform group-hover:translate-x-1" />
                    Send Message
                  </>
                )}
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </button>
            </form>
            {/* Success Animation */}
            {showSuccess && (
              <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
                <div className="bg-green-500 text-white p-6 rounded-xl shadow-2xl animate-bounce text-lg font-bold">
                  ✨ Message sent successfully! We'll get back to you soon.
                </div>
              </div>
            )}
          </div>
        </div>
        {/* Map Placeholder */}
        <div className="mt-20 animate-on-scroll">
          <div className="bg-gray-800 rounded-2xl h-64 flex items-center justify-center shadow-xl border border-pulse-700">
            <p className="text-gray-400 text-lg font-medium">Interactive Map Coming Soon</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
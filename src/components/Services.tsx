import React, { useEffect, useRef, useState } from "react";
import { Camera, Shield, Phone, Network, Wifi, Monitor, Server } from "lucide-react";

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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
    {
      icon: Camera,
      title: "CCTV Cameras",
      description: "Professional surveillance systems for homes and businesses",
      benefits: [
        "HD & 4K resolution options",
        "Night vision capabilities",
        "Remote monitoring via mobile app",
        "Motion detection alerts"
      ],
      image: "/lovable-uploads/orangecctv.mp4"
    },
    {
      icon: Shield,
      title: "Access Controls",
      description: "Secure entry with biometric and keycard systems",
      benefits: [
        "Biometric fingerprint scanners",
        "RFID card access",
        "Time-based access control",
        "Audit trail reporting"
      ],
      image: "/lovable-uploads/accesscontrol.mp4"
    },
    {
      icon: Phone,
      title: "IP PABX Systems",
      description: "Scalable VoIP phone systems for efficient communication",
      benefits: [
        "VoIP technology integration",
        "Auto-attendant features",
        "Call recording & analytics",
        "Mobile app connectivity"
      ],
      image: "/lovable-uploads/ipabxsystem.jpeg"
    },
    {
      icon: Server,
      title: "Analog IPBX",
      description: "Hybrid analog-digital PBX for legacy compatibility",
      benefits: [
        "Legacy system integration",
        "Cost-effective solution",
        "Easy migration path",
        "Reliable analog backup"
      ],
      image: "/lovable-uploads/analogipbax.png"
    },
    {
      icon: Monitor,
      title: "Telephone Sets",
      description: "High-quality desk and cordless phones",
      benefits: [
        "Crystal clear audio quality",
        "Ergonomic design",
        "Multi-line support",
        "Warranty & support included"
      ],
      image: "/lovable-uploads/telephoneset.jpeg"
    },
    {
      icon: Network,
      title: "Networking Solutions",
      description: "Robust LAN/WAN setups for seamless connectivity",
      benefits: [
        "Enterprise-grade equipment",
        "Fiber optic installations",
        "Network security implementation",
        "Performance optimization"
      ],
      image: "/lovable-uploads/networking.jpeg"
    },
    {
      icon: Wifi,
      title: "Internet Services",
      description: "High-speed satellite internet installations and support",
      benefits: [
        "Starlink installations",
        "High-speed connectivity",
        "Remote area coverage",
        "24/7 technical support"
      ],
      image: "/lovable-uploads/starlink.jpeg"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-on-scroll">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-on-scroll">
            Comprehensive telecommunications and security solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="animate-on-scroll bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                transform: hoveredCard === index ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
            >

              <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden flex items-center justify-center">
                {service.image.endsWith('.mp4') ? (
                  <video
                    src={service.image}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    autoPlay
                    loop
                    muted
                  />
                ) : (
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4">
                  <div className="bg-pulse-500 p-3 rounded-lg">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.benefits.map((benefit, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-gray-600 flex items-center opacity-0 animate-fade-in"
                      style={{ animationDelay: `${idx * 0.1}s` }}
                    >
                      <span className="w-2 h-2 bg-pulse-500 rounded-full mr-3 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                
                <button className="w-full bg-pulse-500 text-white py-3 px-6 rounded-lg hover:bg-pulse-600 transition-all duration-300 relative overflow-hidden group">
                  <span className="relative z-10">Request Quote</span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
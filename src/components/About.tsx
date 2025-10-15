import React, { useEffect, useRef } from "react";
import { Shield, Award, Users, Clock } from "lucide-react";

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.animate-on-scroll');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in');
              }, index * 200);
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

  const values = [
    {
      icon: Shield,
      title: "Reliability",
      description: "Trusted security solutions with 99.9% uptime guarantee"
    },
    {
      icon: Award,
      title: "Expertise",
      description: "Certified professionals with over 10 years of experience"
    },
    {
      icon: Users,
      title: "Support",
      description: "24/7 customer support and maintenance services"
    },
    {
      icon: Clock,
      title: "Efficiency",
      description: "Quick installations with minimal disruption to your business"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-on-scroll">
            About PhoneCom Trading
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-on-scroll">
            Your trusted partner for cutting-edge telecom and security solutions. 
            We deliver reliable installations and comprehensive support across Kenya.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-on-scroll">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-4">
              Since our founding, PhoneCom Trading has been at the forefront of telecommunications 
              and security technology. We've built our reputation on delivering exceptional service 
              and cutting-edge solutions that protect what matters most to our clients.
            </p>
            <p className="text-gray-600 mb-4">
              From small business security systems to enterprise-level telecommunications infrastructure, 
              we have the expertise and experience to handle projects of any scale.
            </p>
            <p className="text-gray-600">
              Our commitment to excellence and customer satisfaction has made us the preferred choice 
              for businesses and homeowners seeking reliable, professional installation services.
            </p>
          </div>
          
          <div className="animate-on-scroll">
            <img 
              src="/lovable-uploads/kenya-team.jpg" 
              alt="PhoneCom Trading Team" 
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="animate-on-scroll text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-pulse-100 rounded-full mb-4">
                <value.icon className="w-8 h-8 text-pulse-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h4>
              <p className="text-gray-600 text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
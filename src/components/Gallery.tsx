import React, { useState, useEffect, useRef } from "react";
import { Filter, ZoomIn, X } from "lucide-react";

const Gallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.animate-on-scroll');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in');
              }, index * 100);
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

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "cctv", name: "CCTV Systems" },
    { id: "access", name: "Access Control" },
    { id: "networking", name: "Networking" },
    { id: "phones", name: "Phone Systems" }
  ];

  const projects = [
    {
      id: 1,
      title: "Office CCTV Installation",
      category: "cctv",
      beforeImage: "/lovable-uploads/af412c03-21e4-4856-82ff-d1a975dc84a9.png",
      afterImage: "/lovable-uploads/c3d5522b-6886-4b75-8ffc-d020016bb9c2.png",
      description: "Complete surveillance system for 50-person office"
    },
    {
      id: 2,
      title: "Biometric Access Control",
      category: "access",
      beforeImage: "/lovable-uploads/dc13e94f-beeb-4671-8a22-0968498cdb4c.png",
      afterImage: "/lovable-uploads/22d31f51-c174-40a7-bd95-00e4ad00eaf3.png",
      description: "Fingerprint access system for corporate building"
    },
    {
      id: 3,
      title: "Network Infrastructure",
      category: "networking",
      beforeImage: "/lovable-uploads/5663820f-6c97-4492-9210-9eaa1a8dc415.png",
      afterImage: "/lovable-uploads/af412c03-21e4-4856-82ff-d1a975dc84a9.png",
      description: "Enterprise network setup with fiber optic backbone"
    },
    {
      id: 4,
      title: "IP Phone System",
      category: "phones",
      beforeImage: "/lovable-uploads/c3d5522b-6886-4b75-8ffc-d020016bb9c2.png",
      afterImage: "/lovable-uploads/dc13e94f-beeb-4671-8a22-0968498cdb4c.png",
      description: "VoIP system implementation for call center"
    },
    {
      id: 5,
      title: "Residential Security",
      category: "cctv",
      beforeImage: "/lovable-uploads/22d31f51-c174-40a7-bd95-00e4ad00eaf3.png",
      afterImage: "/lovable-uploads/5663820f-6c97-4492-9210-9eaa1a8dc415.png",
      description: "Home security system with mobile monitoring"
    },
    {
      id: 6,
      title: "Warehouse Network",
      category: "networking",
      beforeImage: "/lovable-uploads/af412c03-21e4-4856-82ff-d1a975dc84a9.png",
      afterImage: "/lovable-uploads/c3d5522b-6886-4b75-8ffc-d020016bb9c2.png",
      description: "Industrial-grade networking for logistics center"
    }
  ];

  const filteredProjects = selectedCategory === "all" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 bg-gray-50" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-on-scroll">
            Project Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-on-scroll">
            See our expert installations in action - before and after transformations
          </p>
        </div>

        {/* Filter Dropdown */}
        <div className="flex justify-center mb-12 animate-on-scroll">
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-6 py-3 pr-10 text-gray-700 hover:border-pulse-500 focus:border-pulse-500 focus:outline-none transition-colors duration-300"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="animate-on-scroll bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="relative">
                {/* Before/After Images */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.beforeImage}
                    alt={`${project.title} - Before`}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <img
                    src={project.afterImage}
                    alt={`${project.title} - After`}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                    <button
                      onClick={() => setSelectedImage(index)}
                      className="opacity-0 group-hover:opacity-100 bg-white text-gray-900 p-3 rounded-full hover:bg-pulse-500 hover:text-white transition-all duration-300"
                    >
                      <ZoomIn className="w-6 h-6" />
                    </button>
                  </div>
                  
                  {/* Before/After Labels */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                      Before
                    </span>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute top-0 left-0">
                      After
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-pulse-500 transition-colors duration-300"
              >
                <X className="w-8 h-8" />
              </button>
              
              <div className="bg-white rounded-lg overflow-hidden">
                <div className="grid md:grid-cols-2">
                  <div className="relative">
                    <img
                      src={filteredProjects[selectedImage].beforeImage}
                      alt="Before"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Before
                      </span>
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={filteredProjects[selectedImage].afterImage}
                      alt="After"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        After
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    {filteredProjects[selectedImage].title}
                  </h3>
                  <p className="text-gray-600">{filteredProjects[selectedImage].description}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
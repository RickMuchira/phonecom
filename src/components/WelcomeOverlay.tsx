import React, { useState, useEffect } from "react";

const WelcomeOverlay = () => {
  const [isVisible, setIsVisible] = useState(true);
  
  useEffect(() => {
    // Auto-hide after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);
  
  if (!isVisible) return null;
  
  return (
    <div className="fixed inset-0 bg-gray-900/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <div 
        className="text-center text-white px-6 max-w-2xl mx-auto opacity-0 animate-fade-in"
        style={{ animationDelay: "0.5s" }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to PhoneCom Trading
        </h1>
        <p className="text-xl md:text-2xl text-gray-300">
          Let's Connect Your World Securely!
        </p>
        
        <button 
          onClick={() => setIsVisible(false)}
          className="mt-8 bg-pulse-500 hover:bg-pulse-600 text-white px-8 py-3 rounded-lg transition-colors duration-300"
        >
          Enter Site
        </button>
      </div>
    </div>
  );
};

export default WelcomeOverlay;
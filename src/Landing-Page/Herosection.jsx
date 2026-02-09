import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source
          src="/herosection/herosection2.mp4"
          type="video/mp4"
        />
      </video>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/30 sm:bg-gradient-to-r sm:from-black/40 sm:via-black/20 sm:to-transparent" />
      
      {/* Content */}
      <div className="relative container mx-auto h-full flex items-center justify-center sm:justify-end px-4 sm:px-6 md:px-8 lg:px-16 z-10">
        <div className={`max-w-4xl text-center sm:text-right w-full transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          {/* Heading */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight text-red-600"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              textShadow: '2px 2px 8px rgba(0,0,0,0.9)'
            }}
          >
            Sacred Devotional 
          </h1>
          
          {/* Description */}
          <p
            className="text-base sm:text-lg md:text-xl lg:text-2xl mt-4 sm:mt-6 md:mt-8 leading-relaxed text-white"
            style={{ 
              fontFamily: "'Lora', sans-serif",
              textShadow: '2px 2px 6px rgba(0,0,0,0.9)'
            }}
          >
            Authentic puja essentials, divine artifacts and spiritual treasures
            <br className="hidden sm:block" /> 
            <span className="sm:hidden"> </span>
            for your sacred rituals
          </p>
          
          {/* Buttons */}
         
          <div className="flex flex-col sm:flex-row gap-4 mt-8 sm:mt-10 md:mt-12 justify-center sm:justify-end">
             <Link to="https://shivikaenterprises.com/">
            <button
              className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg text-base sm:text-lg shadow-xl transition-colors duration-300"
              style={{ fontFamily: "'Noto Sans', sans-serif" }}
            >
              Explore Collection
            </button>
            </Link>

            <Link to="https://shivikaenterprises.com/contact-shivika-enterprises/">
            <button
              className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-white hover:bg-gray-100 text-gray-900 font-bold rounded-lg text-base sm:text-lg shadow-xl transition-colors duration-300"
              style={{ fontFamily: "'Noto Sans', sans-serif" }}
            >
              Learn Traditions
            </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
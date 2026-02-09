import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

const DevotionalProducts = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const products = [
      {
    id: 1,
    name: "Chandan Tilak",
    theme: "sandalwood",
    price: "₹80-₹600",
    tagline: "Purity & Protection",
    image: "/services/14.png",
    bgColor: "from-slate-100 to-blue-100",
    fact1: "Applying chandan tilak on the forehead activates the third eye chakra.",
    fact2: "Sandalwood paste cools the body and mind, promoting meditation and inner peace."
  },
  {
    id: 3,
    name: "Agarbatti",
    theme: "incense",
    price: "₹80-₹400",
    tagline: "Sacred Smoke & Blessings",
    image: "/services/8.png",
    bgColor: "from-amber-50 to-orange-100",
    fact1: "Agarbatti purifies the atmosphere and creates a divine ambiance for worship.",
    fact2: "The fragrant smoke is believed to carry prayers to the heavens and ward off negative energies."
  },
  {
    id: 2,
    name: "Attar",
    theme: "perfume",
    price: "₹60-₹500",
    tagline: "Divine Fragrance & Essence",
    image: "/services/9.png",
    bgColor: "from-emerald-50 to-green-100",
    fact1: "Attar is a traditional natural perfume oil used in religious ceremonies.",
    fact2: "Made from flowers and herbs, attar is believed to enhance spiritual consciousness and devotion."
  },

  {
    id: 4,
    name: "Combos",
    theme: "collection",
    price: "₹290-₹600",
    tagline: "Complete Pooja Sets",
    image: "/services/12.png",
    bgColor: "from-pink-50 to-rose-100",
    fact1: "Pooja combos contain all essential items for traditional Hindu worship.",
    fact2: "Having a complete set ensures no ritual element is missing during sacred ceremonies."
  },
  {
    id: 5,
    name: "Dhoop",
    theme: "resin",
    price: "₹140-₹500",
    tagline: "Ancient Smoke & Serenity",
    image: "/services/11.png",
    bgColor: "from-yellow-50 to-amber-100",
    fact1: "Dhoop is a traditional form of incense used since Vedic times.",
    fact2: "Its thick aromatic smoke purifies the space and creates a deeply meditative atmosphere."
  },
  {
    id: 6,
    name: "Ghee Diya",
    theme: "lamp",
    price: "₹260-₹530",
    tagline: "Eternal Light & Grace",
    image: "/services/10.png",
    bgColor: "from-red-50 to-orange-100",
    fact1: "Lighting a ghee diya symbolizes the removal of darkness and ignorance.",
    fact2: "Pure ghee lamps are considered the most auspicious offering to deities in Hindu rituals."
  }
];
  const currentProduct = products[currentSlide];

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % products.length);
    setTimeout(() => setIsTransitioning(false), 800);
  };
        
  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  useEffect(() => {
    if (isPaused) return;
    const autoplayInterval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(autoplayInterval);
  }, [currentSlide, isPaused, isTransitioning]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPaused(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTransitioning]);

  return (
    <section id="services">
    <div 
      className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 flex items-center justify-center p-3 sm:p-4 md:p-6 lg:p-8 font-sans relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');
        
        .font-display {
          font-family: 'Cinzel', serif;
        }
        
        .font-body {
          font-family: 'Crimson Text', serif;
        }
        
        .slide-enter {
          animation: slideEnter 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        @keyframes slideEnter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .image-enter {
          animation: imageEnter 1s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        @keyframes imageEnter {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        
        .autoplay-progress {
          animation: progress 5s linear;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .gradient-border {
          position: relative;
          background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
          backdrop-filter: blur(10px);
        }
        
        .gradient-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
      `}</style>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="#dc2626"/>
              <circle cx="0" cy="0" r="1" fill="#ea580c"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      {/* Corner Decorations - Responsive */}
      <div className="absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 opacity-20 sm:opacity-25 md:opacity-30 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 opacity-20 sm:opacity-25 md:opacity-30 transform scale-x-[-1] pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
        </svg>
      </div>

      {/* Main Card Container */}
      <div className={`relative w-full max-w-7xl bg-gradient-to-br ${currentProduct.bgColor} rounded-xl sm:rounded-2xl shadow-2xl transition-all duration-700`}>
        
        {/* Mobile/Tablet Layout (< 1024px) */}
        <div className="lg:hidden">
          <div className="relative min-h-[600px] sm:min-h-[700px] md:min-h-[750px] flex flex-col p-6 sm:p-8 md:p-10">
            
            {/* Mobile Pagination - Top */}
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="flex flex-col items-center gap-2">
                <div className="font-display text-sm text-stone-700">
                  <span className="text-2xl font-bold">{String(currentSlide + 1).padStart(2, '0')}</span>
                  <span className="text-stone-500 mx-2">/</span>
                  <span className="text-stone-500">{String(products.length).padStart(2, '0')}</span>
                </div>
                {!isPaused && (
                  <div className="w-16 h-1 bg-stone-300 rounded-full overflow-hidden">
                    <div className="h-full bg-stone-800 autoplay-progress rounded-full"></div>
                  </div>
                )}
              </div>
            </div>

            {/* Product Title */}
            <div className={`text-center mb-6 sm:mb-8 ${!isTransitioning ? 'slide-enter' : 'opacity-0'}`}>
              <p className="font-display text-xs sm:text-sm tracking-[0.2em] text-stone-700 uppercase mb-2">
                {currentProduct.tagline}
              </p>
              <h2 className="font-display text-5xl sm:text-5xl md:text-5xl font-bold text-stone-900 leading-none mb-1">
                {currentProduct.name.split(' ')[0]}
              </h2>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-stone-800 italic">
                {currentProduct.name.split(' ')[1]}
              </h3>
            </div>

            {/* Product Image */}
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className={`relative w-64 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[450px] `}>
                <div className="w-full h-full rounded-[100px] sm:rounded-[120px] md:rounded-[140px] overflow-hidden shadow-2xl">
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="w-full h-full object-contain opacity-80 "
                  />
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className={`space-y-4 sm:space-y-6 ${!isTransitioning ? 'slide-enter' : 'opacity-0'}`}>
              <div className="space-y-3 text-center px-2">
                <p className="font-body text-base sm:text-lg italic text-stone-700">
                  "{currentProduct.fact1}"
                </p>
                <p className="font-body text-sm sm:text-base leading-relaxed text-stone-600">
                  {currentProduct.fact2}
                </p>
              </div>

              {/* Price and Details - Mobile */}
              <div className="flex items-center justify-center gap-4 sm:gap-6">
                <div className="text-center">
                  <p className="font-display text-xs tracking-widest text-stone-600 uppercase mb-1">Price</p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-stone-900">{currentProduct.price}</p>
                </div>
                
                <div className="gradient-border rounded-2xl p-4 sm:p-5 space-y-2">
                  <p className="font-body text-xs text-stone-600 uppercase tracking-wider">Handcrafted</p>
                  <p className="font-body text-xs text-stone-600 uppercase tracking-wider">Blessed</p>
                  <p className="font-body text-xs text-stone-600 uppercase tracking-wider">Sustainable</p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="flex justify-center mt-6">
                <button className="group px-8 py-4 bg-stone-900 text-white font-display text-sm tracking-wider rounded-full hover:bg-stone-800 transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl">
                  <span>Explore Sacred</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Navigation Buttons - Mobile */}
            <div className="absolute bottom-6 sm:bottom-8 right-6 sm:right-8 flex gap-3 sm:block hidden">
              <button
                onClick={prevSlide}
                disabled={isTransitioning}
                className="w-12 h-12 rounded-full border-2 border-stone-800 flex items-center justify-center hover:bg-stone-800 hover:text-white transition-all duration-300 bg-white/70 backdrop-blur-sm disabled:opacity-50"
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <button
                onClick={nextSlide}
                disabled={isTransitioning}
                className="w-12 h-12 rounded-full border-2 border-stone-800 flex items-center justify-center hover:bg-stone-800 hover:text-white transition-all duration-300 bg-white/70 backdrop-blur-sm disabled:opacity-50"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Layout (>= 1024px) */}
        <div className="hidden lg:block">
          <div className="relative min-h-[600px] xl:min-h-[680px] flex items-center justify-between px-12 xl:px-16 py-12">
            
            {/* Left Content */}
            <div className="w-2/5 max-w-md">
              <div className={`space-y-6 ${!isTransitioning ? 'slide-enter' : 'opacity-0'}`}>
                <div className="space-y-2">
                  <p className="font-display text-sm tracking-[0.3em] text-stone-700 uppercase">
                    {currentProduct.tagline}
                  </p>
                  <h2 className="font-display text-7xl xl:text-7xl font-bold text-stone-900 leading-none">
                    {currentProduct.name.split(' ')[0]}
                  </h2>
                  <h3 className="font-display text-5xl font-light text-stone-800 italic">
                    {currentProduct.name.split(' ')[1]}
                  </h3>
                </div>

                <div className="space-y-4 pt-4">
                  <p className="font-body text-lg italic text-stone-700">
                    "{currentProduct.fact1}"
                  </p>
                  <p className="font-body text-sm leading-relaxed text-stone-600">
                    {currentProduct.fact2}
                  </p>
                </div>

                <button className="group mt-8 px-8 py-4 bg-stone-900 text-white font-display text-sm tracking-wider rounded-full hover:bg-stone-800 transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl">
                  <span>Explore Sacred</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Center Image */}
            <div className="relative w-100 h-[450px] xl:w-106 xl:h-[550px] flex-shrink-0">
              <div className={`absolute inset-0 ${!isTransitioning ? 'image-enter' : 'opacity-0'}`}>
                <div className="w-full h-full rounded-[200px] overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="w-full h-full object-cover opacity-100 "
                  />
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="w-1/5 text-right">
              <div className={`space-y-8 ${!isTransitioning ? 'slide-enter' : 'opacity-0'}`}>
                <div className="space-y-2">
                  <p className="font-display text-xs tracking-widest text-stone-600 uppercase">Price</p>
                  <p className="font-display text-4xl font-bold text-stone-900">{currentProduct.price}</p>
                </div>
                
                <div className="gradient-border rounded-2xl p-6 space-y-3">
                  <p className="font-body text-xs text-stone-600 uppercase tracking-wider">Handcrafted</p>
                  <p className="font-body text-xs text-stone-600 uppercase tracking-wider">Blessed</p>
                  <p className="font-body text-xs text-stone-600 uppercase tracking-wider">Sustainable</p>
                </div>
              </div>
            </div>

            {/* Desktop Pagination */}
            <div className="absolute top-8 right-8">
              <div className="font-display text-sm text-stone-700 mb-2">
                <span className="text-2xl font-bold">{String(currentSlide + 1).padStart(2, '0')}</span>
                <span className="text-stone-500 mx-2">/</span>
                <span className="text-stone-500">{String(products.length).padStart(2, '0')}</span>
              </div>
              {!isPaused && (
                <div className="w-16 h-1 bg-stone-300 rounded-full overflow-hidden">
                  <div className="h-full bg-stone-800 autoplay-progress rounded-full"></div>
                </div>
              )}
            </div>

            {/* Desktop Navigation */}
            <div className="absolute bottom-8 right-8 flex flex-col gap-4">
              <button
                onClick={prevSlide}
                disabled={isTransitioning}
                className="w-12 h-12 rounded-full border-2 border-stone-800 flex items-center justify-center hover:bg-stone-800 hover:text-white transition-all duration-300 bg-white/50 backdrop-blur-sm disabled:opacity-50"
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <button
                onClick={nextSlide}
                disabled={isTransitioning}
                className="w-12 h-12 rounded-full border-2 border-stone-800 flex items-center justify-center hover:bg-stone-800 hover:text-white transition-all duration-300 bg-white/50 backdrop-blur-sm disabled:opacity-50"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
};

export default DevotionalProducts;
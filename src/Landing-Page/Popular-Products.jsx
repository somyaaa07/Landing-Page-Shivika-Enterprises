import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const poojaCombo = [
  {
    name: ["Divine", "Blessing"],
    category: "Premium Pooja Set",
    color: "from-orange-50 to-amber-50",
    overlayColor: "bg-orange-50",
    image: "/pooja/combo1.png",
    details: ["12 Items", "Traditional", "Complete", "Premium", "★★★★★"],
    description: "Complete spiritual essentials for daily worship"
  },
  {
    name: ["Sacred", "Ritual"],
    category: "Temple Special",
    color: "from-red-50 to-orange-50",
    overlayColor: "bg-red-50",
    image: "/pooja/combo2.png",
    details: ["15 Items", "Authentic", "Blessed", "Deluxe", "★★★★★"],
    description: "Authentic temple-grade pooja collection"
  },
  {
    name: ["Spiritual", "Harmony"],
    category: "Festive Collection",
    color: "from-yellow-50 to-orange-50",
    overlayColor: "bg-yellow-50",
    image: "/pooja/combo3.png",
    details: ["10 Items", "Festival", "Complete", "Special", "★★★★☆"],
    description: "Perfect for all festive celebrations"
  },
  {
    name: ["Holy", "Essence"],
    category: "Daily Worship",
    color: "from-amber-50 to-yellow-50",
    overlayColor: "bg-amber-50",
    image: "/pooja/combo4.png",
    details: ["8 Items", "Daily Use", "Essential", "Classic", "★★★★★"],
    description: "Essential items for everyday devotion"
  },
  {
    name: ["Vedic", "Grace"],
    category: "Havan Samagri",
    color: "from-orange-50 to-red-50",
    overlayColor: "bg-orange-50",
    image: "/pooja/combo5.png",
    details: ["20 Items", "Vedic", "Pure", "Premium", "★★★★☆"],
    description: "Complete havan and yagna essentials"
  },
  {
    name: ["Ganesh", "Pooja"],
    category: "Deity Special",
    color: "from-red-50 to-pink-50",
    overlayColor: "bg-red-50",
    image: "/pooja/combo6.png",
    details: ["14 Items", "Auspicious", "Complete", "Divine", "★★★★★"],
    description: "Special combo for Ganesh worship rituals"
  }
];

export default function PoojaComboSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [firstWord, setFirstWord] = useState(poojaCombo[0].name[0]);
  const [secondWord, setSecondWord] = useState(poojaCombo[0].name[1]);
  const [wordOffset, setWordOffset] = useState(0);
  const intervalRef = useRef(null);

  const morphWords = (fromWords, toWords) => {
    const [fromFirst, fromSecond] = fromWords;
    const [toFirst, toSecond] = toWords;
    
    let step = 0;
    const totalSteps = 30;
    
    const animate = () => {
      if (step < totalSteps) {
        const progress = step / totalSteps;
        const easeProgress = progress * progress * progress;
        
        setWordOffset(20 * easeProgress);
        
        const firstChars = Math.max(0, Math.ceil(fromFirst.length * (1 - easeProgress)));
        const secondChars = Math.max(0, Math.ceil(fromSecond.length * (1 - easeProgress)));
        
        setFirstWord(fromFirst.substring(0, firstChars));
        setSecondWord(fromSecond.substring(fromSecond.length - secondChars));
        
        step++;
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          let expandStep = 0;
          const expandSteps = 30;
          
          const expand = () => {
            const expandProgress = expandStep / expandSteps;
            const easeExpand = expandProgress * expandProgress * (3 - 2 * expandProgress);
            
            setWordOffset(18 * (1 - easeExpand));
            
            const firstChars = Math.ceil(toFirst.length * easeExpand);
            const secondChars = Math.ceil(toSecond.length * easeExpand);
            
            setFirstWord(toFirst.substring(0, firstChars));
            setSecondWord(toSecond.substring(toSecond.length - secondChars));
            
            if (expandStep < expandSteps) {
              expandStep++;
              requestAnimationFrame(expand);
            } else {
              setWordOffset(0);
              setFirstWord(toFirst);
              setSecondWord(toSecond);
            }
          };
          expand();
        }, 100);
      }
    };
    animate();
  };

  const changeSlide = (newIndex) => {
    if (newIndex === currentIndex || isAnimating) return;
    
    setIsAnimating(true);
    const currentCombo = poojaCombo[currentIndex];
    const newCombo = poojaCombo[newIndex];
    
    setShowOverlay(true);
    
    setTimeout(() => {
      morphWords(currentCombo.name, newCombo.name);
      
      setTimeout(() => {
        setShowOverlay(false);
        setCurrentIndex(newIndex);
        
        setTimeout(() => {
          setIsAnimating(false);
        }, 600);
      }, 500);
    }, 100);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!isAnimating) {
        const nextIndex = (currentIndex + 1) % poojaCombo.length;
        changeSlide(nextIndex);
      }
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [currentIndex, isAnimating]);

  const currentCombo = poojaCombo[currentIndex];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
      
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.15]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="#dc2626"/>
              <circle cx="0" cy="0" r="1" fill="#ea580c"/>
              <circle cx="60" cy="60" r="1" fill="#ea580c"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      {/* Decorative corner flourishes */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-30">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-64 h-64 opacity-30 transform scale-x-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-30 transform scale-y-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-30 transform scale-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      {/* Add keyframes for animations */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        
        @keyframes pulse-subtle {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 0.9; }
        }
        
        @keyframes card-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
      `}</style>

      {/* Enhanced rotating mandala circles with better positioning */}
      {/* Top Left */}
      <div className="absolute top-[8%] left-[6%] w-[140px] h-[140px] opacity-10 animate-[spin_45s_linear_infinite]">
        <svg width="140" height="140" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#dc2626', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#ea580c', stopOpacity: 1}} />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#grad1)" strokeWidth="1">
            <circle cx="60" cy="60" r="50"/>
            <circle cx="60" cy="60" r="40"/>
            <circle cx="60" cy="60" r="30"/>
            <circle cx="60" cy="60" r="20"/>
            <circle cx="60" cy="60" r="10"/>
            <path d="M60 10 L60 110 M10 60 L110 60 M25 25 L95 95 M95 25 L25 95"/>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <path
                key={angle}
                d={`M60 60 L${60 + 45 * Math.cos((angle * Math.PI) / 180)} ${60 + 45 * Math.sin((angle * Math.PI) / 180)}`}
                opacity="0.4"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Bottom Left - Larger and more detailed */}
      <div className="absolute bottom-[5%] left-[4%] w-[160px] h-[160px] opacity-10 animate-[spin_50s_linear_infinite]">
        <svg width="160" height="160" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#f97316', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#dc2626', stopOpacity: 1}} />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#grad2)" strokeWidth="0.9">
            <circle cx="60" cy="60" r="52"/>
            <circle cx="60" cy="60" r="43"/>
            <circle cx="60" cy="60" r="34"/>
            <circle cx="60" cy="60" r="25"/>
            <circle cx="60" cy="60" r="16"/>
            <path d="M60 8 L60 112 M8 60 L112 60 M22 22 L98 98 M98 22 L22 98"/>
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
              <path
                key={angle}
                d={`M60 60 L${60 + 50 * Math.cos((angle * Math.PI) / 180)} ${60 + 50 * Math.sin((angle * Math.PI) / 180)}`}
                opacity="0.3"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Top Right - Intricate design */}
      <div className="absolute top-[6%] right-[3%] w-[130px] h-[130px] opacity-10 animate-[spin_40s_linear_infinite_reverse]">
        <svg width="130" height="130" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: '#dc2626', stopOpacity: 1}} />
              <stop offset="50%" style={{stopColor: '#f97316', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#dc2626', stopOpacity: 1}} />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#grad3)" strokeWidth="0.8">
            <circle cx="60" cy="60" r="48"/>
            <circle cx="60" cy="60" r="38"/>
            <circle cx="60" cy="60" r="28"/>
            <circle cx="60" cy="60" r="18"/>
            <path d="M60 12 L60 108 M12 60 L108 60 M25 25 L95 95 M95 25 L25 95"/>
            <path d="M60 20 Q75 45 60 60 Q45 45 60 20 M60 100 Q75 75 60 60 Q45 75 60 100 M20 60 Q45 75 60 60 Q45 45 20 60 M100 60 Q75 75 60 60 Q75 45 100 60"/>
          </g>
        </svg>
      </div>

      {/* Middle Right - Elegant */}
      <div className="absolute top-[48%] right-[8%] w-[145px] h-[145px] opacity-10 animate-[spin_55s_linear_infinite]">
        <svg width="145" height="145" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="#ea580c" strokeWidth="0.9">
            <circle cx="60" cy="60" r="50"/>
            <circle cx="60" cy="60" r="42"/>
            <circle cx="60" cy="60" r="34"/>
            <circle cx="60" cy="60" r="26"/>
            <circle cx="60" cy="60" r="18"/>
            <circle cx="60" cy="60" r="10"/>
            <path d="M60 10 L60 110 M10 60 L110 60"/>
            <path d="M25 25 L95 95 M95 25 L25 95" opacity="0.6"/>
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path
                key={angle}
                d={`M60 60 L${60 + 48 * Math.cos((angle * Math.PI) / 180)} ${60 + 48 * Math.sin((angle * Math.PI) / 180)}`}
                opacity="0.4"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Bottom Right - Delicate */}
      <div className="absolute bottom-[2%] right-[3%] w-[120px] h-[120px] opacity-14 animate-[spin_42s_linear_infinite_reverse]">
        <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="#dc2626" strokeWidth="1">
            <circle cx="60" cy="60" r="46"/>
            <circle cx="60" cy="60" r="36"/>
            <circle cx="60" cy="60" r="26"/>
            <circle cx="60" cy="60" r="16"/>
            <path d="M60 14 L60 106 M14 60 L106 60"/>
            <path d="M28 28 L92 92 M92 28 L28 92" opacity="0.5"/>
          </g>
        </svg>
      </div>

      {/* Center Top - Statement piece */}
      <div className="absolute top-[10%] left-[50%] -translate-x-1/2 w-[150px] h-[150px] opacity-15 animate-[spin_60s_linear_infinite]">
        <svg width="150" height="150" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="#f97316" strokeWidth="0.7">
            <circle cx="60" cy="60" r="52"/>
            <circle cx="60" cy="60" r="44"/>
            <circle cx="60" cy="60" r="36"/>
            <circle cx="60" cy="60" r="28"/>
            <circle cx="60" cy="60" r="20"/>
            <circle cx="60" cy="60" r="12"/>
            <path d="M60 8 L60 112 M8 60 L112 60 M22 22 L98 98 M98 22 L22 98"/>
          </g>
        </svg>
      </div>

      <div className="absolute bottom-[35%] left-[25%] w-10 h-10 opacity-35 animate-[float_4.5s_ease-in-out_infinite_2s]">
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="4" fill="#f97316"/>
          <circle cx="32" cy="32" r="12" fill="none" stroke="#dc2626" strokeWidth="1"/>
          <circle cx="32" cy="32" r="20" fill="none" stroke="#ea580c" strokeWidth="0.5"/>
        </svg>
      </div>

      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center gap-8 lg:gap-16 relative z-10 py-15">
        {/* Left Side - Text Content */}
        <div className="w-full lg:flex-1 space-y-4 sm:space-y-6 lg:space-y-8 text-center lg:text-left">
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#8B2500] mb-2 sm:mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Pooja
            </h1>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#8B2500] mb-2 sm:mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Combos
            </h1>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#D2691E] mt-3 sm:mt-4 lg:mt-6" style={{ fontFamily: 'Lora, serif', fontStyle: 'italic' }}>
              Sacred & Pure
            </h2>
          </div>
          
          <div className="h-1 w-16 sm:w-20 lg:w-24 bg-gradient-to-r from-[#8B2500] to-[#FF6B35] mx-auto lg:mx-0 rounded-full"></div>
          
          <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-lg mx-auto lg:mx-0 px-4 lg:px-0" style={{ fontFamily: 'Lora, serif', fontWeight: 400 }}>
            Discover our curated collection of authentic pooja essentials. Each combo is 
            thoughtfully assembled with premium quality items to enhance your spiritual journey 
            and devotional practices.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 lg:gap-6 pt-2 sm:pt-4">
            <Link to="/contact">
              <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#8B2500] to-[#A0522D] text-white font-semibold rounded-full hover:from-[#6B1D00] hover:to-[#8B2500] transition-all shadow-lg hover:shadow-xl transform hover:scale-105" style={{ fontFamily: 'Lora, serif' }}>
                Order Now
              </button>
            </Link>
            <Link to='/products'>
              <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#8B2500] text-[#8B2500] font-semibold rounded-full hover:bg-[#8B2500] hover:text-white transition-all" style={{ fontFamily: 'Lora, serif' }}>
                View All Combos
              </button>
            </Link>
          </div>
        </div>

        {/* Right Side - Slider Card */}
        <div className="w-full lg:flex-1 max-w-2xl lg:max-w-none">
          <div className="relative w-full h-[500px] sm:h-[550px] lg:h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-orange-200">
            {/* Simple Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${currentCombo.color} transition-all duration-1000`} />
            
            {/* Overlay for transitions */}
            <div 
              className={`absolute inset-0 ${poojaCombo[(currentIndex + 1) % poojaCombo.length].overlayColor} transition-transform duration-1000 ${
                showOverlay ? 'translate-y-0' : '-translate-y-full'
              }`}
              style={{ zIndex: 10 }}
            />
            
            {/* Content Container */}
            <div className="relative h-full flex flex-col items-center justify-between py-6 sm:py-8 px-4 sm:px-6" style={{ zIndex: 15 }}>
              {/* Category Badge */}
              <div className="bg-gradient-to-r from-orange-100 to-amber-100 backdrop-blur-sm px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full shadow-lg border-2 border-orange-300">
                <span className="text-[#8B2500] text-xs sm:text-sm font-bold tracking-widest" style={{ fontFamily: 'Lora, serif' }}>
                  {currentCombo.category.toUpperCase()}
                </span>
              </div>
              
              {/* Product Name with Morph Animation */}
              <div className="flex items-center gap-6 sm:gap-10 lg:gap-18 my-4 sm:my-6">
                <span 
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#8B2500] to-[#D2691E] bg-clip-text text-transparent transition-transform duration-500"
                  style={{ transform: `translateX(${wordOffset}px)`, fontFamily: 'Playfair Display, serif' }}
                >
                  {firstWord}
                </span>
                <span 
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#D2691E] to-[#8B2500] bg-clip-text text-transparent transition-transform duration-500"
                  style={{ transform: `translateX(-${wordOffset}px)`, fontFamily: 'Playfair Display, serif' }}
                >
                  {secondWord}
                </span>
              </div>
              
              {/* Description */}
              <p className="text-gray-800 text-center text-sm sm:text-base mb-4 sm:mb-6 max-w-xs sm:max-w-md px-2 font-medium" style={{ fontFamily: 'Lora, serif' }}>
                {currentCombo.description}
              </p>
              
              {/* Pooja Combo Image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="relative">
                  {/* Glow effect behind image */}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-300/30 to-amber-300/30 blur-3xl rounded-full"></div>
                  <img 
                    src={currentCombo.image}
                    alt={`${currentCombo.category} pooja combo`}
                    className="relative w-48 h-48 sm:w-60 sm:h-60 lg:w-80 lg:h-80 object-contain transition-opacity duration-1000 xl:-mt-5"
                    style={{ opacity: showOverlay ? 0 : 1 }}
                  />
                </div>
              </div>
              
              {/* Info Panel */}
              <div className="bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl w-full max-w-lg border-2 border-orange-200">
                <div className="grid grid-cols-5 gap-2 sm:gap-3 lg:gap-4">
                  {[
                    { value: currentCombo.details[0], label: "Items" },
                    { value: currentCombo.details[1], label: "Type" },
                    { value: currentCombo.details[2], label: "Kit" },
                    { value: currentCombo.details[3], label: "Quality" },
                    { value: currentCombo.details[4], label: "Rating" }
                  ].map((item, index) => (
                    <div key={index} className="text-center">
                      <div className="text-xs sm:text-sm lg:text-base font-bold text-[#8B2500] mb-1 transition-all duration-300" style={{ fontFamily: 'Lora, serif' }}>
                        {item.value}
                      </div>
                      <div className="text-[10px] sm:text-xs text-gray-600 leading-tight font-medium" style={{ fontFamily: 'Lora, serif' }}>
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Control Dots */}
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                {poojaCombo.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => changeSlide(index)}
                    className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-gradient-to-r from-[#8B2500] to-[#D2691E] scale-125 shadow-lg' 
                        : 'bg-orange-300 hover:bg-[#8B2500]/60'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
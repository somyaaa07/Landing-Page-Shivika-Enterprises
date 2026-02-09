import React from 'react'
import { Link } from 'react-router-dom';
const products = [
  {
    title: "Shivika Premium Chandan Tilak 70 Gms",
    description: "Pure sandalwood chandan tilak for traditional puja rituals",
    price: "₹220.00",
    category: "Chandan Tilak",
    image: "/products/23.png"
  },
  {
    title: "Shivika Premium Rakt Chandan Tilak 70 Gms",
    description: "Premium rakt sandalwood tilak paste for religious occasions",
    price: "₹220.00",
    category: "Chandan Tilak",
    image: "/products/26.png"
  },
  {
    title: "Shivika Kasturi Chandan Tilak 70 Gms",
    description: "Fragrant kasturi sandalwood tilak for everyday worship",
    price: "₹99.00",
    category: "Chandan Tilak",
    image: "/products/27.png"
  },
  {
    title: "Shivika Chandan Tilak 70gm",
    description: "Traditional sandalwood chandan tilak paste for daily use",
    price: "₹99.00",
    category: "Chandan Tilak",
    image: "/products/29.png"
  },
  {
    title: "Shivika Bhagwa Chandan Tilak 70 gms",
    description: "Bhagwa colored chandan tilak for spiritual ceremonies",
    price: "₹99.00",
    category: "Chandan Tilak",
    image: "/products/22.png"
  },
  {
    title: "Shivika Shwetambar Chandan Tilak 70 gms",
    description: "Shwetambar style chandan tilak for traditional religion rites",
    price: "₹99.00",
    category: "Chandan Tilak",
    image: "/products/21.png"
  },
  {
    title: "Shivika Premium Shwetambar Chandan Tilak 70 gms",
    description: "Premium Shwetambar sandalwood tilak paste",
    price: "₹220.00",
    category: "Chandan Tilak",
    image: "/products/20.png"
  },
  {
    title: "Shivika Premium Bhagwa Chandan Tilak 70 Gms",
    description: "Premium Bhagwa sandalwood chandan tilak",
    price: "₹220.00",
    category: "Chandan Tilak",
    image: "/products/25.png"
  },
  {
    title: "Shivika Premium Sandalwood Chandan Tilak 70 gms",
    description: "Premium quality sandalwood chandan tilak paste",
    price: "₹220.00",
    category: "Chandan Tilak",
    image: "/products/18.png"
  },
  {
    title: "Shivika Royal Chandan Tilak 60 Gms",
    description: "Royal sandalwood chandan tilak with soothing aroma",
    price: "₹599.00",
    category: "Chandan Tilak",
    image: "/products/1.png"
  },
  {
    title: "Sandalwood Chandan Tika – Pure & Natural Tilak (70g)",
    description: "Pure natural sandalwood chandan tika for daily puja",
    price: "₹80.00",
    category: "Chandan Tilak",
    image: "/products/24.png"
  },
  {
    title: "Shivika Premium Chandan Tilak 70 Gms (Pack of 3)",
    description: "Combo pack of 3 premium chandan tilak pastes",
    price: "₹600.00",
    category: "Chandan Tilak Combo",
    image: "/products/28.png"
  }
];


export default function DevotionalProducts() {
  return (
    <div>
      <section id="chandan-tilak" className="bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12 sm:py-16 md:py-20 relative overflow-hidden">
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
        <div className="absolute top-0 left-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 opacity-30">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
            <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
            <circle cx="20" cy="20" r="3" fill="#f97316"/>
            <circle cx="80" cy="20" r="2" fill="#dc2626"/>
            <circle cx="20" cy="80" r="2" fill="#dc2626"/>
          </svg>
        </div>

        <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 opacity-30 transform scale-x-[-1]">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
            <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
            <circle cx="20" cy="20" r="3" fill="#f97316"/>
            <circle cx="80" cy="20" r="2" fill="#dc2626"/>
            <circle cx="20" cy="80" r="2" fill="#dc2626"/>
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 opacity-30 transform scale-y-[-1]">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
            <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
            <circle cx="20" cy="20" r="3" fill="#f97316"/>
            <circle cx="80" cy="20" r="2" fill="#dc2626"/>
            <circle cx="20" cy="80" r="2" fill="#dc2626"/>
          </svg>
        </div>

        <div className="absolute bottom-0 right-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 opacity-30 transform scale-[-1]">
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
        <div className="hidden sm:block absolute top-[8%] left-[6%] w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px] lg:w-[140px] lg:h-[140px] opacity-10 animate-[spin_45s_linear_infinite]">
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
        <div className="hidden md:block absolute bottom-[5%] left-[4%] w-[100px] h-[100px] md:w-[130px] md:h-[130px] lg:w-[160px] lg:h-[160px] opacity-10 animate-[spin_50s_linear_infinite]">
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
        <div className="hidden sm:block absolute top-[6%] right-[3%] w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px] lg:w-[130px] lg:h-[130px] opacity-10 animate-[spin_40s_linear_infinite_reverse]">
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
        <div className="hidden lg:block absolute top-[48%] right-[8%] w-[115px] h-[115px] lg:w-[145px] lg:h-[145px] opacity-10 animate-[spin_55s_linear_infinite]">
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
        <div className="hidden md:block absolute bottom-[2%] right-[3%] w-[80px] h-[80px] md:w-[100px] md:h-[100px] lg:w-[120px] lg:h-[120px] opacity-14 animate-[spin_42s_linear_infinite_reverse]">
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
        <div className="hidden md:block absolute top-[10%] left-[50%] -translate-x-1/2 w-[100px] h-[100px] md:w-[130px] md:h-[130px] lg:w-[150px] lg:h-[150px] opacity-15 animate-[spin_60s_linear_infinite]">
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

        <div className="hidden sm:block absolute bottom-[35%] left-[25%] w-8 h-8 sm:w-10 sm:h-10 opacity-35 animate-[float_4.5s_ease-in-out_infinite_2s]">
          <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="4" fill="#f97316"/>
            <circle cx="32" cy="32" r="12" fill="none" stroke="#dc2626" strokeWidth="1"/>
            <circle cx="32" cy="32" r="20" fill="none" stroke="#ea580c" strokeWidth="0.5"/>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-700 via-red-600 to-orange-600 mb-8 sm:mb-10 md:mb-12 lg:mb-16 text-center px-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Chandan Tilak
          </h2>
          
          {/* Flex container for 1/4 (left) and 3/4 (right) */}
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8">
            {/* LEFT SIDE (1/4 width) */}
            <div className="w-full lg:w-1/4 flex flex-col justify-center px-2 sm:px-0">
              <div className="space-y-3 sm:space-y-4 md:space-y-5">
                <h3 
                  className="text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-3xl font-bold text-red-700"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
Symbol of Purity, Devotion, and Peace
                </h3>
                <p 
                  className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed"
                  style={{ fontFamily: "'Lora', serif" }}
                >
                 Chandan Tilak is a sacred mark made from pure sandalwood paste, traditionally applied on the forehead during prayers and religious rituals. Known for its cooling and calming properties, chandan tilak helps soothe the mind and body while promoting concentration and spiritual awareness.
                </p>
               
               <Link to="https://shivikaenterprises.com/product-category/premium-chandan-tilak/">
                <button className="mt-3 sm:mt-4 bg-red-900 text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 text-xs sm:text-sm md:text-base rounded-lg hover:bg-amber-800 transition-colors w-full sm:w-auto"
                  style={{ fontFamily: "'Lora', serif" }}
                >
                  View All Products
                </button>
                </Link>
              </div>
            </div>

            {/* RIGHT SIDE (3/4 width) */}
            <div className="w-full lg:w-3/4 overflow-hidden relative">
              <div className="marquee-container">
                <div className="marquee-content flex gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                  {[...Array(2)].map((_, setIndex) => (
                    <React.Fragment key={setIndex}>
                      {products.map((product, index) => (
                        <div
                          key={`${setIndex}-${index}`}
                          className="product-card min-w-[240px] max-w-[240px] sm:min-w-[280px] sm:max-w-[280px] md:min-w-[300px] md:max-w-[300px] mb-6 sm:mb-8 md:mb-10 bg-white rounded-lg sm:rounded-xl shadow-lg overflow-hidden transition-all duration-500 border-2 border-orange-100 hover:border-red-400 hover:shadow-2xl hover:-translate-y-2 sm:hover:-translate-y-3 group relative"
                        >
                          <div className="relative overflow-hidden">
                            {/* Animated shine effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 group-hover:animate-shine -translate-x-full"></div>
                            
                            {/* Animated corner accents */}
                            <div className="absolute top-0 left-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-t-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:w-12 group-hover:h-12 sm:group-hover:w-14 sm:group-hover:h-14 md:group-hover:w-16 md:group-hover:h-16"></div>
                            <div className="absolute bottom-0 right-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-b-2 border-r-2 border-orange-600 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:w-12 group-hover:h-12 sm:group-hover:w-14 sm:group-hover:h-14 md:group-hover:w-16 md:group-hover:h-16"></div>
                            
                            <img src={product.image} alt={product.title} className="w-full h-44 sm:h-48 md:h-54 object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2" />
                            
                            {/* Pulsing glow overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-red-900/50 via-orange-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:animate-pulse-glow"></div>
                          </div>

                          <div className="p-4 sm:p-5 md:p-6 h-40 sm:h-42 md:h-44 flex flex-col justify-between bg-gradient-to-b from-white to-orange-50/30 relative overflow-hidden">
                            {/* Animated background particles */}
                            <div className="absolute top-0 right-0 w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-red-200 rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                            <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-orange-200 rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-700 delay-100 group-hover:scale-150"></div>
                            
                            <h4 
                              className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-1.5 sm:mb-2 line-clamp-1 relative z-10 transition-all duration-300 group-hover:text-red-700 group-hover:scale-105"
                              style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                              {product.title}
                            </h4>
                            <p 
                              className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 relative z-10 transition-all duration-300 group-hover:text-gray-800"
                              style={{ fontFamily: "'Lora', serif" }}
                            >
                              {product.description}
                            </p>
                            
                            <div className="flex justify-between items-center relative z-10">
                              <span className="text-xl sm:text-2xl font-bold text-red-700 transition-all duration-300 group-hover:scale-110 group-hover:text-red-800">{product.price}</span>
                              <span 
                                className="text-xs sm:text-sm text-gray-500 bg-orange-50 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full border border-orange-200 transition-all duration-300 group-hover:bg-red-700 group-hover:text-white group-hover:border-red-700 group-hover:scale-105"
                                style={{ fontFamily: "'Lora', serif" }}
                              >
                                {product.category}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Lora:wght@400;600&display=swap');
        
        .marquee-container {
          position: relative;
          overflow: hidden;
        }
        
        .marquee-content {
          display: flex;
          animation: marquee 50s linear infinite;
          width: max-content;
        }
        
        .marquee-container:hover .marquee-content {
          animation-play-state: paused;
        }
        
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
        
        @keyframes pulse-glow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }
        
        .group:hover .animate-shine {
          animation: shine 1.5s ease-in-out;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
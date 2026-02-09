import React from 'react';
import { Link } from 'react-router-dom';
export default function PujaAccessoriesCards() {
  return (
    <section id="pooja-accessories">
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 relative overflow-hidden py-16 px-4">
      {/* Background Pattern Grid */}
      <div className="absolute inset-0 opacity-[0.07]">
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
      <div className="absolute top-0 left-0 w-64 h-64 opacity-20">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-64 h-64 opacity-20 transform scale-x-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-20 transform scale-y-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-20 transform scale-[-1]">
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

        .flip-card {
          perspective: 1000px;
        }
        
        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.8s;
          transform-style: preserve-3d;
        }
        
        .flip-card:hover .flip-card-inner {
          transform: rotateY(180deg);
        }
        
        .flip-card-front, .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        
        .flip-card-back {
          transform: rotateY(180deg);
        }
      `}</style>

      {/* Enhanced rotating mandala circles */}
      <div className="absolute top-[8%] left-[6%] w-[140px] h-[140px] opacity-5 animate-[spin_45s_linear_infinite]">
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

      <div className="absolute bottom-[5%] left-[4%] w-[160px] h-[160px] opacity-5 animate-[spin_50s_linear_infinite]">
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

      <div className="absolute top-[6%] right-[3%] w-[130px] h-[130px] opacity-5 animate-[spin_40s_linear_infinite_reverse]">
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

      <div className="absolute top-[48%] right-[8%] w-[145px] h-[145px] opacity-5 animate-[spin_55s_linear_infinite]">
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

      <div className="absolute bottom-[2%] right-[3%] w-[120px] h-[120px] opacity-7 animate-[spin_42s_linear_infinite_reverse]">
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

      <div className="absolute top-[10%] left-[50%] -translate-x-1/2 w-[150px] h-[150px] opacity-10 animate-[spin_60s_linear_infinite]">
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

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4"
          style={{
            fontFamily:'playfair display,sans-serif'
          }}>
            Puja Accessories & <span className="text-red-600">Puja Products</span>
          </h1>
          <div className="w-16 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg">
            Explore the divine. Experience the difference. Shop <span className="font-semibold">premium devotional products online</span> with Shivika Enterprise today.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1 - Diyas & Lamps */}
          <div className="flip-card h-96">
            <div className="flip-card-inner">
              {/* Front Side */}
              <div className="flip-card-front rounded-3xl overflow-hidden shadow-2xl bg-white">
                {/* Image Background */}
                <img 
                  src="https://i.pinimg.com/736x/25/d8/48/25d848a1d564e3f9295e0f63f113acc9.jpg" 
                  alt="Diyas and Lamps" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Overlay Gradient for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

                {/* Decorative Corner Flourish - Top Right */}
                <div className="absolute top-4 right-4 w-16 h-16 opacity-60">
                  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0,0 Q25,25 0,50 Q25,25 50,0" fill="white"/>
                    <circle cx="10" cy="10" r="2" fill="white"/>
                    <circle cx="40" cy="10" r="1.5" fill="white"/>
                  </svg>
                </div>

                <div className="relative p-8 h-full flex flex-col justify-between">
                  {/* Badge */}
                  <div className="flex justify-start">
                    <span className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      UP TO 15% OFF
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="space-y-3">
                    <h2 className="text-4xl font-bold text-white drop-shadow-2xl font-serif">
                      Diyas & Lamps
                    </h2>
                    <p className="text-white/90 text-lg">
                      Illuminate your devotion with traditional & modern lamps
                    </p>
                  </div>
                </div>
              </div>

              {/* Back Side */}
              <div className="flip-card-back rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-orange-600 to-amber-600"></div>
                
                <div className="relative p-8 h-full flex flex-col justify-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                    <h3 className="text-3xl font-bold text-white mb-4 text-center">Diyas & Lamps</h3>
                    <ul className="space-y-3 text-white">
                      <li className="flex items-start">
                        <span className="mr-2 text-yellow-300">✦</span>
                        <span>Traditional brass & clay diyas</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 text-yellow-300">✦</span>
                        <span>Decorative oil lamps for festive occasions</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 text-yellow-300">✦</span>
                        <span>Electric & LED devotional lamps</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 text-yellow-300">✦</span>
                        <span>Handcrafted designer lamps</span>
                      </li>
                    </ul>
                    <div className="mt-6 text-center">
                      <Link to="https://shivikaenterprises.com/product-category/premium-agarbatti-online/">
                      <button className="bg-white text-orange-600 px-6 py-2 rounded-full font-semibold hover:bg-orange-50 transition-colors">
                        Shop Now
                      </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 - Incense & Dhoop */}
          <div className="flip-card h-96">
            <div className="flip-card-inner">
              {/* Front Side */}
              <div className="flip-card-front rounded-3xl overflow-hidden shadow-2xl bg-white">
                {/* Image Background */}
                <img 
                  src="https://i.pinimg.com/1200x/ac/98/64/ac9864b5f568f6529f8ac872f30615bf.jpg" 
                  alt="Incense and Dhoop" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Overlay Gradient for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

                {/* Decorative Corner Flourish - Top Right */}
                <div className="absolute top-4 right-4 w-16 h-16 opacity-60">
                  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0,0 Q25,25 0,50 Q25,25 50,0" fill="white"/>
                    <circle cx="10" cy="10" r="2" fill="white"/>
                    <circle cx="40" cy="10" r="1.5" fill="white"/>
                  </svg>
                </div>

                <div className="relative p-8 h-full flex flex-col justify-between">
                  {/* Badge */}
                  <div className="flex justify-start">
                    <span className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      UP TO 15% OFF
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="space-y-3">
                    <h2 className="text-4xl font-bold text-white drop-shadow-2xl font-serif">
                      Incense & Dhoop
                    </h2>
                    <p className="text-white/90 text-lg ">
                      Fill your space with divine fragrances
                    </p>
                  </div>
                </div>
              </div>

              {/* Back Side */}
              <div className="flip-card-back rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-orange-600 to-amber-600"></div>
                
                <div className="relative p-8 h-full flex flex-col justify-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                    <h3 className="text-3xl font-bold text-white mb-4 text-center">Incense & Dhoop</h3>
                    <ul className="space-y-3 text-white">
                      <li className="flex items-start">
                        <span className="mr-2 text-yellow-300">✦</span>
                        <span>Premium agarbatti in various fragrances</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 text-yellow-300">✦</span>
                        <span>Traditional dhoop cones & sticks</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 text-yellow-300">✦</span>
                        <span>Natural & herbal incense varieties</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 text-yellow-300">✦</span>
                        <span>Beautiful incense holders & burners</span>
                      </li>
                    </ul>
                    <div className="mt-6 text-center">
                      <Link to="https://shivikaenterprises.com/product-category/premium-dhoop-sticks-online/">
                      <button className="bg-white text-orange-600 px-6 py-2 rounded-full font-semibold hover:bg-orange-50 transition-colors">
                        Shop Now
                      </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
}
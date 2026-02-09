import React from 'react'
import { Link } from 'react-router-dom'
export default function WelcomeSection() {
  return (
     <section id='about'>
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      
      {/* Elegant geometric pattern background */}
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

      {/* Decorative corner flourishes - Responsive sizes */}
      <div className="absolute top-0 left-0 w-32 h-32 sm:w-48 md:w-56 lg:w-64 opacity-20">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 md:w-56 lg:w-64 opacity-20 transform scale-x-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 md:w-56 lg:w-64 opacity-20 transform scale-y-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-32 h-32 sm:w-48 md:w-56 lg:w-64 opacity-20 transform scale-[-1]">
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
      `}</style>

      {/* Enhanced rotating mandala circles - Responsive sizes and positioning */}
      {/* Top Left - Hidden on small screens */}
     
      <div className="hidden sm:block absolute top-[8%] left-[6%] w-[80px] sm:w-[100px] md:w-[120px] lg:w-[140px] h-[80px] sm:h-[100px] md:h-[120px] lg:h-[140px] opacity-5 animate-[spin_45s_linear_infinite]">
        <svg width="100%" height="100%" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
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

      {/* Bottom Left - Responsive */}
      <div className="hidden md:block absolute bottom-[5%] left-[4%] w-[100px] md:w-[130px] lg:w-[160px] h-[100px] md:h-[130px] lg:h-[160px] opacity-5 animate-[spin_50s_linear_infinite]">
        <svg width="100%" height="100%" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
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

      {/* Top Right - Hidden on small screens */}
      <div className="hidden sm:block absolute top-[6%] right-[3%] w-[80px] sm:w-[100px] md:w-[115px] lg:w-[130px] h-[80px] sm:h-[100px] md:h-[115px] lg:h-[130px] opacity-5 animate-[spin_40s_linear_infinite_reverse]">
        <svg width="100%" height="100%" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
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

      {/* Middle Right - Hidden on mobile and tablet */}
      <div className="hidden lg:block absolute top-[48%] right-[8%] w-[115px] lg:w-[145px] h-[115px] lg:h-[145px] opacity-5 animate-[spin_55s_linear_infinite]">
        <svg width="100%" height="100%" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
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

      {/* Bottom Right - Hidden on small screens */}
      <div className="hidden md:block absolute bottom-[2%] right-[3%] w-[90px] md:w-[105px] lg:w-[120px] h-[90px] md:h-[105px] lg:h-[120px] opacity-7 animate-[spin_42s_linear_infinite_reverse]">
        <svg width="100%" height="100%" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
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

      {/* Center Top - Statement piece - Hidden on mobile */}
      <div className="hidden sm:block absolute top-[10%] left-[50%] -translate-x-1/2 w-[100px] sm:w-[120px] md:w-[135px] lg:w-[150px] h-[100px] sm:h-[120px] md:h-[135px] lg:h-[150px] opacity-10 animate-[spin_60s_linear_infinite]">
        <svg width="100%" height="100%" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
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

      {/* Floating elements - Hidden on mobile */}
      <div className="hidden md:block absolute bottom-[35%] left-[25%] w-8 h-8 md:w-10 md:h-10 opacity-35 animate-[float_4.5s_ease-in-out_infinite_2s]">
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="4" fill="#f97316"/>
          <circle cx="32" cy="32" r="12" fill="none" stroke="#dc2626" strokeWidth="1"/>
          <circle cx="32" cy="32" r="20" fill="none" stroke="#ea580c" strokeWidth="0.5"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            
            {/* Image Section - Enhanced and Responsive */}
            <div className="order-2 lg:order-1">
              <div className="relative group">
                {/* Decorative frame elements - Responsive sizes */}
                <div className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 md:-top-4 md:-left-4 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 border-t-2 border-l-2 sm:border-t-3 sm:border-l-3 md:border-t-4 md:border-l-4 border-red-600 opacity-60"></div>
                <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 md:-bottom-4 md:-right-4 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 border-b-2 border-r-2 sm:border-b-3 sm:border-r-3 md:border-b-4 md:border-r-4 border-red-600 opacity-60"></div>
                
                {/* Layered shadow effect */}
                <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-r from-red-600/20 via-orange-600/20 to-red-600/20 rounded-2xl sm:rounded-3xl blur-lg sm:blur-xl opacity-60 group-hover:opacity-80 transition duration-700"></div>
                
                {/* Image container */}
                <div className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl">
                  <img 
                    src='/welcome/welcome1.png' 
                    alt="Sacred Items" 
                    className='w-full h-auto transform transition duration-700 group-hover:scale-110'
                  />
                  {/* Elegant overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-red-900/30 via-transparent to-transparent"></div>
                  
                  {/* Corner ornaments - Responsive */}
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 md:top-4 md:left-4 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 opacity-80">
                    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 0 Q16 8 0 16 Q8 16 16 0" fill="none" stroke="white" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 opacity-80 transform scale-x-[-1]">
                    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 0 Q16 8 0 16 Q8 16 16 0" fill="none" stroke="white" strokeWidth="2"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Section - Enhanced and Responsive */}
            <div className='order-1 lg:order-2 flex flex-col justify-center space-y-4 sm:space-y-6 md:space-y-8'>
              
              {/* Decorative header */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-600 rounded-full animate-[pulse-subtle_2s_ease-in-out_infinite]"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-600 rounded-full animate-[pulse-subtle_2s_ease-in-out_infinite_0.3s]"></div>
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-red-500 rounded-full animate-[pulse-subtle_2s_ease-in-out_infinite_0.6s]"></div>
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-red-600 via-red-400 to-transparent"></div>
              </div>

              <div>
                <span className="inline-block text-red-600 font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3 relative"
                 style={{ fontFamily: "'Playfair Display', sans-serif" }}>
                  Welcome To
                  <div className="absolute -bottom-1 left-0 w-12 sm:w-16 h-0.5 bg-red-600"></div>
                </span>
              </div>

              {/* Main heading with decorative elements - Responsive */}
              <div className="relative">
                <h1 className='text-3xl xs:text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-700 via-red-600 to-orange-600 leading-tight tracking-tight'
                  style={{ fontFamily: "'Playfair Display', serif" }}>      
                  Shivika Enterprises
                </h1>
                {/* Subtle underline decoration - Responsive */}
                <div className="mt-2 sm:mt-3 md:mt-4 flex items-center gap-1.5 sm:gap-2">
                  <div className="w-12 sm:w-16 md:w-20 h-0.5 sm:h-1 bg-red-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-600 rounded-full"></div>
                  <div className="w-6 sm:w-8 md:w-10 h-0.5 sm:h-1 bg-orange-500 rounded-full"></div>
                </div>
              </div>
              
              {/* Subheading - Responsive */}
              <h2 className='text-xl xs:text-2xl sm:text-3xl md:text-3xl lg:text-4xl text-gray-800 font-bold tracking-wide'
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Sacred Devotional Items
              </h2>

              {/* Description - Responsive */}
              <p className='text-sm xs:text-base sm:text-lg md:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl font-light'
                style={{ fontFamily: "'Lora', serif" }}>
At Shivika Enterprise, we take pride in offering a premium range of devotional products online, designed to elevate your everyday rituals and spiritual experiences. Rooted in tradition and purity, our offerings are crafted with natural ingredients to help make every worship moment more sacred and fulfilling.              </p>

         

              {/* Enhanced CTA Button - Responsive */}
              <div className="pt-4 sm:pt-6">
                <Link to="https://shivikaenterprises.com/">
                <button className="group relative w-full sm:w-auto px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-base sm:text-lg rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-orange-600 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                  <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3" style={{ fontFamily: "'Lora', serif" }}>
                    Explore Our Collection
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                    </svg>
                  </span>
                </button>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
</section>
  )
}
import React from 'react';

export default function BlogSection() {
 const blogPosts = [
  {
    id: 1,
    category: "Devotion",
    title: "Light Up Your Pooja Room with Ready-to-Use Ghee Diyas",
    excerpt: "Discover how ready-to-use ghee diyas can elevate your spiritual rituals and bring sacred light to your pooja room.",
    author: "Shivika Team",
    date: "Aug 1, 2025",
    readTime: "6 min read",
    image: "/products/4.png"
  },
  {
    id: 2,
    category: "Spirituality",
    title: "The Power of Dhoop: How It Purifies Your Home and Mind",
    excerpt: "Learn about the ancient practice of burning natural dhoop, its cleansing benefits, and how it enhances positivity and peace.",
    author: "Shivika Team",
    date: "Aug 1, 2025",
    readTime: "7 min read",
    image: "/products/19.png"
  },
  {
    id: 3,
    category: "Tradition",
    title: "Why Chandan Tilak Holds a Sacred Place in Hindu Rituals",
    excerpt: "Explore the symbolism and spiritual importance of applying chandan tilak during Hindu ceremonies and daily worship.",
    author: "Shivika Team",
    date: "Aug 1, 2025",
    readTime: "5 min read",
    image: "/products/29.png"
  },
  
];


  return (
    <div className="relative min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12 sm:py-16 md:py-20 px-4 sm:px-6 overflow-hidden">
      {/* Background Pattern */}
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

      {/* Decorative corner flourishes - Responsive sizes */}
      <div className="absolute top-0 left-0 w-32 h-32 sm:w-48 md:w-56 lg:w-64 opacity-30">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 md:w-56 lg:w-64 opacity-30 transform scale-x-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 md:w-56 lg:w-64 opacity-30 transform scale-y-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-32 h-32 sm:w-48 md:w-56 lg:w-64 opacity-30 transform scale-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q50,50 0,100 Q50,50 100,0" fill="none" stroke="#dc2626" strokeWidth="2"/>
          <path d="M10,10 Q50,50 10,90 Q50,50 90,10" fill="none" stroke="#ea580c" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="3" fill="#f97316"/>
          <circle cx="80" cy="20" r="2" fill="#dc2626"/>
          <circle cx="20" cy="80" r="2" fill="#dc2626"/>
        </svg>
      </div>

      {/* Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Lora:wght@400;500;600&display=swap');
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        
        @keyframes card-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
      `}</style>

      {/* Rotating mandalas - Responsive sizes and hidden on small screens */}
      <div className="hidden sm:block absolute top-[8%] left-[6%] w-[80px] sm:w-[100px] md:w-[120px] lg:w-[140px] h-[80px] sm:h-[100px] md:h-[120px] lg:h-[140px] opacity-10 animate-[spin_45s_linear_infinite]">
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
          </g>
        </svg>
      </div>

      <div className="hidden md:block absolute bottom-[5%] left-[4%] w-[100px] md:w-[130px] lg:w-[160px] h-[100px] md:h-[130px] lg:h-[160px] opacity-10 animate-[spin_50s_linear_infinite]">
        <svg width="100%" height="100%" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="#f97316" strokeWidth="0.9">
            <circle cx="60" cy="60" r="52"/>
            <circle cx="60" cy="60" r="43"/>
            <circle cx="60" cy="60" r="34"/>
            <circle cx="60" cy="60" r="25"/>
            <circle cx="60" cy="60" r="16"/>
            <path d="M60 8 L60 112 M8 60 L112 60 M22 22 L98 98 M98 22 L22 98"/>
          </g>
        </svg>
      </div>

      <div className="hidden sm:block absolute top-[6%] right-[3%] w-[80px] sm:w-[100px] md:w-[115px] lg:w-[130px] h-[80px] sm:h-[100px] md:h-[115px] lg:h-[130px] opacity-10 animate-[spin_40s_linear_infinite_reverse]">
        <svg width="100%" height="100%" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="#dc2626" strokeWidth="0.8">
            <circle cx="60" cy="60" r="48"/>
            <circle cx="60" cy="60" r="38"/>
            <circle cx="60" cy="60" r="28"/>
            <circle cx="60" cy="60" r="18"/>
            <path d="M60 12 L60 108 M12 60 L108 60 M25 25 L95 95 M95 25 L25 95"/>
          </g>
        </svg>
      </div>

      <div className="hidden md:block absolute bottom-[35%] left-[25%] w-8 h-8 md:w-10 md:h-10 opacity-35 animate-[float_4.5s_ease-in-out_infinite_2s]">
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="4" fill="#f97316"/>
          <circle cx="32" cy="32" r="12" fill="none" stroke="#dc2626" strokeWidth="1"/>
          <circle cx="32" cy="32" r="20" fill="none" stroke="#ea580c" strokeWidth="0.5"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header - Responsive */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <div className="inline-block mb-3 sm:mb-4">
            <span className="text-red-600 text-xs sm:text-sm tracking-widest uppercase" style={{fontFamily: 'Lora, serif'}}>
              Our Stories
            </span>
            <div className="h-0.5 w-12 sm:w-16 bg-gradient-to-r from-red-600 to-orange-500 mx-auto mt-1.5 sm:mt-2"></div>
          </div>
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6 px-4" style={{fontFamily: 'Playfair Display, serif'}}>
            Latest from the Blog
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4" style={{fontFamily: 'Lora, serif'}}>
            Explore our curated collection of stories, insights, and inspiration from around the world
          </p>
        </div>

        {/* Blog Grid - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-6 md:gap-8">
          {blogPosts.map((post, index) => (
            <article 
              key={post.id}
              className="group bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 animate-[card-float_3s_ease-in-out_infinite]"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              {/* Image Section - Responsive height */}
              <div className="relative overflow-hidden h-48 sm:h-56 md:h-64">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="bg-red-600 text-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-xs sm:text-sm" style={{fontFamily: 'Lora, serif'}}>
                    {post.category}
                  </span>
                </div>
              </div>
              
              {/* Content Section - Responsive padding and text */}
              <div className="p-4 sm:p-5 md:p-6">
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3 group-hover:text-red-600 transition-colors duration-300 line-clamp-2" style={{fontFamily: 'Playfair Display, serif'}}>
                  {post.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed line-clamp-3" style={{fontFamily: 'Lora, serif'}}>
                  {post.excerpt}
                </p>
                
                {/* Footer - Responsive layout */}
                <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-200">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-gray-900 truncate" style={{fontFamily: 'Lora, serif'}}>
                      {post.author}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500" style={{fontFamily: 'Lora, serif'}}>
                      {post.date} • {post.readTime}
                    </p>
                  </div>
                  <button className="text-red-600 hover:text-red-700 font-medium transition-colors flex-shrink-0 ml-2">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
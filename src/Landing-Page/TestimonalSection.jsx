import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const TestimonialSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Regular Customer",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
      content: "Received my combo pack on time. All products are nicely packed and of superb quality. The Attar fragrance is truly divine. Will surely order again!",
      rating: 5,
      company: "Delhi"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      role: "Temple Priest",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
      content: "Chandan Tilak is pure and very smooth. No skin irritation and smells like real sandalwood. Perfect for temple visits and home puja.",
      rating: 5,
      company: "Varanasi"
    },
    {
      id: 3,
      name: "Anjali Desai",
      role: "Homemaker",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali",
      content: "Very happy with the natural Dhoop sticks. The fragrance fills my home with positivity and peace. You can feel the purity in their products.",
      rating: 5,
      company: "Mumbai"
    },
    {
      id: 4,
      name: "Vikram Patel",
      role: "Corporate Buyer",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
      content: "Ordered bulk for our corporate Diwali gifting. The quality and packaging were excellent. Our employees loved the combo packs with Ghee Diyas and Agarbatti.",
      rating: 5,
      company: "Ahmedabad"
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 overflow-hidden py-20 px-4">
      {/* Animated Background Elements */}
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

      {/* Animations */}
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

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .slide-in {
          animation: slideIn 0.5s ease-out;
        }
      `}</style>

      {/* Rotating Mandalas */}
      <div className="absolute top-[8%] left-[6%] w-[140px] h-[140px] opacity-10" style={{animation: 'spin 45s linear infinite'}}>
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
          </g>
        </svg>
      </div>

      <div className="absolute bottom-[5%] right-[4%] w-[160px] h-[160px] opacity-10" style={{animation: 'spin 50s linear infinite reverse'}}>
        <svg width="160" height="160" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="#f97316" strokeWidth="0.9">
            <circle cx="60" cy="60" r="52"/>
            <circle cx="60" cy="60" r="43"/>
            <circle cx="60" cy="60" r="34"/>
            <circle cx="60" cy="60" r="25"/>
          </g>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by devotees across India for authentic spiritual products
          </p>
        </div>

        {/* Main Testimonial Card */}
        <div className="relative max-w-5xl mx-auto mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border border-orange-100 slide-in" style={{animation: 'card-float 3s ease-in-out infinite'}}>
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl p-4 shadow-lg">
              <Quote className="w-8 h-8 text-white" />
            </div>

            {/* Content */}
            <div className="mt-6">
              {/* Rating */}
              <div className="flex gap-1 mb-6 justify-center md:justify-start">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-orange-400 text-orange-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-2xl md:text-3xl text-gray-800 font-light leading-relaxed mb-8 italic">
                "{testimonials[activeIndex].content}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                
                <div>
                  <h4 className="text-xl font-bold text-gray-900">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-gray-600">
                    {testimonials[activeIndex].role}
                  </p>
                  <p className="text-sm text-orange-600 font-semibold">
                    {testimonials[activeIndex].company}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 bg-white hover:bg-orange-50 text-gray-800 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 border border-orange-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 bg-white hover:bg-orange-50 text-gray-800 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 border border-orange-200"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

       

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-orange-100 hover:shadow-lg transition-shadow duration-300">
            <div className="text-5xl font-bold text-orange-600 mb-2">1000+</div>
            <div className="text-gray-700 font-medium">Happy Customers</div>
          </div>
          <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-orange-100 hover:shadow-lg transition-shadow duration-300">
            <div className="text-5xl font-bold text-orange-600 mb-2">100%</div>
            <div className="text-gray-700 font-medium">Pure & Natural</div>
          </div>
          <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-orange-100 hover:shadow-lg transition-shadow duration-300">
            <div className="text-5xl font-bold text-orange-600 mb-2">10+</div>
            <div className="text-gray-700 font-medium">Years Experience</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;
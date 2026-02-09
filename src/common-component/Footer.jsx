import React, { useEffect, useRef } from 'react';

export default function ShivikaFooter() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Floating particles (spiritual essence)
    const particles = [];
    const particleCount = window.innerWidth < 640 ? 20 : window.innerWidth < 1024 ? 30 : 40;
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedY: Math.random() * 0.5 + 0.2,
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.3
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle) => {
        particle.y -= particle.speedY;
        particle.x += particle.speedX;
        
        if (particle.y < -10) {
          particle.y = canvas.height + 10;
          particle.x = Math.random() * canvas.width;
        }
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
        ctx.fill();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const ourProducts = [
    { name: 'Attar', href: '#attar' },
    { name: 'Dhoop', href: '#dhoop' },
    { name: 'Combo', href: '#combo' },
    { name: 'Ghee Diya', href: '#ghee-diya' },
    { name: 'Aggarbatti', href: '#aggarbatti' },
    { name: 'Chandan Tilak', href: '#chandan-tilak' },
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About us', href: '#about' },
    { name: 'Blog', href: '#blog' },
    { name: 'Shop', href: '#shop' },
    { name: 'Contact us', href: '#contact' },
    { name: 'Business-to-Business', href: '#b2b' },
  ];

  const connectWithUs = [
    { icon: '📧', label: 'support@shivikaenterprises.com', href: 'mailto:support@shivikaenterprises.com' },
    { icon: '📞', label: '+91-9891077426', href: 'tel:+919891077426' },
    { icon: '📞', label: '+91-9999135157', href: 'tel:+919999135157' },
    { icon: '📍', label: 'G-115, Patel Nagar 3rd, Ghaziabad, UP 201001', href: '#location' },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 overflow-hidden">
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.6 }}
      />

      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-300 to-transparent blur-sm" />

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8 sm:mb-10 lg:mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-4 group">
              <div className="relative">
                <img src="/logo/logo.webp" alt="Shivika Enterprises" className='h-15 w-auto object-cover'/>
              </div>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-black mb-2 drop-shadow-md">Shivika Enterprises</h2>
            <p className="text-black/90 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 font-light max-w-xs mx-auto sm:mx-0">
              At Shivika Enterprises, we offer high-quality and authentic puja items to support your spiritual journey and rituals.
            </p>

            <div className="flex gap-2 sm:gap-3 justify-center sm:justify-start">
              {[
                { icon: '📷', label: 'Instagram', href: '#instagram' },
                { icon: 'F', label: 'Facebook', href: '#facebook' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-lg bg-white/30 backdrop-blur-sm border border-white/50 flex items-center justify-center text-black hover:bg-white hover:text-orange-600 transition-all duration-300 hover:scale-110 shadow-md"
                  aria-label={social.label}
                >
                  <span className="text-xs sm:text-sm font-bold">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Our Products */}
          <div className="text-center sm:text-left">
            <h3 className="text-black font-bold text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-5 lg:mb-6 relative inline-block drop-shadow-md">
              Our Products
              <div className="absolute -bottom-2 left-1/2 sm:left-0 transform -translate-x-1/2 sm:translate-x-0 w-12 sm:w-16 h-[2px] bg-gradient-to-r from-amber-600 to-transparent" />
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 lg:space-y-3">
              {ourProducts.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-black/90 hover:text-black text-xs sm:text-sm transition-all duration-300 hover:translate-x-1 inline-block group"
                  >
                    <span className="relative">
                      <span className="hidden sm:inline absolute -left-3 md:-left-4 top-1/2 -translate-y-1/2 text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity text-xs">🪔</span>
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h3 className="text-black font-bold text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-5 lg:mb-6 relative inline-block drop-shadow-md">
              Quick Links
              <div className="absolute -bottom-2 left-1/2 sm:left-0 transform -translate-x-1/2 sm:translate-x-0 w-12 sm:w-16 h-[2px] bg-gradient-to-r from-amber-600 to-transparent" />
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 lg:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-black/90 hover:text-black text-xs sm:text-sm transition-all duration-300 hover:translate-x-1 inline-block group"
                  >
                    <span className="relative">
                      <span className="hidden sm:inline absolute -left-3 md:-left-4 top-1/2 -translate-y-1/2 text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity text-xs">›</span>
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="text-center sm:text-left">
            <h3 className="text-black font-bold text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-5 lg:mb-6 relative inline-block drop-shadow-md">
              Connect With Us
              <div className="absolute -bottom-2 left-1/2 sm:left-0 transform -translate-x-1/2 sm:translate-x-0 w-12 sm:w-16 h-[2px] bg-gradient-to-r from-amber-600 to-transparent" />
            </h3>
            <ul className="space-y-3 sm:space-y-3.5 lg:space-y-4">
              {connectWithUs.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="flex items-start gap-2 sm:gap-3 text-black/90 hover:text-black text-xs sm:text-sm transition-colors duration-300 group justify-center sm:justify-start"
                  >
                    <span className="text-base sm:text-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </span>
                    <span className="text-left break-words max-w-[200px] sm:max-w-none">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="border-t border-white/40 pt-8 sm:pt-10 lg:pt-12 mb-8 sm:mb-10 lg:mb-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-white/20 via-white/30 to-white/20 backdrop-blur-sm border border-white/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 relative overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-white/5 animate-pulse" />
              <div className="relative text-center">
                <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">🪔</div>
                <h3 className="text-black font-bold text-lg sm:text-xl md:text-2xl mb-2 drop-shadow-md">
                  Premium Puja Items for Your Spiritual Journey
                </h3>
                <p className="text-black/90 text-xs sm:text-sm md:text-base mb-5 sm:mb-6 px-2">
                  Authentic and high-quality products to enhance your worship and rituals
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
                  <a
                    href="#shop"
                    className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold text-sm sm:text-base rounded-lg sm:rounded-xl hover:shadow-2xl hover:shadow-orange-600/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <span className="text-lg sm:text-xl">🛒</span>
                    <span className="whitespace-nowrap">Shop Now</span>
                  </a>
                  <a
                    href="#contact"
                    className="px-6 sm:px-8 py-3 sm:py-4 bg-white/20 backdrop-blur-sm border-2 border-white/60 text-black font-bold text-sm sm:text-base rounded-lg sm:rounded-xl hover:bg-white/30 hover:border-white transition-all duration-300"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/40 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <p className="text-black/90 text-[10px] xs:text-xs sm:text-sm text-center md:text-left order-2 md:order-1 drop-shadow">
              © 2024 Shivika Enterprises. All rights reserved. Serving your spiritual needs with devotion.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 order-1 md:order-2 text-[10px] xs:text-xs sm:text-sm">
              <a href="#privacy" className="text-black/90 hover:text-black transition-colors whitespace-nowrap">Privacy Policy</a>
              <span className="text-black/70 hidden xs:inline">•</span>
              <a href="#terms" className="text-black/90 hover:text-black transition-colors whitespace-nowrap">Terms of Use</a>
              <span className="text-black/70 hidden xs:inline">•</span>
              <a href="#shipping" className="text-black/90 hover:text-black transition-colors whitespace-nowrap">Shipping Policy</a>
            </div>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-5 sm:mt-6 flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
            {[
              { icon: '🌟', text: 'Authentic Products' },
              { icon: '🚚', text: 'Fast Delivery' },
              { icon: '💯', text: 'Quality Assured' },
              { icon: '🙏', text: 'Trusted by Thousands' }
            ].map((badge) => (
              <span
                key={badge.text}
                className="px-2 sm:px-3 py-1 sm:py-1.5 bg-white/25 backdrop-blur-sm border border-white/50 rounded-md sm:rounded-lg text-[10px] sm:text-xs text-black font-medium whitespace-nowrap shadow-md"
              >
                {badge.icon} {badge.text}
              </span>
            ))}
          </div>

          {/* Closing Message */}
          <div className="mt-6 sm:mt-8 text-center">
            <p className="text-black/80 text-xs sm:text-sm italic font-light drop-shadow">
              May your worship be blessed with divine grace ✨
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
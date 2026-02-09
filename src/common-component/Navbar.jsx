import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection =(id) => {
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth'});
    setMobileMenuOpen(false);
  }
 

  return (
    <nav className="bg-white/85 backdrop-blur-3xl shadow-lg sticky border-white border-1 w-full max-w-[95%] sm:max-w-[90%] lg:max-w-5xl xl:max-w-[1400px] mx-auto top-5 -mt-20 rounded-4xl z-60">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center xl:h-15 md:h-14 h-12 lg:h-14 ">
          {/* Left Menu Items */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-3 flex-1">
            <Link 
              to="/" 
              className="text-red-600 hover:text-black px-5 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Home
            </Link>
            <button onClick={()=>scrollToSection('about')}
              className="text-red-600 hover:text-black px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              About
            </button>
            <button
              onClick={()=>scrollToSection('agarbatti')}
              className="text-red-600 hover:text-black px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Agarbatti
            </button>
            <button
              onClick={()=>scrollToSection('attar')} 
              className="text-red-600 hover:text-black px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide whitespace-nowrap"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Attar
            </button>
              <button
              onClick={()=>scrollToSection('diya')}
              className="text-red-600 hover:text-black px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide whitespace-nowrap"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Ghee Diya
            </button>
          </div>

          {/* Center Logo */}
          <Link to="/">
          <div className="flex-shrink-0 ">
            <div 
              className="w-13 h-12 sm:h-18 sm:w-18 md:w-18 md:h-18 lg:w-26 lg:h-26 rounded-full flex items-center justify-center shadow-lg"
              style={{
                border: '2px solid white'
              }}
            >
              <img 
                src="/logo/logo.webp" 
                alt="Logo" 
                className="w-12 h-12 sm:h-15 sm:w-15 md:w-19 md:h-18 lg:w-40 lg:h-26 object-cover"
              />
            </div>
          </div>
          </Link>
          
          {/* Right Menu Items */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-4 flex-1 justify-end">
            {/* Travel Packages with Dropdown */}
          <button
              onClick={()=>scrollToSection('chandan-tilak')} 
              className="text-red-600 hover:text-black px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
             Chandan Tilak
            </button>

            <button
              onClick={()=>scrollToSection('combos')} 
              className="text-red-600 hover:text-black px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Combo
            </button>
            <button
              onClick={()=>scrollToSection('dhoop')}
              className="text-red-600 hover:text-black px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
             Dhoop
            </button>
            <Link 
              to="https://shivikaenterprises.com/contact-shivika-enterprises/" 
              className="text-red-600 hover:text-black px-5 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide whitespace-nowrap"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden absolute right-4 ">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-red-600"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 border-t border-gray-200 bg-white shadow-xl rounded-3xl mt-2 max-h-[calc(100vh-120px)] overflow-y-auto">
          <div className="px-4 pt-4 pb-6 space-y-3">
            <Link
              to="#"
              className="block px-4 py-3 rounded-lg text-red-600 hover:text-black font-semibold transition-all duration-300 uppercase text-sm"
              style={{ fontFamily: 'Arial, sans-serif' }}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <button
              onClick={()=>scrollToSection('about')}
              className="block px-4 py-3 rounded-lg text-red-600 hover:text-black font-semibold transition-all duration-300 uppercase text-sm"
              style={{ fontFamily: 'Arial, sans-serif' }}
       
            >
              About Us
            </button>
            <button
              onClick={()=>scrollToSection('agarbatti')}
              className="block px-4 py-3 rounded-lg text-red-600 hover:text-black font-semibold transition-all duration-300 uppercase text-sm"
              style={{ fontFamily: 'Arial, sans-serif' }}
          
            >
              Agarbatti
            </button>
            <button
              onClick={()=>scrollToSection('attar')}
              className="block px-4 py-3 rounded-lg text-red-600 hover:text-black font-semibold transition-all duration-300 uppercase text-sm"
              style={{ fontFamily: 'Arial, sans-serif' }}
             
            >
              Attar
            </button>
            
            {/* Mobile Travel Packages Dropdown */}
        

            <button
              onClick={()=>scrollToSection('diya')}
              className="block px-4 py-3 rounded-lg text-red-600 hover:text-black font-semibold transition-all duration-300 uppercase text-sm"
              style={{ fontFamily: 'Arial, sans-serif' }}
            
            >
             Ghee Diya
            </button>
            <button
              onClick={()=>scrollToSection('chandan-tilak')} 
              className="block px-4 py-3 rounded-lg text-red-600 hover:text-black font-semibold transition-all duration-300 uppercase text-sm"
              style={{ fontFamily: 'Arial, sans-serif' }}
             
            >
                         Chandan Tilak
            </button>
            <button
              onClick={()=>scrollToSection('combos')} 
              className="block px-4 py-3 rounded-lg text-red-600 hover:text-black font-semibold transition-all duration-300 uppercase text-sm"
              style={{ fontFamily: 'Arial, sans-serif' }}
          
            >
               Combo
            </button>
             <button
              onClick={()=>scrollToSection('dhoop')} 
              className="block px-4 py-3 rounded-lg text-red-600 hover:text-black font-semibold transition-all duration-300 uppercase text-sm"
              style={{ fontFamily: 'Arial, sans-serif' }}
          
            >
                Dhoop
            </button>
         
               <Link 
              to="https://shivikaenterprises.com/contact-shivika-enterprises/" 
              className="text-red-600 hover:text-black px-5 xl:px-4 py-2 rounded-lg transition-all duration-300 font-semibold text-xs xl:text-sm uppercase tracking-wide whitespace-nowrap"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </nav>
  );
}

import React, { useState, useEffect } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Compensación por el navbar fijo
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'nav-glass py-3 border-b border-brand-gold/10' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <a 
            href="#inicio" 
            onClick={(e) => scrollToSection(e, 'inicio')}
            className="text-2xl font-cursive text-brand-gold italic cursor-pointer"
          >
            Septiembre
          </a>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
          <a 
            href="#inicio" 
            onClick={(e) => scrollToSection(e, 'inicio')}
            className="hover:text-brand-gold transition-colors cursor-pointer"
          >
            Inicio
          </a>
          <a 
            href="#productos" 
            onClick={(e) => scrollToSection(e, 'productos')}
            className="hover:text-brand-gold transition-colors cursor-pointer"
          >
            Productos
          </a>
          <a 
            href="#contacto" 
            onClick={(e) => scrollToSection(e, 'contacto')}
            className="hover:text-brand-gold transition-colors cursor-pointer"
          >
            Contacto
          </a>
          
          <button onClick={onOpenCart} className="relative group flex items-center gap-2 text-brand-gold hover:text-white transition-colors ml-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-brand-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
            <span className="text-xs">Pedido</span>
          </button>
        </div>

        <button className="md:hidden text-brand-gold" onClick={onOpenCart}>
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-brand-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

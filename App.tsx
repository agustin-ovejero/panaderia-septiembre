
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import { PRODUCTS, REVIEWS } from './constants';
import { Product, CartItem } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('septiembre_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const categories = ['Todos', 'Panes', 'SÁNDWICHES', 'DULCES', 'POSTRES', 'TARTAS', 'Confitería'];

  useEffect(() => {
    localStorage.setItem('septiembre_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Todos') return PRODUCTS;
    
    return PRODUCTS.filter(p => {
      // Mapeos de compatibilidad para categorías renombradas o nuevas
      if (activeCategory === 'SÁNDWICHES') return p.category === 'Facturas' || p.category === 'SÁNDWICHES';
      if (activeCategory === 'DULCES') return p.category === 'Salado' || p.category === 'DULCES';
      
      // Si la categoría existe directamente en el producto, la usamos
      if (p.category.toUpperCase() === activeCategory.toUpperCase()) return true;

      // Fallback para categorías nuevas sin mucha data (POSTRES usa Confitería)
      if (activeCategory === 'POSTRES' && p.category === 'Confitería') return true;

      return p.category === activeCategory;
    });
  }, [activeCategory]);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: Product, quantity: number) => {
    const phoneNumber = "5491155024321";
    const message = encodeURIComponent(
      `¡Hola Panadería Septiembre! 👋\n\nQuiero realizar una compra inmediata de:\n\n*Producto:* ${product.name}\n*Cantidad:* ${quantity}\n*Total:* $${product.price * quantity}\n\n¿Me confirman disponibilidad? ¡Gracias!`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <div className="min-h-screen bg-texture selection:bg-brand-gold selection:text-brand-black">
      <Navbar 
        cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
      />
      
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />

      {/* Hero Section */}
      <section id="inicio" className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover" 
            alt="Hero background" 
          />
        </div>
        <div className="relative z-20 container mx-auto px-6 text-center">
          <span className="text-brand-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block animate-fade-in">Artesanos desde siempre</span>
          <h1 className="text-6xl md:text-8xl font-serif mb-6 leading-tight">
            Septiembre <br />
            <span className="gold-gradient-text">Panadería</span>
          </h1>
          <p className="max-w-2xl mx-auto text-white/80 text-lg font-light mb-10">
            Descubrí el auténtico sabor artesanal. Panes de masa madre, dulces tentaciones y la mejor pastelería de la zona.
          </p>
          <a 
            href="#productos" 
            onClick={(e) => scrollToSection(e, 'productos')}
            className="inline-block bg-brand-gold text-brand-black px-12 py-4 font-bold tracking-widest uppercase hover:bg-white transition-all cursor-pointer"
          >
            Ver Tienda
          </a>
        </div>
      </section>

      {/* Products Section with Filters */}
      <section id="productos" className="py-24 bg-brand-black/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif mb-6 italic">Nuestra Tienda</h2>
            <p className="text-white/40 max-w-xl mx-auto mb-12">Explorá nuestra variedad de productos recién elaborados. Seleccioná la categoría que prefieras.</p>
            
            {/* Filter Pills */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 border text-[10px] tracking-[0.2em] uppercase font-bold transition-all duration-300 ${
                    activeCategory === cat 
                    ? 'bg-brand-gold border-brand-gold text-brand-black' 
                    : 'bg-transparent border-white/20 text-white/60 hover:border-brand-gold hover:text-brand-gold'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
                onBuyNow={handleBuyNow}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-brand-gray/30">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif mb-16 italic">Voces de nuestros clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {REVIEWS.map(review => (
              <div key={review.id} className="p-8 border-l-2 border-brand-gold bg-brand-gray text-left">
                <div className="flex gap-1 text-brand-gold mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
                  ))}
                </div>
                <p className="text-xl italic font-serif mb-6 leading-relaxed">"{review.comment}"</p>
                <div>
                  <div className="font-bold text-brand-gold">{review.author}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">{review.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-brand-black pt-32 pb-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-24">
            <div className="lg:col-span-2">
              <div className="text-4xl font-cursive text-brand-gold mb-8">Septiembre</div>
              <p className="text-white/50 max-w-sm mb-8 leading-relaxed">
                Ubicados en el corazón del barrio, brindando calidez y sabor artesanal a cada vecino. Visitanos y sentí el aroma del pan recién horneado.
              </p>
              <div className="flex gap-4">
                 <a href="https://wa.me/5491155024321" target="_blank" rel="noopener noreferrer" className="inline-flex w-12 h-12 rounded-full border border-white/10 items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-all">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.319 1.592 5.548 0 10.061-4.512 10.064-10.062 0-2.69-1.048-5.216-2.953-7.124s-4.434-2.952-7.128-2.952c-5.552 0-10.064 4.512-10.066 10.062-.001 2.112.553 3.59 1.619 5.312l-1.071 3.91 4.234-1.11zm11.334-5.116c-.31-.156-1.834-.905-2.112-1.006-.279-.101-.481-.156-.684.156-.202.311-.785.986-.962 1.194-.177.21-.355.234-.664.078-.31-.156-1.307-.482-2.49-1.537-.919-.82-1.54-1.832-1.721-2.143-.18-.311-.019-.479.136-.633.14-.139.31-.361.466-.542.156-.181.208-.311.31-.518.103-.207.052-.389-.026-.544-.077-.156-.684-1.648-.936-2.259-.247-.597-.497-.516-.684-.526-.177-.01-.38-.011-.583-.011-.203 0-.532.078-.811.389-.278.311-1.064 1.042-1.064 2.541 0 1.499 1.089 2.946 1.239 3.153.15.208 2.144 3.275 5.193 4.59.725.313 1.291.5 1.731.64.73.232 1.392.2 1.917.123.585-.087 1.834-.75 2.091-1.475.257-.725.257-1.348.181-1.477-.077-.13-.279-.208-.588-.364z"/></svg>
                </a>
                <a href="https://www.instagram.com/panaderiaseptiembre/?hl=es" target="_blank" rel="noopener noreferrer" className="inline-flex w-12 h-12 rounded-full border border-white/10 items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-all">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-sm">Ubicación</h4>
              <ul className="space-y-4 text-white/50 font-light">
                <li className="flex gap-3">
                  <svg className="w-5 h-5 text-brand-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <span>20 de Septiembre 1581, B1847BFJ Rafael Calzada, Provincia de Buenos Aires</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-sm">Contacto</h4>
              <ul className="space-y-4 text-white/50 font-light text-sm">
                <li>011 5502-4321</li>
                <li>hola@septiembre.com</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-12 text-center">
            <p className="text-white/20 text-[10px] tracking-[0.4em] uppercase">
              © 2026 Panadería Septiembre - Por FolKode 
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

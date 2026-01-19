
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onBuyNow }) => {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => Math.max(1, prev - 1));

  return (
    <div className="group relative bg-brand-gray border border-white/10 overflow-hidden hover:border-brand-gold/50 transition-all duration-500 flex flex-col">
      <div className="aspect-[4/3] overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 z-10">
          <span className="bg-brand-black/80 backdrop-blur-md text-brand-gold px-3 py-1 text-[10px] font-bold uppercase tracking-widest border border-brand-gold/20">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-serif mb-2 group-hover:text-brand-gold transition-colors">{product.name}</h3>
        <p className="text-white/60 text-sm leading-relaxed mb-4 flex-1">{product.description}</p>
        
        <div className="flex items-center justify-between mb-6">
          <div className="text-brand-gold font-bold text-xl">${product.price}</div>
          
          {/* Quantity Selector */}
          <div className="flex items-center border border-white/10 bg-black/20">
            <button 
              onClick={handleDecrement}
              className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-brand-gold hover:bg-white/5 transition-colors"
            >
              -
            </button>
            <span className="w-8 text-center text-sm font-medium">{quantity}</span>
            <button 
              onClick={handleIncrement}
              className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-brand-gold hover:bg-white/5 transition-colors"
            >
              +
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button 
            onClick={() => onAddToCart(product, quantity)}
            className="border border-brand-gold text-brand-gold py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-brand-black transition-all duration-300"
          >
            Al Carrito
          </button>
          <button 
            onClick={() => onBuyNow(product, quantity)}
            className="bg-brand-gold text-brand-black py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all duration-300"
          >
            Comprar Ya
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

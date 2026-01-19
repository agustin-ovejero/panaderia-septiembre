
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, delta: number) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (items.length === 0) return;

    const phoneNumber = "5491155024321";
    
    // Construir el mensaje detallado
    let message = "¡Hola Panadería Septiembre! 👋\n\nQuiero realizar el siguiente pedido:\n\n";
    
    items.forEach(item => {
      message += `• *${item.name}* x${item.quantity} - $${item.price * item.quantity}\n`;
    });
    
    message += `\n*Total a pagar: $${total}*\n\n¿Me confirman para coordinar el retiro/envío? ¡Gracias!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-brand-gray border-l border-brand-gold/20 shadow-2xl flex flex-col">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-2xl font-serif text-brand-gold">Tu Carrito</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/40 italic">El carrito está vacío</p>
              <button onClick={onClose} className="mt-4 text-brand-gold underline uppercase text-xs tracking-widest">Empezar a comprar</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4 items-center bg-black/20 p-3 border border-white/5">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover" />
                <div className="flex-1">
                  <h3 className="font-medium text-sm">{item.name}</h3>
                  <p className="text-brand-gold font-bold text-sm">${item.price}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button onClick={() => onUpdateQuantity(item.id, -1)} className="w-6 h-6 border border-white/20 flex items-center justify-center hover:border-brand-gold">-</button>
                    <span className="text-xs">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, 1)} className="w-6 h-6 border border-white/20 flex items-center justify-center hover:border-brand-gold">+</button>
                  </div>
                </div>
                <button onClick={() => onRemove(item.id)} className="text-white/20 hover:text-red-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-black/40">
            <div className="flex justify-between items-center mb-6">
              <span className="uppercase tracking-widest text-xs text-white/60">Total</span>
              <span className="text-2xl font-serif text-brand-gold">${total}</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full bg-brand-gold text-brand-black py-4 font-bold uppercase tracking-widest hover:bg-white transition-all"
            >
              Finalizar Pedido
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;


import React, { useState } from 'react';
import { X, ShoppingBag, MessageCircle, User, MapPin } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutUIProps {
  cart: CartItem[];
  isOpen: boolean;
  onClose: () => void;
}

const CheckoutUI: React.FC<CheckoutUIProps> = ({ cart, isOpen, onClose }) => {
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 30 : 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    if (!customerName || !address) {
      alert("Please provide your name and address to continue.");
      return;
    }

    const orderList = cart.map(item => `- ${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}`).join('%0A');
    
    const message = `*New Order from KK's Take Away*%0A%0A` +
      `*Customer Name:* ${customerName}%0A` +
      `*Delivery Address:* ${address}%0A%0A` +
      `*Order Items:*%0A${orderList}%0A%0A` +
      `*Total Amount:* ₹${total}%0A%0A` +
      `I'm ready to order!`;

    const whatsappUrl = `https://wa.me/919960214268?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-end bg-black/80 backdrop-blur-md">
      <div 
        className="w-full max-w-lg h-full bg-[#0d0d0d] shadow-[0_0_100px_rgba(0,0,0,1)] border-l border-white/5 flex flex-col animate-in slide-in-from-right duration-500 ease-out"
        style={{ perspective: '1000px' }}
      >
        {/* Header */}
        <div className="p-10 border-b border-white/5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-orange-600/20 p-3 rounded-2xl">
              <ShoppingBag className="text-orange-500" size={28} />
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight">Your Order</h2>
          </div>
          <button onClick={onClose} className="p-3 bg-white/5 rounded-2xl text-gray-400 hover:text-white hover:bg-red-600/20 transition-all">
            <X size={28} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center animate-pulse">
                <ShoppingBag size={48} className="text-gray-800" />
              </div>
              <p className="text-gray-500 font-light text-lg">Your bag is empty. <br />Time to fill it with joy!</p>
            </div>
          ) : (
            <div className="space-y-12">
              <div className="space-y-6">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center group">
                    <div className="flex gap-6 items-center">
                      <div className="relative overflow-hidden w-20 h-20 rounded-3xl border border-white/5">
                        <img 
                          src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=100'} 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                      </div>
                      <div>
                        <h4 className="font-black uppercase tracking-wide text-lg">{item.name}</h4>
                        <p className="text-sm text-gray-500 font-bold">QTY: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-black text-orange-500 text-lg">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="p-8 glass-effect rounded-[2.5rem] border-white/5 space-y-4">
                <div className="flex justify-between text-gray-400 font-bold uppercase tracking-widest text-xs">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-400 font-bold uppercase tracking-widest text-xs">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-3xl font-black pt-6 border-t border-white/5">
                  <span className="uppercase tracking-tight">Total</span>
                  <span className="text-orange-600">₹{total}</span>
                </div>
              </div>

              {/* Order Info Form */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-1 bg-orange-600 rounded-full"></div>
                   <span className="font-black uppercase tracking-widest text-sm text-gray-400">Delivery Information</span>
                </div>
                <div className="relative group">
                  <User className="absolute left-5 top-5 text-gray-600 group-focus-within:text-orange-500 transition-colors" size={20} />
                  <input 
                    type="text" 
                    placeholder="Enter Your Name" 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-white/2 border border-white/10 rounded-2xl py-5 pl-14 pr-6 outline-none focus:border-orange-600 transition-all text-white placeholder:text-gray-700"
                  />
                </div>
                <div className="relative group">
                  <MapPin className="absolute left-5 top-5 text-gray-600 group-focus-within:text-orange-500 transition-colors" size={20} />
                  <textarea 
                    placeholder="Enter Full Delivery Address" 
                    rows={4}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-white/2 border border-white/10 rounded-2xl py-5 pl-14 pr-6 outline-none focus:border-orange-600 transition-all text-white placeholder:text-gray-700 resize-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-10 border-t border-white/5 bg-black">
          <button 
            onClick={handlePlaceOrder}
            disabled={cart.length === 0}
            className="w-full orange-gradient text-white py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-sm hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-30 disabled:grayscale flex items-center justify-center gap-4 shadow-[0_20px_50px_rgba(255,77,0,0.3)]"
          >
            <MessageCircle size={24} />
            Place Order on WhatsApp
          </button>
          <p className="text-center text-[10px] text-gray-700 mt-6 font-black uppercase tracking-[0.3em]">Direct link to WhatsApp for instant confirmation</p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutUI;

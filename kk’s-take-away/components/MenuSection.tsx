
import React, { useState } from 'react';
import { Plus, Utensils } from 'lucide-react';
import { MENU_ITEMS, CATEGORIES } from '../constants';
import { FoodCategory, MenuItem, CartItem } from '../types';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
  cart: CartItem[];
}

const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart, cart }) => {
  const [activeCategory, setActiveCategory] = useState<FoodCategory | 'All'>('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const getItemQuantity = (id: string) => {
    return cart.find(i => i.id === id)?.quantity || 0;
  };

  return (
    <section id="menu" className="py-32 px-4 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight">
            The <span className="text-orange-600 italic">Flavor</span> Vault
          </h2>
          <div className="w-24 h-2 bg-orange-600 mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto font-light text-lg">Every item is a signature creation. Explore Solapur's most addictive menu.</p>
        </div>

        {/* Categories with 3D Pop */}
        <div className="flex flex-wrap justify-center gap-3 mb-20 overflow-x-auto pb-4 no-scrollbar">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 ${
              activeCategory === 'All' 
              ? 'orange-gradient text-white shadow-[0_10px_25px_rgba(255,77,0,0.4)] -translate-y-1' 
              : 'glass-effect text-gray-500 hover:text-white border-white/5 hover:border-white/20'
            }`}
          >
            All Items
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 ${
                activeCategory === cat 
                ? 'orange-gradient text-white shadow-[0_10px_25px_rgba(255,77,0,0.4)] -translate-y-1' 
                : 'glass-effect text-gray-500 hover:text-white border-white/5 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid with 3D Motion */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 perspective-1000">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="card-3d group relative glass-effect rounded-[2.5rem] overflow-hidden border-white/5 hover:border-orange-500/30 transition-all duration-500 preserve-3d"
            >
              <div className="h-56 overflow-hidden relative flex items-center justify-center bg-white/2 preserve-3d transition-transform duration-500 group-hover:translateZ(40px)">
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-1000 ease-out"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-4 text-white/10 group-hover:text-orange-500/20 transition-colors duration-500">
                    <Utensils size={64} strokeWidth={1} />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Signature</span>
                  </div>
                )}
                
                {item.badge && (
                  <span className="absolute top-5 left-5 bg-red-600 text-white text-[10px] font-black px-3 py-1.5 rounded-xl shadow-2xl uppercase tracking-widest group-hover:translateZ(60px) transition-transform duration-500">
                    {item.badge}
                  </span>
                )}
                <div className="absolute top-5 right-5 bg-black/80 backdrop-blur-2xl px-4 py-2 rounded-2xl border border-white/10 group-hover:translateZ(80px) transition-transform duration-500">
                  <span className="text-orange-500 font-black text-lg">₹{item.price}</span>
                </div>
              </div>
              
              <div className="p-8 space-y-4 transition-transform duration-500 group-hover:translateZ(50px)">
                <h3 className="text-2xl font-black uppercase tracking-tight group-hover:text-orange-500 transition-colors duration-300">{item.name}</h3>
                <p className="text-gray-500 text-sm font-light leading-relaxed h-12 overflow-hidden line-clamp-2">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 transition-transform duration-500 group-hover:translateZ(20px)">
                  <div className="flex items-center gap-3">
                    {getItemQuantity(item.id) > 0 ? (
                      <div className="bg-orange-600/10 rounded-2xl px-4 py-2 border border-orange-500/20 animate-in zoom-in duration-300">
                        <span className="text-orange-500 font-black text-sm">{getItemQuantity(item.id)} x</span>
                      </div>
                    ) : (
                      <span className="text-[10px] font-bold text-gray-700 uppercase tracking-widest">Available</span>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => onAddToCart(item)}
                    className="bg-white/5 hover:bg-orange-600 text-white p-4 rounded-2xl transition-all duration-300 active:scale-90 shadow-xl hover:shadow-orange-600/30 group/btn border border-white/10 hover:border-orange-500"
                  >
                    <Plus size={24} className="group-active/btn:rotate-180 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;


import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter, 
  Utensils, 
  ArrowRight,
  Star,
  Zap,
  Leaf
} from 'lucide-react';
import MenuSection from './components/MenuSection';
import CheckoutUI from './components/CheckoutUI';
import FloatingButtons from './components/FloatingButtons';
import { MenuItem, CartItem } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartBumping, setIsCartBumping] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const totalItems = cart.reduce((acc, i) => acc + i.quantity, 0);

  useEffect(() => {
    if (totalItems === 0) return;
    setIsCartBumping(true);
    const timer = setTimeout(() => setIsCartBumping(false), 300);
    return () => clearTimeout(timer);
  }, [totalItems]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    if (cart.length === 0) setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-orange-500 selection:text-white bg-[#0a0a0a]">
      {/* Header */}
      <nav className={`fixed top-0 left-0 w-full z-[80] transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-xl py-3 shadow-2xl border-b border-white/5' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={(e) => scrollToSection(e as any, 'home')}>
            <div className="w-10 h-10 orange-gradient rounded-xl flex items-center justify-center rotate-12 group-hover:rotate-0 transition-all duration-500 shadow-[0_0_20px_rgba(255,77,0,0.3)]">
              <Utensils className="text-white" size={24} />
            </div>
            <span className="text-2xl font-brand tracking-widest text-white group-hover:text-orange-500 transition-colors">KK'S TAKE AWAY</span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-xs font-bold tracking-widest text-gray-400">
            {['HOME', 'MENU', 'ABOUT', 'LOCATION'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                onClick={(e) => scrollToSection(e, item.toLowerCase())} 
                className="hover:text-orange-500 transition-all relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <button 
            onClick={() => setIsCheckoutOpen(true)}
            className={`relative p-2.5 bg-white/5 rounded-full border border-white/10 text-white hover:text-orange-500 hover:border-orange-500/50 transition-all duration-300 ${isCartBumping ? 'scale-110' : 'scale-100'}`}
          >
            <ShoppingBag size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#0a0a0a] animate-bounce">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero Section with 3D Parallax */}
      <section 
        id="home" 
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden perspective-1000"
      >
        {/* Animated Background Orbs */}
        <div 
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/20 blur-[150px] rounded-full transition-transform duration-700 ease-out"
          style={{ transform: `translate(${mousePos.x * 50}px, ${mousePos.y * 50}px)` }}
        ></div>
        <div 
          className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-600/10 blur-[120px] rounded-full transition-transform duration-1000 ease-out"
          style={{ transform: `translate(${mousePos.x * -30}px, ${mousePos.y * -30}px)` }}
        ></div>
        
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center z-10">
          <div 
            className="space-y-8 transition-transform duration-300 ease-out"
            style={{ transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)` }}
          >
            <div className="inline-flex items-center gap-2 bg-orange-600/10 text-orange-500 px-5 py-2.5 rounded-full border border-orange-500/20 text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
              <Zap size={14} className="fill-orange-500" /> Solapur's Iconic Spot
            </div>
            <h1 className="text-7xl md:text-9xl font-brand text-white leading-[0.85] tracking-tight">
              FAST • FRESH <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500 drop-shadow-2xl">FLAVORFUL</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-lg leading-relaxed font-light">
              We bring the sizzle to your doorstep. Experience the crunch of perfection and the melt of premium ingredients.
            </p>
            <div className="flex flex-wrap gap-5 pt-4">
              <button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="orange-gradient text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 shadow-[0_20px_40px_rgba(255,77,0,0.3)] hover:shadow-[0_25px_50px_rgba(255,77,0,0.4)] hover:-translate-y-1 transition-all active:scale-95"
              >
                Order Now <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="glass-effect text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1"
              >
                The Menu
              </button>
            </div>
          </div>

          <div 
            className="relative preserve-3d transition-transform duration-500 ease-out"
            style={{ 
              transform: `rotateY(${mousePos.x * 15}deg) rotateX(${mousePos.y * -15}deg) translateZ(50px)` 
            }}
          >
            <div className="relative z-10 animate-float">
              <img 
                src="https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&q=80&w=800" 
                alt="Delicious Burger" 
                className="w-full max-w-md mx-auto drop-shadow-[0_50px_50px_rgba(255,77,0,0.4)] rounded-[40px] transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* 3D Floating Badges */}
            <div 
              className="absolute top-0 -right-4 glass-effect p-5 rounded-3xl flex items-center gap-4 animate-bounce shadow-2xl border-white/20 backdrop-blur-2xl transition-transform duration-300"
              style={{ transform: `translateZ(80px) translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)` }}
            >
              <div className="bg-green-500/20 p-3 rounded-2xl">
                <Leaf size={24} className="text-green-500" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Quality</p>
                <p className="font-black text-sm">FRESH DAILY</p>
              </div>
            </div>
            
            <div 
              className="absolute bottom-10 -left-12 glass-effect p-5 rounded-3xl flex items-center gap-4 shadow-2xl border-white/20 backdrop-blur-2xl transition-transform duration-300"
              style={{ transform: `translateZ(100px) translate(${mousePos.x * -60}px, ${mousePos.y * -60}px)` }}
            >
              <div className="bg-orange-500/20 p-3 rounded-2xl">
                <Star size={24} className="text-orange-500 fill-orange-500" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Rating</p>
                <p className="font-black text-sm">4.9 TOP RATED</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-[#080808] relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 relative perspective-1000">
            <div className="grid grid-cols-2 gap-6 preserve-3d">
              <div className="transform hover:translateZ(30px) transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=400" 
                  alt="Food prep" 
                  className="rounded-[2.5rem] h-72 w-full object-cover shadow-2xl border border-white/5"
                />
              </div>
              <div className="transform translate-y-12 hover:translateZ(50px) transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=400" 
                  alt="Pizza" 
                  className="rounded-[2.5rem] h-72 w-full object-cover shadow-2xl border border-white/5"
                />
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 orange-gradient rounded-full blur-[100px] opacity-10"></div>
          </div>
          
          <div className="order-1 md:order-2 space-y-8">
            <h2 className="text-5xl md:text-6xl font-black leading-tight uppercase tracking-tight">
              Crafting <span className="text-orange-600 italic">Flavor</span> <br />Since Day One
            </h2>
            <div className="w-20 h-2 bg-orange-600 rounded-full"></div>
            <p className="text-gray-400 text-xl leading-relaxed font-light">
              At <span className="text-white font-bold">KK's Take Away</span>, we don't just sell food; we serve memories. Every burger flipped and every pizza tossed is a testament to our dedication to Solapur's culinary scene.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex items-center gap-5 p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-colors">
                <div className="bg-orange-600/20 p-3 rounded-xl text-orange-500 group-hover:scale-110 transition-transform">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wider">Fast Service</h4>
                  <p className="text-xs text-gray-500">Ready in 15-20 mins</p>
                </div>
              </div>
              <div className="flex items-center gap-5 p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-colors">
                <div className="bg-red-600/20 p-3 rounded-xl text-red-500 group-hover:scale-110 transition-transform">
                  <Utensils size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wider">Hygiene Pro</h4>
                  <p className="text-xs text-gray-500">Certified Kitchen</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MenuSection onAddToCart={addToCart} cart={cart} />

      {/* Location Section */}
      <section id="location" className="py-32 px-6 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-10 relative z-10">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tight leading-none">
              Visit the <br /><span className="text-orange-600 italic">Hub of Taste</span>
            </h2>
            <div className="space-y-8">
              <div className="group flex items-start gap-6 p-6 rounded-3xl hover:bg-white/5 transition-all border border-transparent hover:border-white/5">
                <div className="bg-orange-600 shadow-[0_10px_30px_rgba(255,77,0,0.4)] p-4 rounded-2xl group-hover:rotate-6 transition-all">
                  <MapPin className="text-white" size={28} />
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-2 uppercase tracking-wide">Solapur HQ</h4>
                  <p className="text-gray-400 text-lg leading-relaxed">Jawaharlal Housing Society, Solapur, Maharashtra 413005</p>
                  <p className="text-orange-500 font-black mt-3 text-sm tracking-widest cursor-pointer hover:underline uppercase">Plus Code: MW79+C8</p>
                </div>
              </div>
              <div className="group flex items-start gap-6 p-6 rounded-3xl hover:bg-white/5 transition-all border border-transparent hover:border-white/5">
                <div className="bg-red-600 shadow-[0_10px_30px_rgba(225,29,72,0.4)] p-4 rounded-2xl group-hover:-rotate-6 transition-all">
                  <Phone className="text-white" size={28} />
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-2 uppercase tracking-wide">Hotline</h4>
                  <p className="text-gray-400 text-lg">09960214268</p>
                  <p className="text-gray-400 text-lg">WhatsApp: +91 9960214268</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[500px] rounded-[3rem] overflow-hidden border-8 border-white/5 relative shadow-[0_50px_100px_rgba(0,0,0,0.5)] transform hover:scale-[1.02] transition-all duration-700">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15206.516854153!2d75.90639!3d17.65992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc5da64030d979b%3A0x673d314811a2f90a!2sSolapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1715850000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) grayscale(100%) brightness(0.7) contrast(1.2)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              title="KKs Takeaway"
            ></iframe>
            <div className="absolute top-6 left-6 glass-effect p-3 rounded-2xl flex items-center gap-3 backdrop-blur-3xl border-white/20">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-ping"></div>
              <span className="text-xs font-black tracking-widest text-white uppercase">Live from Solapur</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] pt-32 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="space-y-8">
              <div className="flex items-center gap-3" onClick={(e) => scrollToSection(e as any, 'home')}>
                <div className="w-10 h-10 orange-gradient rounded-xl flex items-center justify-center rotate-12">
                  <Utensils className="text-white" size={24} />
                </div>
                <span className="text-2xl font-brand tracking-widest text-white">KK'S TAKE AWAY</span>
              </div>
              <p className="text-gray-500 leading-relaxed text-sm font-light">
                Redefining the takeaway experience in Solapur with bold flavors, high-speed delivery, and a passion for culinary excellence.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                  <a key={idx} href="#" className="bg-white/5 p-4 rounded-2xl hover:bg-orange-600 hover:text-white hover:-translate-y-2 transition-all duration-300 text-gray-500">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-black uppercase tracking-[0.2em] mb-8 text-sm">Navigation</h4>
              <ul className="space-y-4 text-gray-500 text-sm font-medium">
                {['Home', 'Menu', 'About Us', 'Contact'].map((item) => (
                  <li key={item}><a href={`#${item.toLowerCase().replace(' ', '')}`} className="hover:text-orange-500 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-black uppercase tracking-[0.2em] mb-8 text-sm">Customer Care</h4>
              <ul className="space-y-4 text-gray-500 text-sm font-medium">
                {['Track Order', 'Privacy Policy', 'Refunds', 'Terms'].map((item) => (
                  <li key={item}><a href="#" className="hover:text-orange-500 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-white font-black uppercase tracking-[0.2em] mb-4 text-sm">Newsletter</h4>
              <p className="text-gray-500 text-sm font-light leading-relaxed">Join the club for exclusive offers and secret menu drops.</p>
              <div className="flex flex-col gap-4">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-orange-600 transition-all text-white text-sm"
                />
                <button className="orange-gradient text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-orange-600/20">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-600 text-xs font-bold uppercase tracking-[0.3em]">
            <p>&copy; 2024 KK's Take Away Solapur.</p>
            <p>Built for speed and flavor.</p>
          </div>
        </div>
      </footer>

      <CheckoutUI 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        cart={cart}
      />
      
      <FloatingButtons />
    </div>
  );
};

export default App;

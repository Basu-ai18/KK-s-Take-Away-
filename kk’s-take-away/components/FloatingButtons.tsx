
import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const FloatingButtons: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      <a
        href="https://wa.me/919960214268"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center"
        aria-label="WhatsApp Us"
      >
        <MessageCircle size={28} />
      </a>
      <a
        href="tel:09960214268"
        className="bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center"
        aria-label="Call Now"
      >
        <Phone size={28} />
      </a>
    </div>
  );
};

export default FloatingButtons;

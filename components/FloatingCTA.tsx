
import React from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingCTA: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end space-y-4">
      {/* Label Tooltip */}
      <div className="bg-indigo-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl mb-1 animate-bounce">
        Message Saba directly
      </div>
      
      {/* WhatsApp Button */}
      <a 
        href="https://wa.link/z95prj" 
        target="_blank"
        className="bg-green-500 text-white p-4 rounded-full shadow-2xl shadow-green-200 hover:bg-green-600 transition-all hover:scale-110 flex items-center group overflow-hidden"
      >
        <span className="max-w-0 group-hover:max-w-xs group-hover:mr-2 transition-all duration-500 ease-in-out whitespace-nowrap font-bold">
          Connect Now
        </span>
        <MessageCircle size={28} />
      </a>
    </div>
  );
};

export default FloatingCTA;

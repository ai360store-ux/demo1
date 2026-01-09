
import React from 'react';
import { Instagram, Facebook, Linkedin, Phone } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-100 py-3 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <img 
            src="https://sabashaikh.com/wp-content/uploads/2025/10/cropped-Black-White-Modern-Letter-AG-Logo.png" 
            alt="Saba Shaikh Logo" 
            className="h-10 w-auto"
          />
          <span className="hidden md:block font-bold text-lg text-indigo-900 tracking-tight">
            SABA SHAIKH
          </span>
        </div>
        
        <div className="flex items-center space-x-4 md:space-x-6">
          <a href="https://www.facebook.com/profile.php?id=61582543662998" target="_blank" className="text-gray-500 hover:text-indigo-600 transition-colors">
            <Facebook size={20} />
          </a>
          <a href="https://wa.link/lrhufs" target="_blank" className="text-gray-500 hover:text-pink-600 transition-colors">
            <Instagram size={20} />
          </a>
          <a href="http://www.linkedin.com/in/sabasamirshaikh" target="_blank" className="text-gray-500 hover:text-blue-600 transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="https://wa.link/z95prj" className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all flex items-center space-x-2">
            <Phone size={16} />
            <span>Connect</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;

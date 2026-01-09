
import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          <div>
            <img 
              src="https://sabashaikh.com/wp-content/uploads/2025/10/cropped-Black-White-Modern-Letter-AG-Logo.png" 
              alt="Logo" 
              className="h-12 mb-6"
            />
            <p className="text-gray-600 leading-relaxed">
              Empowering passionate learners to grow with confidence, clarity, and consistency. 
              Bridging the gap between homemakers and digital excellence.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-indigo-950 mb-6 text-lg">Contact Details</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-600">
                <MapPin className="text-indigo-600 mt-1 flex-shrink-0" size={18} />
                <span>Business Park Apartment, Near Gandhi Statue, Bhusawal 425201, Maharashtra</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-600">
                <Phone className="text-indigo-600 flex-shrink-0" size={18} />
                <span>+91 9284663515 / +91 7276212195</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-600">
                <Mail className="text-indigo-600 flex-shrink-0" size={18} />
                <span>expertsabashaikh@gmail.com</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-indigo-950 mb-6 text-lg">Quick Links</h4>
            <div className="flex flex-col space-y-3">
              <a href="#mentor" className="text-gray-600 hover:text-indigo-600 transition-colors">About Mentor</a>
              <a href="#steps" className="text-gray-600 hover:text-indigo-600 transition-colors">How to Join</a>
              <a href="https://wa.link/z95prj" className="text-gray-600 hover:text-indigo-600 transition-colors">WhatsApp Support</a>
              <a href="https://shorturl.at/l3Wmq" className="text-gray-600 hover:text-indigo-600 transition-colors">Intro Video</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2025 sabashaikh.com | Designed and Powered by Mrs. Saba Samir Shaikh</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

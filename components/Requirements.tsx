
import React from 'react';
import { Smartphone, Laptop, Wifi } from 'lucide-react';

const Requirements: React.FC = () => {
  const items = [
    {
      icon: <Smartphone className="text-indigo-600" size={32} />,
      title: "Smartphone",
      desc: "A basic Android or iPhone is all you need to start."
    },
    {
      icon: <Laptop className="text-indigo-600" size={32} />,
      title: "Laptop (Optional)",
      desc: "Helpful for advanced tasks but not mandatory."
    },
    {
      icon: <Wifi className="text-indigo-600" size={32} />,
      title: "Internet Connection",
      desc: "Reliable data to attend live sessions from home."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-950 mb-4">What You Need to Start</h2>
        <p className="text-gray-600 mb-12 max-w-xl mx-auto">No advanced degrees or tech expertise required. Just your passion to learn.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-indigo-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Requirements;

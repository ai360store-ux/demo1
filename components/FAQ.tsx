
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, MessageCircle, ShieldCheck, Clock, GraduationCap } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqCategories = [
    {
      title: "Course & Skills",
      icon: <GraduationCap className="text-indigo-600" size={20} />,
      items: [
        {
          q: "What exactly will I learn in this program?",
          a: "You'll master essential digital tools: Canva for design, social media management (Instagram/FB), basic AI tools like ChatGPT for content, and digital freelancing basics. Everything is tailored for beginners."
        },
        {
          q: "Do I need any prior technical experience?",
          a: "Not at all! Most of our successful students started with zero technical knowledge. If you can use WhatsApp, you have enough starting skill to join us."
        }
      ]
    },
    {
      title: "Trust & Safety",
      icon: <ShieldCheck className="text-indigo-600" size={20} />,
      items: [
        {
          q: "Is this program genuine and safe for women?",
          a: "Yes, 100%. We are a community of 1,000+ women. Our environment is strictly professional, supportive, and designed to make every learner feel safe while they grow."
        },
        {
          q: "Is there a joining fee involved?",
          a: "Yes, there is a small, transparent joining fee that covers your lifetime access to the community and basic training materials. No hidden charges, ever."
        }
      ]
    },
    {
      title: "Logistics & Time",
      icon: <Clock className="text-indigo-600" size={20} />,
      items: [
        {
          q: "How much time do I need to give daily?",
          a: "Consistency is key. We recommend just 1-2 hours daily. You can choose your own time, making it perfect for busy homemakers and students."
        },
        {
          q: "Can I do this while managing my job or studies?",
          a: "Absolutely! Our sessions are recorded and the community is active 24/7. You can learn at your own pace without disturbing your current routine."
        }
      ]
    }
  ];

  // Flatten for index tracking
  const allFaqs = faqCategories.flatMap(cat => cat.items);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-100 to-transparent"></div>
      
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-50 rounded-2xl mb-4">
            <HelpCircle className="text-indigo-600" size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-indigo-950 mb-4 tracking-tight">Common Questions</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Everything you need to know about starting your digital journey with us.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side: Categories & Content */}
          <div className="lg:col-span-8 space-y-8">
            {faqCategories.map((category, catIdx) => (
              <div key={catIdx} className="space-y-4">
                <div className="flex items-center space-x-2 px-2">
                  {category.icon}
                  <h3 className="text-sm font-bold text-indigo-900 uppercase tracking-widest">{category.title}</h3>
                </div>
                <div className="space-y-3">
                  {category.items.map((item, itemIdx) => {
                    const globalIdx = faqCategories.slice(0, catIdx).reduce((acc, c) => acc + c.items.length, 0) + itemIdx;
                    const isOpen = openIndex === globalIdx;
                    
                    return (
                      <div 
                        key={globalIdx} 
                        className={`group transition-all duration-300 rounded-2xl border ${isOpen ? 'bg-indigo-50/50 border-indigo-200 shadow-sm' : 'bg-white border-slate-100 hover:border-indigo-100 hover:shadow-md'}`}
                      >
                        <button 
                          onClick={() => setOpenIndex(isOpen ? null : globalIdx)}
                          className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                        >
                          <span className={`font-bold transition-colors ${isOpen ? 'text-indigo-900' : 'text-slate-700 group-hover:text-indigo-600'}`}>
                            {item.q}
                          </span>
                          <div className={`flex-shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-indigo-600 text-white rotate-180' : 'bg-slate-50 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600'}`}>
                            {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                          </div>
                        </button>
                        <div 
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                          <div className="px-5 pb-6 text-gray-600 leading-relaxed border-t border-indigo-100/50 pt-4">
                            {item.a}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Direct Support Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2rem] p-8 text-white shadow-2xl shadow-indigo-200">
              <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                <MessageCircle size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
              <p className="text-indigo-100 mb-8 leading-relaxed">
                If you didn't find the answer you were looking for, message me directly. I'm here to help you get full clarity.
              </p>
              <a 
                href="https://wa.link/z95prj" 
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-white text-indigo-700 font-bold py-4 rounded-xl text-center hover:bg-indigo-50 transition-all transform hover:-translate-y-1 active:scale-95 shadow-lg"
              >
                Chat with Saba
              </a>
              <p className="mt-6 text-xs text-indigo-200/80 text-center">
                Usually replies within 2-4 hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

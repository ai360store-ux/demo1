
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, MessageCircle, ShieldCheck, Clock, GraduationCap, Heart } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqCategories = [
    {
      title: "Learning Journey",
      icon: <GraduationCap className="text-indigo-600" size={20} />,
      items: [
        {
          q: "I have no technical knowledge. Can I really learn this?",
          a: "Absolutely! My training is specifically designed for beginners. If you know how to use basic WhatsApp and Instagram, you already have 50% of the skills needed. I will teach you the rest step-by-step."
        },
        {
          q: "What exact skills are we focusing on?",
          a: "We focus on 'Digital Assets'—learning how to use tools like Canva for creative work, social media management, and modern AI tools that make work 10x faster and easier for you."
        }
      ]
    },
    {
      title: "Time & Flexibility",
      icon: <Clock className="text-indigo-600" size={20} />,
      items: [
        {
          q: "I am a busy housewife. How much time do I need?",
          a: "Most of our successful learners give just 1-2 hours a day. The beauty of digital skills is that you can learn and work at your own pace, whenever the kids are at school or you have some quiet time."
        }
      ]
    },
    {
      title: "Trust & Support",
      icon: <ShieldCheck className="text-indigo-600" size={20} />,
      items: [
        {
          q: "Is this safe and authentic for women?",
          a: "Yes. This is a community by a woman, for women. We have over 1,000 active learners. Your safety and growth are my top priorities. We are a registered entity and provide genuine support."
        },
        {
          q: "Will I get help if I get stuck somewhere?",
          a: "Always! You won't just get videos; you get access to our community group where I and other experienced learners are available to clear your doubts on WhatsApp."
        }
      ]
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-1/3">
            <div className="sticky top-24">
              <div className="inline-flex items-center space-x-2 text-indigo-600 font-bold uppercase tracking-wider text-sm mb-4">
                <HelpCircle size={20} />
                <span>Got Questions?</span>
              </div>
              <h2 className="text-4xl font-bold text-indigo-950 mb-6 leading-tight">Authentic Answers for Your Peace of Mind</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                I understand you might have doubts before starting something new. Here are the honest answers to what most women ask me.
              </p>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-100">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-pink-100 p-2 rounded-full">
                    <Heart className="text-pink-600" size={20} />
                  </div>
                  <span className="font-bold text-indigo-900">Personal Support</span>
                </div>
                <p className="text-sm text-gray-500 mb-6 italic">
                  "If your question isn't here, don't hesitate to reach out. I'm just a WhatsApp message away."
                </p>
                <a 
                  href="https://wa.link/z95prj"
                  className="flex items-center justify-center space-x-2 w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors"
                >
                  <MessageCircle size={18} />
                  <span>Ask me Directly</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 space-y-10">
            {faqCategories.map((category, catIdx) => (
              <div key={catIdx} className="animate-fadeIn" style={{ animationDelay: `${catIdx * 150}ms` }}>
                <div className="flex items-center space-x-3 mb-6 px-4">
                  <div className="bg-white p-2 rounded-lg shadow-sm border border-indigo-50">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-indigo-900 text-lg">{category.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.items.map((item, itemIdx) => {
                    const globalIdx = faqCategories.slice(0, catIdx).reduce((acc, c) => acc + c.items.length, 0) + itemIdx;
                    const isOpen = openIndex === globalIdx;
                    
                    return (
                      <div 
                        key={globalIdx}
                        className={`transition-all duration-300 rounded-2xl border ${isOpen ? 'bg-white border-indigo-200 shadow-lg' : 'bg-white/50 border-slate-200 hover:border-indigo-100'}`}
                      >
                        <button 
                          onClick={() => setOpenIndex(isOpen ? null : globalIdx)}
                          className="w-full flex items-center justify-between p-6 text-left"
                        >
                          <span className={`font-bold transition-colors ${isOpen ? 'text-indigo-900' : 'text-slate-700'}`}>
                            {item.q}
                          </span>
                          <div className={`flex-shrink-0 ml-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-indigo-600 text-white rotate-180' : 'bg-slate-100 text-slate-400'}`}>
                            {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                          </div>
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-6 text-gray-600 leading-relaxed animate-fadeIn">
                            <div className="pt-4 border-t border-slate-100">
                              {item.a}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

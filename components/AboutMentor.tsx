
import React from 'react';
import { ShieldCheck, Heart, Sparkles } from 'lucide-react';

const AboutMentor: React.FC = () => {
  return (
    <section id="mentor" className="py-20 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-indigo-100 rounded-full -z-10 animate-bounce"></div>
            <div className="bg-white p-4 rounded-3xl shadow-2xl relative">
              <img 
                src="https://sabashaikh.com/wp-content/uploads/2025/10/20251026_024817-scaled.jpg" 
                alt="Mrs. Saba Samir Shaikh" 
                className="rounded-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block border border-indigo-50">
                <div className="flex items-center space-x-3">
                  <div className="bg-indigo-100 p-2 rounded-lg">
                    <ShieldCheck className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Verified Mentor</p>
                    <p className="text-sm font-bold text-indigo-900 italic">Civil Engineer by degree</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="inline-flex items-center text-indigo-600 font-semibold mb-4 tracking-wider uppercase text-sm">
              <Sparkles size={16} className="mr-2" />
              Meet Your Mentor
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-indigo-950 mb-6">I'm Mrs. Saba Samir Shaikh</h2>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                Living in Bhusawal, Maharashtra, I started as a Housewife trying to figure out how to do something meaningful from home.
              </p>
              <p>
                By education, I'm a <span className="font-semibold text-indigo-900">Civil Engineer</span>. But a 9-to-5 job never matched my goals. I wanted freedom, peace, and time with my family.
              </p>
              <p className="bg-white p-6 rounded-xl border-l-4 border-indigo-600 shadow-sm">
                "Here, you don’t need to be techy or perfect. You just need to start small, and I’ll guide you from there."
              </p>
              <div className="flex items-center space-x-4 pt-4">
                <div className="flex items-center space-x-2 text-indigo-900 font-bold">
                  <Heart size={20} className="text-pink-500 fill-pink-500" />
                  <span>Empathy-First Learning</span>
                </div>
                <div className="h-6 w-px bg-gray-300 mx-4"></div>
                <div className="flex items-center space-x-2 text-indigo-900 font-bold">
                  <Sparkles size={20} className="text-indigo-500" />
                  <span>Practical Skills</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMentor;

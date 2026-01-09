
import React from 'react';
import { MessageCircle, ArrowRight, Star, Users, CheckCircle2, Sparkles, BookOpen, GraduationCap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-white pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0.6))]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-indigo-100/40 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-pink-100/40 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        
        <div className="absolute top-[10%] right-[15%] text-indigo-100/30 animate-float">
          <BookOpen size={100} strokeWidth={1} />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          <div className="lg:w-1/2 text-left">
            <div className="inline-flex items-center bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-8 shadow-sm">
              <span className="bg-indigo-600 text-white text-[10px] uppercase font-bold px-2.5 py-1 rounded-full mr-3 tracking-wider">Empowering Women</span>
              <span className="text-sm font-semibold text-indigo-900 flex items-center">
                <Users size={14} className="mr-1.5" />
                1,000+ Learners Growing Together
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-indigo-950 leading-[1.15] mb-6">
              Empower Yourself with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
                Digital Excellence
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
              Master essential online tools and modern digital skills from home. Simplified training designed for women who want to grow with confidence.
            </p>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
              <a 
                href="https://wa.link/z95prj" 
                className="w-full sm:w-auto bg-green-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-green-700 transition-all transform hover:scale-105 shadow-xl shadow-green-200 flex items-center justify-center group"
              >
                <MessageCircle className="mr-2 group-hover:rotate-12 transition-transform" />
                Join on WhatsApp
              </a>
              <a 
                href="#mentor" 
                className="w-full sm:w-auto text-indigo-700 font-bold px-8 py-4 rounded-2xl flex items-center justify-center hover:bg-indigo-50 transition-colors border border-indigo-100 bg-white/50 backdrop-blur-sm"
              >
                Learn More
                <ArrowRight className="ml-2" size={18} />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md">
              <div className="flex items-center space-x-2 text-gray-700 font-medium">
                <CheckCircle2 size={18} className="text-indigo-600" />
                <span>Zero Experience Needed</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700 font-medium">
                <CheckCircle2 size={18} className="text-indigo-600" />
                <span>Step-by-Step Training</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative z-10 animate-float">
              <div className="bg-white p-3 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.12)] border border-slate-100 relative overflow-hidden group">
                <img 
                  src="https://sabashaikh.com/wp-content/uploads/2025/10/20251026_024844-scaled.jpg" 
                  alt="Saba Shaikh Digital Skills Mentor" 
                  className="rounded-[2.5rem] w-full h-[550px] object-cover object-center transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/50 via-transparent to-transparent opacity-60"></div>
                
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-indigo-900 font-bold text-lg mb-0.5">Mrs. Saba Shaikh</p>
                      <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Founder & Personal Mentor</p>
                    </div>
                    <div className="flex items-center bg-indigo-100 px-3 py-1.5 rounded-full">
                      <Star size={14} className="text-indigo-600 fill-indigo-600 mr-1" />
                      <span className="text-indigo-900 font-bold text-sm tracking-tighter">5.0 RATING</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute top-[35%] -left-10 bg-white p-4 rounded-2xl shadow-2xl border border-pink-50 animation-delay-2000 animate-float transition-all z-20">
                <div className="bg-pink-500 p-2 rounded-xl mb-2 inline-block">
                  <Sparkles className="text-white" size={20} />
                </div>
                <p className="text-[10px] font-extrabold text-indigo-900 uppercase tracking-widest">Growing Daily</p>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] bg-indigo-50/40 rounded-full -z-10 border border-indigo-100/30 scale-95 blur-sm"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


import React from 'react';
import { PhoneCall, PlayCircle, Users, Bookmark } from 'lucide-react';

const Steps: React.FC = () => {
  const steps = [
    {
      icon: <Bookmark className="text-indigo-600" />,
      title: "Save My Number",
      desc: "Stay connected directly on WhatsApp.",
      action: "wa.me/919284663515"
    },
    {
      icon: <Users className="text-indigo-600" />,
      title: "Join Community",
      desc: "Access our exclusive learning group.",
      action: "chat.whatsapp.com/DREkKBVqsUgGuj4nagf2Tw"
    },
    {
      icon: <PlayCircle className="text-indigo-600" />,
      title: "Watch Intro Video",
      desc: "See exactly how we work and learn.",
      action: "shorturl.at/l3Wmq"
    },
    {
      icon: <PhoneCall className="text-indigo-600" />,
      title: "Call for Clarity",
      desc: "Get all your doubts cleared in person.",
      action: "wa.me/919284663515"
    }
  ];

  return (
    <section id="steps" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-950 mb-4">Start in 4 Simple Steps</h2>
          <p className="text-gray-600">Your journey to digital excellence is just a click away.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="group relative">
              <div className="bg-indigo-50 rounded-3xl p-8 h-full border border-transparent hover:border-indigo-200 hover:bg-white hover:shadow-xl transition-all duration-300">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                  {idx + 1}
                </div>
                <div className="mb-6 bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-indigo-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 mb-6">{step.desc}</p>
                <a 
                  href={`https://${step.action}`} 
                  target="_blank"
                  className="text-indigo-600 font-bold inline-flex items-center text-sm group-hover:underline"
                >
                  Action Now 
                  <ArrowRight size={14} className="ml-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ArrowRight = ({size, className}: {size: number, className?: string}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
);

export default Steps;

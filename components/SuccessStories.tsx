
import React from 'react';
import { Play } from 'lucide-react';

const SuccessStories: React.FC = () => {
  const stories = [
    { 
      name: "Sadiya Jabeen", 
      location: "Housewife - Hyderabad", 
      video: "https://sabashaikh.com/wp-content/uploads/2025/12/Sadiya-Jabeen-a-housewife-from-Hyderabad.mp4",
      poster: "https://picsum.photos/seed/sadiya/400/600"
    },
    { 
      name: "Heena Pathan", 
      location: "Single Mom - Gujrat", 
      video: "https://sabashaikh.com/wp-content/uploads/2025/12/Heena-Pathan-Single-Mom-Vyara-Gujrat.mp4",
      poster: "https://picsum.photos/seed/heena/400/600"
    },
    { 
      name: "Sadiya Riyaz", 
      location: "Student - Lucknow", 
      video: "https://sabashaikh.com/wp-content/uploads/2025/12/Sadiya-Riyaz-student-UP.mp4",
      poster: "https://picsum.photos/seed/riyaz/400/600"
    },
    { 
      name: "Sameera", 
      location: "Housewife - Hyderabad", 
      video: "https://sabashaikh.com/wp-content/uploads/2025/12/Sameera-Housewife-Mom-Hyderabad.mp4",
      poster: "https://picsum.photos/seed/sameera/400/600"
    }
  ];

  return (
    <section className="py-20 bg-indigo-950 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Real Success Stories</h2>
          <p className="text-indigo-200 max-w-xl mx-auto">Hear directly from women who transformed their lives from home.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stories.map((story, idx) => (
            <div key={idx} className="group flex flex-col bg-indigo-900/50 rounded-2xl overflow-hidden border border-indigo-800 hover:border-indigo-400 transition-all duration-300">
              <div className="relative aspect-[9/16] bg-black group-hover:scale-105 transition-transform duration-500">
                <video 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100" 
                  src={story.video}
                  preload="metadata"
                  muted
                  onMouseOver={(e) => (e.target as HTMLVideoElement).play()}
                  onMouseOut={(e) => {
                    const v = e.target as HTMLVideoElement;
                    v.pause();
                    v.currentTime = 0;
                  }}
                ></video>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity">
                  <div className="bg-white/20 backdrop-blur-md p-4 rounded-full">
                    <Play fill="white" size={32} />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-lg">{story.name}</h4>
                <p className="text-indigo-300 text-sm">{story.location}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a href="https://wa.link/z95prj" className="bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg shadow-white/10">
            Join Them Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;

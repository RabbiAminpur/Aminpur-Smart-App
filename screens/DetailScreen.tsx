
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Phone, Map, Star, Globe, Share2, Info, Navigation as NavIcon } from 'lucide-react';
import { PlaceItem } from '../types';

interface DetailScreenProps {
  item: PlaceItem;
  onBack: () => void;
}

const DetailScreen: React.FC<DetailScreenProps> = ({ item, onBack }) => {
  return (
    <div className="h-full bg-[#0A192F] overflow-y-auto no-scrollbar relative pt-16">
      {/* Header Buttons - Adjusted for fixed Header */}
      <div className="fixed top-20 left-6 right-6 z-50 flex justify-between items-center">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-12 h-12 glass-dark rounded-2xl flex items-center justify-center text-white shadow-2xl"
        >
          <ArrowLeft size={24} />
        </motion.button>

        <motion.button 
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 glass-dark rounded-2xl flex items-center justify-center text-white shadow-2xl"
        >
          <Share2 size={20} />
        </motion.button>
      </div>

      {/* Hero Section */}
      <div className="relative h-[62vh] w-full">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/40 to-transparent" />
        
        <div className="absolute bottom-12 left-8 right-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-emerald-500 text-white text-[11px] font-black px-4 py-1.5 rounded-xl uppercase tracking-[0.15em] shadow-lg shadow-emerald-500/20">
                {item.type}
              </span>
              <div className="glass-dark px-3 py-1.5 rounded-xl flex items-center gap-2 backdrop-blur-xl">
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-black">{item.rating}</span>
              </div>
            </div>
            <h1 className="text-4xl font-black text-white leading-tight drop-shadow-2xl">
              {item.name}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-8 pb-36 -mt-4 relative z-10">
        {/* Quick Actions */}
        <div className="flex justify-between items-center py-8 gap-5">
          <ActionBtn icon={<Phone size={22} />} label="কল করুন" color="emerald" />
          <ActionBtn icon={<Map size={22} />} label="ম্যাপ" color="blue" />
          <ActionBtn icon={<Globe size={22} />} label="ওয়েবসাইট" color="yellow" />
        </div>

        {/* Details Content */}
        <div className="space-y-10">
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <Info size={18} className="text-emerald-400" />
              </div>
              <h2 className="text-xl font-black">বিস্তারিত তথ্য</h2>
            </div>
            <p className="text-white/60 leading-[1.8] text-[15px] font-medium text-justify">
              {item.description}
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Map size={18} className="text-blue-400" />
              </div>
              <h2 className="text-xl font-black">অবস্থান</h2>
            </div>
            <div className="glass p-5 rounded-[2rem] mb-6 border-none">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Map size={24} className="text-white/30" />
                </div>
                <div>
                  <p className="text-[15px] font-bold leading-snug">{item.address}</p>
                  <p className="text-[11px] text-white/30 mt-1.5 font-bold uppercase tracking-wider">{item.distance} দূরে • আমিনপুর</p>
                </div>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="w-full h-52 rounded-[2.8rem] overflow-hidden glass relative border-none shadow-2xl">
              <img src="https://picsum.photos/seed/map/800/400" className="w-full h-full object-cover opacity-30 grayscale invert" alt="Map View" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
                <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/50">
                  <NavigationPin />
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                  <Star size={18} className="text-yellow-400" />
                </div>
                <h2 className="text-xl font-black">গ্যালারি</h2>
              </div>
              <button className="text-emerald-400 text-xs font-black bg-emerald-500/10 px-4 py-2 rounded-xl">সব দেখুন</button>
            </div>
            <div className="grid grid-cols-1 gap-5">
              {item.gallery.map((img, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ scale: 1.02 }}
                  className="aspect-video rounded-[2.2rem] overflow-hidden glass border-none shadow-xl"
                >
                  <img src={img} alt={`গ্যালারি ${idx}`} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-10 left-8 right-8 z-40">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full h-18 bg-emerald-500 text-white rounded-[2.2rem] font-black text-lg shadow-2xl shadow-emerald-500/40 flex items-center justify-center gap-3 py-5"
        >
          <NavIcon size={22} className="fill-white" />
          পথনির্দেশনা শুরু করুন
        </motion.button>
      </div>
    </div>
  );
};

// Helper Components
const ActionBtn = ({ icon, label, color }: { icon: any, label: string, color: string }) => {
  const colors: Record<string, string> = {
    emerald: 'text-emerald-400 bg-emerald-500/10',
    blue: 'text-blue-400 bg-blue-500/10',
    yellow: 'text-yellow-500 bg-yellow-500/10'
  };
  
  return (
    <motion.button 
      whileTap={{ scale: 0.95 }}
      className={`flex-1 h-20 rounded-[1.8rem] glass border-none flex flex-col items-center justify-center gap-2 group transition-all`}
    >
      <div className={`${colors[color]} p-2 rounded-xl group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">{label}</span>
    </motion.button>
  );
};

const NavigationPin = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="10" r="3" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default DetailScreen;

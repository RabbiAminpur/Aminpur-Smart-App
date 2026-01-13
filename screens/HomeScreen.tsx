
import React from 'react';
import { motion } from 'framer-motion';
import { Search, GraduationCap, MapPin, ChevronRight, Star, Landmark, ShieldCheck } from 'lucide-react';
import { Category, PlaceItem } from '../types';
import { PLACES_DATA } from '../constants';

interface HomeScreenProps {
  onCategorySelect: (category: Category) => void;
  onDetailSelect: (item: PlaceItem) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onCategorySelect, onDetailSelect }) => {
  const featured = PLACES_DATA.slice(0, 3);

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#0A192F] pt-16">
      {/* Hero Section */}
      <div className="relative h-[48vh] w-full">
        <div className="absolute inset-0">
          <img 
            src="https://i.ibb.co/j9960dWQ/unnamed-1.webp" 
            className="w-full h-full object-cover opacity-50"
            alt="আমিনপুর ল্যান্ডস্কেপ"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/40 to-[#0A192F]/20" />
        </div>

        <div className="relative h-full flex flex-col justify-end p-8 pb-12">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-emerald-400 font-bold tracking-[0.2em] text-[10px] uppercase mb-2"
          >
            আপনার চারপাশকে জানুন
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-extrabold leading-[1.3]"
          >
            স্বাগতম, <br />
            <span className="text-white drop-shadow-lg">আমিনপুর স্মার্ট গাইডে</span>
          </motion.h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-6 -mt-7 relative z-10">
        <div className="glass h-14 rounded-2xl flex items-center px-5 gap-4">
          <Search className="text-white/40" size={20} />
          <input 
            type="text" 
            placeholder="প্রতিষ্ঠান বা স্থান খুঁজুন..." 
            className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/30 text-sm font-medium"
          />
        </div>
      </div>

      {/* Category Cards Grid */}
      <div className="px-6 mt-12">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          বিভাগ অনুযায়ী খুঁজুন
          <div className="h-[2px] w-8 bg-emerald-500 rounded-full" />
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {/* Education */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onCategorySelect('education')}
            className="relative h-44 rounded-[2.5rem] overflow-hidden group shadow-xl shadow-emerald-950/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-900 opacity-90" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
              <div className="p-3 bg-white/20 rounded-2xl mb-3 backdrop-blur-md">
                <GraduationCap className="text-white" size={28} />
              </div>
              <span className="text-white font-bold text-base">শিক্ষা প্রতিষ্ঠান</span>
            </div>
          </motion.button>

          {/* Places */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onCategorySelect('places')}
            className="relative h-44 rounded-[2.5rem] overflow-hidden group shadow-xl shadow-indigo-950/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-blue-900 opacity-90" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
              <div className="p-3 bg-white/20 rounded-2xl mb-3 backdrop-blur-md">
                <MapPin className="text-white" size={28} />
              </div>
              <span className="text-white font-bold text-base">দর্শনীয় স্থান</span>
            </div>
          </motion.button>

          {/* Union Parishad */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onCategorySelect('union')}
            className="relative h-44 rounded-[2.5rem] overflow-hidden group shadow-xl shadow-amber-950/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-600 to-orange-900 opacity-90" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
              <div className="p-3 bg-white/20 rounded-2xl mb-3 backdrop-blur-md">
                <Landmark className="text-white" size={28} />
              </div>
              <span className="text-white font-bold text-base">ইউনিয়ন পরিষদ</span>
            </div>
          </motion.button>

          {/* Citizen Services */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onCategorySelect('services')}
            className="relative h-44 rounded-[2.5rem] overflow-hidden group shadow-xl shadow-rose-950/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-600 to-red-900 opacity-90" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
              <div className="p-3 bg-white/20 rounded-2xl mb-3 backdrop-blur-md">
                <ShieldCheck className="text-white" size={28} />
              </div>
              <span className="text-white font-bold text-base">নাগরিক সেবা</span>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Featured Section */}
      <div className="px-6 mt-14 pb-28">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold">আজকের বিশেষ</h2>
          <button className="text-emerald-400 text-xs font-bold bg-emerald-500/10 px-4 py-2 rounded-full uppercase tracking-widest">সব দেখুন</button>
        </div>

        <div className="space-y-5">
          {featured.map((item) => (
            <motion.div
              key={item.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onDetailSelect(item)}
              className="glass p-3.5 rounded-[2.2rem] flex gap-5 cursor-pointer hover:bg-white/[0.07] transition-colors"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg shadow-black/30">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center flex-1 py-1 pr-2">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] text-emerald-400 font-black uppercase tracking-[0.15em]">{item.type}</span>
                  <div className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full backdrop-blur-sm">
                    <Star size={10} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-[10px] font-black">{item.rating}</span>
                  </div>
                </div>
                <h3 className="font-bold text-lg leading-tight line-clamp-1 mb-1">{item.name}</h3>
                <p className="text-white/40 text-[11px] font-medium line-clamp-1 flex items-center gap-1.5">
                  <MapPin size={10} className="text-emerald-500/50" /> {item.address}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] text-white/50 font-medium">{item.distance} দূরে</span>
                  <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
                    <ChevronRight size={14} className="text-white/30" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;

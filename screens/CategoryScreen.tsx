
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Filter, Star, MapPin, Navigation } from 'lucide-react';
import { Category, PlaceItem } from '../types';
import { PLACES_DATA } from '../constants';

interface CategoryScreenProps {
  category: Category;
  onBack: () => void;
  onDetailSelect: (item: PlaceItem) => void;
}

const CategoryScreen: React.FC<CategoryScreenProps> = ({ category, onBack, onDetailSelect }) => {
  const [activeFilter, setActiveFilter] = useState('সবগুলো');

  const categoryTitles: Record<Category, string> = {
    education: 'শিক্ষা প্রতিষ্ঠান',
    places: 'দর্শনীয় স্থান',
    union: 'ইউনিয়ন পরিষদ',
    services: 'নাগরিক সেবা'
  };

  const filteredData = useMemo(() => {
    let data = PLACES_DATA.filter(item => item.category === category);
    if (activeFilter !== 'সবগুলো') {
      data = data.filter(item => item.type === activeFilter);
    }
    return data;
  }, [category, activeFilter]);

  const filters = useMemo(() => {
    const types = PLACES_DATA.filter(item => item.category === category).map(item => item.type);
    return ['সবগুলো', ...Array.from(new Set(types))];
  }, [category]);

  return (
    <div className="h-full bg-[#0A192F] flex flex-col pt-16">
      {/* Immersive Sub-Header */}
      <div className="pt-8 px-6 pb-6 bg-gradient-to-b from-black/20 to-transparent">
        <div className="flex items-center justify-between mb-8">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="w-12 h-12 glass-dark rounded-2xl flex items-center justify-center text-white/80"
          >
            <ArrowLeft size={24} />
          </motion.button>
          <div className="text-center">
            <h1 className="text-2xl font-black">
              {categoryTitles[category]}
            </h1>
            <p className="text-[10px] text-emerald-400 font-black tracking-[0.2em] uppercase mt-1">আমিনপুর, বাংলাদেশ</p>
          </div>
          <div className="w-12" /> 
        </div>

        {/* Filter Chips */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
          {filters.map((filter) => (
            <motion.button
              key={filter}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-2xl whitespace-nowrap text-xs font-bold transition-all duration-300 ${
                activeFilter === filter 
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' 
                : 'glass text-white/40 border-none'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Results List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-20 space-y-7 pt-4">
        {filteredData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, ease: "easeOut" }}
            onClick={() => onDetailSelect(item)}
            className="group relative overflow-hidden rounded-[2.8rem] glass border-none shadow-2xl"
          >
            <div className="aspect-video overflow-hidden relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              <div className="absolute top-5 left-5">
                <div className="glass-dark px-3 py-2 rounded-2xl flex items-center gap-2 backdrop-blur-md">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-black text-white">{item.rating}</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            </div>
            
            <div className="p-7">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                  {item.type}
                </span>
                <span className="text-white/20 text-[10px]">•</span>
                <span className="text-white/40 text-[10px] font-bold">{item.distance} দূরে</span>
              </div>
              <h3 className="text-2xl font-black mb-3 group-hover:text-emerald-400 transition-colors leading-tight">{item.name}</h3>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <MapPin size={16} className="text-emerald-500/40" />
                <span className="line-clamp-1 font-medium">{item.address}</span>
              </div>
            </div>
          </motion.div>
        ))}

        {filteredData.length === 0 && (
          <div className="flex flex-col items-center justify-center pt-24 text-white/10">
            <Filter size={80} className="mb-6 stroke-[1]" />
            <p className="text-xl font-bold">"{activeFilter}" বিভাগে কিছু পাওয়া যায়নি</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryScreen;

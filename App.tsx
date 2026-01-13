
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, Info, Phone, Settings, Share2, MapPin } from 'lucide-react';
import { AppScreen, Category, PlaceItem } from './types';
import HomeScreen from './screens/HomeScreen';
import CategoryScreen from './screens/CategoryScreen';
import DetailScreen from './screens/DetailScreen';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => (
  <header className="fixed top-0 left-0 right-0 z-[100] h-16 glass flex items-center justify-between px-6 border-b border-white/5 shadow-lg">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
        <MapPin size={18} className="text-white fill-white/20" />
      </div>
      <h1 className="text-base font-black tracking-wider text-white uppercase opacity-90">
        আমিনপুর থানা
      </h1>
    </div>
    
    <motion.button 
      whileTap={{ scale: 0.9 }}
      onClick={onMenuClick}
      className="w-10 h-10 rounded-xl glass-dark flex items-center justify-center text-white/80 border-none"
    >
      <Menu size={22} />
    </motion.button>
  </header>
);

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: AppScreen) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-[#0D1F3D] z-[120] shadow-2xl flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex flex-col">
                <span className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em]">স্মার্ট গাইড</span>
                <span className="text-xl font-black">মেনু</span>
              </div>
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/50 border-none"
              >
                <X size={20} />
              </motion.button>
            </div>

            <nav className="flex-1 space-y-4">
              <SidebarItem icon={<Home size={20} />} label="হোম" onClick={() => { onNavigate('home'); onClose(); }} active />
              <SidebarItem icon={<Info size={20} />} label="আমাদের সম্পর্কে" onClick={onClose} />
              <SidebarItem icon={<Phone size={20} />} label="জরুরি যোগাযোগ" onClick={onClose} />
              <SidebarItem icon={<Share2 size={20} />} label="শেয়ার করুন" onClick={onClose} />
              <SidebarItem icon={<Settings size={20} />} label="সেটিংস" onClick={onClose} />
            </nav>

            <div className="pt-8 border-t border-white/5">
              <div className="glass p-5 rounded-[2rem] flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-black text-emerald-400 uppercase tracking-widest">অবস্থান</p>
                  <p className="text-sm font-bold text-white/80">পাবনা, বাংলাদেশ</p>
                </div>
              </div>
              <p className="text-[10px] text-white/20 text-center mt-8 font-medium">ভার্সন ২.১.০ • মেইড উইথ লাভে</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const SidebarItem = ({ icon, label, onClick, active = false }: { icon: any, label: string, onClick: () => void, active?: boolean }) => (
  <motion.button
    whileTap={{ x: 5 }}
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${active ? 'bg-emerald-500/10 text-emerald-400' : 'text-white/60 hover:bg-white/5'}`}
  >
    <div className={`${active ? 'text-emerald-400' : 'text-white/30'}`}>{icon}</div>
    <span className="font-bold text-base">{label}</span>
  </motion.button>
);

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [activeCategory, setActiveCategory] = useState<Category>('education');
  const [selectedItem, setSelectedItem] = useState<PlaceItem | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigateToCategory = (category: Category) => {
    setActiveCategory(category);
    setScreen('category');
  };

  const navigateToDetail = (item: PlaceItem) => {
    setSelectedItem(item);
    setScreen('detail');
  };

  const goBack = () => {
    if (screen === 'detail') {
      setScreen('category');
    } else if (screen === 'category') {
      setScreen('home');
    }
  };

  const screenVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div className="relative w-full h-screen bg-[#0A192F] text-white overflow-hidden selection:bg-emerald-500/30">
      <Header onMenuClick={() => setIsSidebarOpen(true)} />
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        onNavigate={setScreen}
      />
      
      <AnimatePresence mode="wait">
        {screen === 'home' && (
          <motion.div
            key="home"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full h-full"
          >
            <HomeScreen onCategorySelect={navigateToCategory} onDetailSelect={navigateToDetail} />
          </motion.div>
        )}

        {screen === 'category' && (
          <motion.div
            key="category"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full h-full"
          >
            <CategoryScreen 
              category={activeCategory} 
              onBack={goBack} 
              onDetailSelect={navigateToDetail}
            />
          </motion.div>
        )}

        {screen === 'detail' && selectedItem && (
          <motion.div
            key="detail"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full h-full"
          >
            <DetailScreen 
              item={selectedItem} 
              onBack={goBack} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;

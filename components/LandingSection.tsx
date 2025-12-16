import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { DESTINATIONS, LANDING_PROMPT } from '../constants';
import { VideoBackground } from './VideoBackground';

interface LandingSectionProps {
  onNavigate: (id: string) => void;
}

export const LandingSection: React.FC<LandingSectionProps> = ({ onNavigate }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  return (
    <section className="relative h-screen w-full snap-start overflow-hidden flex items-center" ref={ref}>
      <VideoBackground 
        prompt={LANDING_PROMPT} 
        placeholderUrl="https://picsum.photos/id/1048/1920/1080"
        isActive={isInView}
      />

      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 h-full items-center">
        
        {/* Left: Headline */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col justify-center h-full"
        >
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tightest leading-[0.85] uppercase">
            My Top 5<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Favorite</span><br/>
            Countries
          </h1>
        </motion.div>

        {/* Right: Interactive List */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col justify-center space-y-2"
        >
          {DESTINATIONS.map((dest, i) => (
            <div 
              key={dest.id}
              className="group relative cursor-pointer border-b border-white/10 py-6"
              onClick={() => onNavigate(dest.id)}
            >
              <div className="flex items-baseline justify-between transition-all duration-500 ease-out group-hover:pl-4 group-hover:text-white text-white/60">
                <div className="flex items-baseline space-x-6">
                  <span className="text-sm font-mono opacity-50">0{i + 1}</span>
                  <span className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">{dest.name}</span>
                </div>
                
                <motion.span 
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-2xl"
                  initial={{ x: -10 }}
                  whileHover={{ x: 0 }}
                >
                  →
                </motion.span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center space-y-2 text-white/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
            <motion.div 
                className="w-full bg-white h-1/2"
                animate={{ y: ['-100%', '100%'] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
        </div>
      </motion.div>

    </section>
  );
};

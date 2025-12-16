import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Destination } from '../types';
import { VideoBackground } from './VideoBackground';

interface DestinationSectionProps {
  destination: Destination;
  index: number;
}

export const DestinationSection: React.FC<DestinationSectionProps> = ({ destination, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 }); // Trigger when 50% visible

  return (
    <section 
      id={destination.id}
      className="relative h-screen w-full snap-start overflow-hidden"
      ref={ref}
    >
      <VideoBackground 
        prompt={destination.videoPrompt} 
        placeholderUrl={destination.placeholderUrl} 
        isActive={isInView}
      />

      <div className="relative z-30 h-full flex flex-col justify-center items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="block text-white/60 text-sm md:text-base font-bold tracking-[0.3em] uppercase mb-4">
            No. 0{index + 1}
          </span>
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter mb-6 uppercase">
            {destination.name}
          </h2>
          <p className="text-lg md:text-2xl text-white/80 font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            {destination.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

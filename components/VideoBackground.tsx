import React, { useState } from 'react';
import { generateVeoVideo } from '../services/geminiService';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoBackgroundProps {
  prompt: string;
  placeholderUrl: string;
  isActive: boolean; // Only allow generation if the slide is active/viewed
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({ prompt, placeholderUrl, isActive }) => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (isGenerating || videoUrl) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const url = await generateVeoVideo(prompt);
      setVideoUrl(url);
    } catch (err) {
      setError("Failed to generate video");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
      {/* Background Layer: Placeholder Image (Always present initially) */}
      <img 
        src={placeholderUrl} 
        alt="Background" 
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        style={{ opacity: videoUrl ? 0 : 1 }}
      />
      
      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />

      {/* Video Layer (Fades in when ready) */}
      <AnimatePresence>
        {videoUrl && (
          <motion.video
            key="video"
            src={videoUrl}
            autoPlay
            loop
            muted
            playsInline
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
        )}
      </AnimatePresence>

      {/* Controls UI (Z-Index above overlay) */}
      <div className="absolute bottom-8 right-8 z-20 flex items-center space-x-4">
        {error && <span className="text-red-400 text-xs bg-black/50 px-2 py-1 rounded">{error}</span>}
        
        {!videoUrl && (
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-full backdrop-blur-md border border-white/20 text-xs font-semibold tracking-widest uppercase transition-all
              ${isGenerating ? 'bg-white/10 text-white/50 cursor-wait' : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'}
            `}
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Dreaming...</span>
              </>
            ) : (
              <>
                <span>✨ Generate Cinematic Scene</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

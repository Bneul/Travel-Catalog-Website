import React, { useEffect, useState } from 'react';

export const ApiKeyModal: React.FC<{ onReady: () => void }> = ({ onReady }) => {
  const [hasKey, setHasKey] = useState(false);

  const checkKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio) {
      const selected = await aistudio.hasSelectedApiKey();
      if (selected) {
        setHasKey(true);
        onReady();
      }
    }
  };

  useEffect(() => {
    checkKey();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio) {
      await aistudio.openSelectKey();
      // Assume success after interaction (race condition mitigation)
      setHasKey(true);
      onReady();
    }
  };

  if (hasKey) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 p-8 rounded-2xl text-center shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4 font-sans tracking-tight">Access Cinematic Experience</h2>
        <p className="text-zinc-400 mb-8 leading-relaxed">
          This demo uses the <strong>Veo 3.1</strong> model to generate high-end cinematic videos on the fly. 
          Please select a paid API key to enable video generation.
        </p>
        
        <button
          onClick={handleSelectKey}
          className="w-full py-4 bg-white text-black font-bold tracking-wide rounded-full hover:bg-zinc-200 transition-all transform hover:scale-[1.02]"
        >
          SELECT API KEY
        </button>
        
        <p className="mt-6 text-xs text-zinc-600">
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline hover:text-zinc-400">
            View Billing Documentation
          </a>
        </p>
      </div>
    </div>
  );
};
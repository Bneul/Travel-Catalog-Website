import React, { useRef, useState } from 'react';
import { DESTINATIONS } from './constants';
import { LandingSection } from './components/LandingSection';
import { DestinationSection } from './components/DestinationSection';
import { ApiKeyModal } from './components/ApiKeyModal';

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  // Smooth scroll handler
  const handleNavigate = (id: string) => {
    const element = document.getElementById(id);
    if (element && containerRef.current) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <ApiKeyModal onReady={() => setIsReady(true)} />
      
      <main 
        ref={containerRef}
        className={`h-screen w-screen overflow-y-scroll snap-y snap-mandatory bg-zinc-950 no-scrollbar ${!isReady ? 'overflow-hidden' : ''}`}
      >
        <LandingSection onNavigate={handleNavigate} />
        
        {DESTINATIONS.map((destination, index) => (
          <DestinationSection 
            key={destination.id} 
            destination={destination} 
            index={index} 
          />
        ))}
      </main>
    </>
  );
};

export default App;

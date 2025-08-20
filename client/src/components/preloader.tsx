import { useState, useEffect } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [displayText, setDisplayText] = useState('');
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const fullText = 'Eletron Lima';
  const typingSpeed = 150; // milliseconds per character
  const pauseBeforeFade = 800; // pause after typing completes
  const fadeOutDuration = 600; // fade out duration
  
  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, typingSpeed);
      
      return () => clearTimeout(timer);
    } else {
      // Typing complete, start fade out after pause
      const fadeTimer = setTimeout(() => {
        setIsVisible(false);
        
        // Call onComplete after fade completes
        const completeTimer = setTimeout(() => {
          onComplete();
        }, fadeOutDuration);
        
        return () => clearTimeout(completeTimer);
      }, pauseBeforeFade);
      
      return () => clearTimeout(fadeTimer);
    }
  }, [currentIndex, fullText, onComplete, typingSpeed, pauseBeforeFade, fadeOutDuration]);
  
  if (!isVisible) {
    return null;
  }
  
  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-600 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ 
        transition: `opacity ${fadeOutDuration}ms ease-out`,
        opacity: isVisible ? 1 : 0,
        background: 'linear-gradient(135deg, #22c55e, #16a34a)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-lime-400/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-emerald-400/10 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-lime-400/15 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="text-center relative z-10">
        {/* Main company name with enhanced styling */}
        <div className="relative mb-6">
          <div className="text-6xl md:text-7xl font-bold mb-2 tracking-wide">
            {(() => {
              const words = displayText.split(' ');
              const eletronPart = words[0] || '';
              const limaPart = words[1] || '';
              
              return (
                <>
                  <span className="drop-shadow-sm" style={{ color: '#f8fafc', textShadow: '0 0 20px rgba(248, 250, 252, 0.5)' }}>
                    {eletronPart}
                  </span>
                  {limaPart && (
                    <>
                      <span style={{ color: '#f8fafc' }}> </span>
                      <span className="drop-shadow-sm" style={{ color: '#22c55e', textShadow: '0 0 20px rgba(34, 197, 94, 0.8)' }}>
                        {limaPart}
                      </span>
                    </>
                  )}
                </>
              );
            })()}
            <span className="animate-pulse text-lima-green ml-1 text-5xl">|</span>
          </div>
          
          {/* Subtle glow effect under the text */}
          <div className="absolute inset-0 text-6xl md:text-7xl font-bold tracking-wide blur-sm opacity-20">
            <span className="text-lima-green">
              {displayText}
            </span>
          </div>
        </div>
        
        {/* Animated progress bar */}
        <div className="w-64 h-1 bg-slate-700 rounded-full mx-auto mb-6 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-lime-400 to-emerald-400 rounded-full transition-all duration-300 ease-out"
            style={{ 
              width: `${(currentIndex / fullText.length) * 100}%`,
              boxShadow: '0 0 20px rgba(34, 197, 94, 0.8)'
            }}
          ></div>
        </div>
        
        {/* Enhanced loading dots */}
        <div className="flex justify-center space-x-2 mb-8">
          <div className="w-3 h-3 bg-gradient-to-r from-lime-400 to-emerald-400 rounded-full animate-bounce shadow-lg" style={{ animationDelay: '0ms', boxShadow: '0 0 10px rgba(34, 197, 94, 0.6)' }}></div>
          <div className="w-3 h-3 bg-gradient-to-r from-lime-400 to-emerald-400 rounded-full animate-bounce shadow-lg" style={{ animationDelay: '150ms', boxShadow: '0 0 10px rgba(34, 197, 94, 0.6)' }}></div>
          <div className="w-3 h-3 bg-gradient-to-r from-lime-400 to-emerald-400 rounded-full animate-bounce shadow-lg" style={{ animationDelay: '300ms', boxShadow: '0 0 10px rgba(34, 197, 94, 0.6)' }}></div>
        </div>
        
        {/* Subtitle with better styling */}
        <div className="relative">
          <p className="text-slate-300 text-xl font-medium tracking-wide" style={{ textShadow: '0 0 10px rgba(148, 163, 184, 0.5)' }}>
            Energia Solar e Solda Especializada
          </p>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-transparent via-lime-400 to-transparent"></div>
        </div>
        

      </div>
    </div>
  );
}
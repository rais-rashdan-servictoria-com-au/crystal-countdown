import { useState } from "react";

interface BubbleButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

export const BubbleButton = ({ onClick, children }: BubbleButtonProps) => {
  const [isBursting, setIsBursting] = useState(false);

  const handleClick = () => {
    setIsBursting(true);
    // Wait for burst animation to complete before triggering action
    setTimeout(() => {
      onClick();
      // Reset after a delay
      setTimeout(() => setIsBursting(false), 1000);
    }, 400);
  };

  return (
    <div className="relative inline-block">
      {/* Burst particles */}
      {isBursting && (
        <>
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-mystical-glow animate-bubble-burst"
              style={{
                transform: `rotate(${i * 30}deg) translateX(0)`,
                animation: `bubble-burst 0.6s ease-out forwards`,
                animationDelay: `${i * 0.02}s`,
              }}
            />
          ))}
        </>
      )}
      
      {/* Bubble button */}
      <button
        onClick={handleClick}
        disabled={isBursting}
        className={`
          relative px-12 py-6 text-lg font-semibold tracking-wider
          bg-gradient-to-br from-mystical-glow/20 to-mystical-ethereal/10
          backdrop-blur-sm border-2 border-mystical-glow/50
          rounded-full shadow-lg
          transition-all duration-300
          disabled:opacity-50 disabled:cursor-not-allowed
          ${!isBursting ? "hover:scale-105 animate-bubble-float" : ""}
        `}
        style={{
          boxShadow: isBursting 
            ? "none" 
            : "0 0 40px hsl(var(--mystical-glow) / 0.5), inset 0 0 20px hsl(var(--mystical-glow) / 0.2)",
        }}
      >
        <span
          className={`relative z-10 text-mystical-ethereal ${
            isBursting ? "animate-bubble-burst" : ""
          }`}
        >
          {children}
        </span>
        
        {/* Bubble shine effect */}
        <div 
          className="absolute top-2 right-8 w-8 h-8 bg-white/30 rounded-full blur-md"
          style={{ 
            opacity: isBursting ? 0 : 1,
            transition: "opacity 0.3s"
          }}
        />
      </button>
    </div>
  );
};

export const ECGMonitor = () => {
  // SVG path for ECG heartbeat pattern
  const ecgPath = "M0,50 L20,50 L25,30 L30,70 L35,40 L40,50 L100,50";
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      <svg
        className="absolute h-24 animate-ecg-scroll"
        style={{ width: "200%", top: "50%", transform: "translateY(-50%)" }}
        viewBox="0 0 800 100"
        preserveAspectRatio="none"
      >
        {/* Repeat the pattern multiple times to create seamless loop */}
        {[...Array(8)].map((_, i) => (
          <path
            key={i}
            d={ecgPath}
            transform={`translate(${i * 100}, 0)`}
            stroke="hsl(var(--mystical-glow))"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </div>
  );
};

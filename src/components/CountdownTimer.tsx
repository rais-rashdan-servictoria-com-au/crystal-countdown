import { useCountdown } from "@/hooks/useCountdown";

interface CountdownTimerProps {
  targetDate: Date;
}

export const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  const timeUnits = [
    { value: days, label: "Days" },
    { value: hours, label: "Hours" },
    { value: minutes, label: "Minutes" },
    { value: seconds, label: "Seconds" },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-6">
      {timeUnits.map((unit, index) => (
        <div key={unit.label} className="flex flex-col items-center">
          <div
            className="relative bg-gradient-to-br from-mystical-glow/20 to-mystical-ethereal/10 backdrop-blur-sm border-2 border-mystical-glow/50 rounded-xl px-6 py-4 md:px-8 md:py-6 min-w-[100px] md:min-w-[140px]"
            style={{
              boxShadow: "0 0 30px hsl(var(--mystical-glow) / 0.3)",
            }}
          >
            <div
              className="text-5xl md:text-7xl font-bold tabular-nums bg-gradient-to-r from-mystical-glow to-mystical-ethereal bg-clip-text text-transparent"
              style={{
                textShadow: "0 0 40px hsl(var(--mystical-glow) / 0.5)",
              }}
            >
              {String(unit.value).padStart(2, "0")}
            </div>
            
            {/* Separator colon (except for last item) */}
            {index < timeUnits.length - 1 && (
              <div className="absolute -right-3 md:-right-4 top-1/2 -translate-y-1/2 text-3xl md:text-4xl text-mystical-glow/50 font-bold">
                :
              </div>
            )}
          </div>
          
          <div className="mt-2 text-xs md:text-sm uppercase tracking-widest text-muted-foreground font-semibold">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
};

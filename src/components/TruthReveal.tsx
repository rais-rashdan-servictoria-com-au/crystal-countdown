import { useEffect, useState } from "react";
import { BubbleComparison } from "@/utils/bubbleCalculator";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface TruthRevealProps {
  result: BubbleComparison;
  onClose: () => void;
  onReact: (belief: "believe" | "bullshit") => void;
}

export const TruthReveal = ({ result, onClose, onReact }: TruthRevealProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-mystical-void/95 backdrop-blur-sm transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
      >
        <X size={32} />
      </button>

      <div
        className={`max-w-3xl mx-4 text-center transform transition-all duration-1000 ${
          visible ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <div className="mb-8">
          <div className="inline-block">
            <div
              className="text-9xl font-bold mb-4 bg-gradient-to-r from-mystical-glow to-mystical-ethereal bg-clip-text text-transparent"
              style={{
                textShadow: "0 0 40px hsl(var(--mystical-glow) / 0.5)",
              }}
            >
              {result.daysUntilBurst}
            </div>
            <div className="text-2xl text-muted-foreground tracking-widest uppercase">
              Days Until Collapse
            </div>
          </div>
        </div>

        <div className="space-y-6 mb-12">
          <p className="text-xl text-foreground/90">
            The AI bubble shows{" "}
            <span className="text-mystical-ethereal font-semibold">
              {result.similarity}% similarity
            </span>{" "}
            to the {result.closestBubble}
          </p>

          {result.riskFactors.length > 0 && (
            <div className="bg-card/50 border border-border rounded-lg p-6 backdrop-blur-sm">
              <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">
                Warning Signs
              </h3>
              <ul className="space-y-2">
                {result.riskFactors.map((factor, idx) => (
                  <li key={idx} className="text-foreground/80">
                    • {factor}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex gap-4 justify-center">
          <Button
            onClick={() => onReact("believe")}
            variant="default"
            size="lg"
            className="min-w-[180px] bg-primary hover:bg-primary/90 text-primary-foreground font-semibold tracking-wide"
            style={{
              boxShadow: "0 0 30px hsl(var(--primary) / 0.3)",
            }}
          >
            I Believe
          </Button>
          <Button
            onClick={() => onReact("bullshit")}
            variant="outline"
            size="lg"
            className="min-w-[180px] border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground font-semibold tracking-wide"
          >
            This is Bullshit
          </Button>
        </div>
      </div>
    </div>
  );
};

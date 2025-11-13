import { useState } from "react";
import { Button } from "@/components/ui/button";
import { calculateBubbleBurst, BubbleComparison } from "@/utils/bubbleCalculator";
import { TruthReveal } from "@/components/TruthReveal";
import { toast } from "sonner";
import crystalBall from "@/assets/crystal-ball.jpg";

const Index = () => {
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<BubbleComparison | null>(null);

  const revealTruth = () => {
    const calculation = calculateBubbleBurst();
    setResult(calculation);
    setShowResult(true);
  };

  const handleReaction = (belief: "believe" | "bullshit") => {
    // Store reaction in localStorage
    const reactions = JSON.parse(localStorage.getItem("reactions") || "[]");
    reactions.push({
      belief,
      timestamp: new Date().toISOString(),
      result: result,
    });
    localStorage.setItem("reactions", JSON.stringify(reactions));

    // Show feedback
    toast(
      belief === "believe"
        ? "Your belief has been recorded."
        : "Your skepticism has been noted.",
      {
        description: "The truth remains unchanged.",
      }
    );

    setShowResult(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Crystal Ball Background */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          backgroundImage: `url(${crystalBall})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Mystical glow overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at center, transparent 0%, hsl(var(--background)) 85%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
        <div className="text-center space-y-12 max-w-2xl">
          <div className="space-y-6">
            <h1
              className="text-5xl md:text-7xl font-bold tracking-tight"
              style={{
                textShadow: "0 0 40px hsl(var(--mystical-glow) / 0.4)",
              }}
            >
              The AI Bubble
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground tracking-wide">
              How many days until it bursts?
            </p>
          </div>

          <Button
            onClick={revealTruth}
            size="lg"
            className="text-lg px-12 py-6 font-semibold tracking-wider bg-primary hover:bg-primary/90 text-primary-foreground"
            style={{
              boxShadow: "0 0 40px hsl(var(--primary) / 0.5)",
              transition: "all 0.3s ease",
            }}
          >
            Show Me the Truth
          </Button>

          <p className="text-sm text-muted-foreground/70 max-w-md mx-auto">
            Based on comparison with historical market bubbles
            <br />
            Using mock economic indicators
          </p>
        </div>
      </div>

      {/* Truth Reveal Overlay */}
      {showResult && result && (
        <TruthReveal
          result={result}
          onClose={() => setShowResult(false)}
          onReact={handleReaction}
        />
      )}
    </div>
  );
};

export default Index;

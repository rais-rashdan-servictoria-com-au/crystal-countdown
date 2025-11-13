import { useState } from "react";
import { calculateBubbleBurst, BubbleComparison } from "@/utils/bubbleCalculator";
import { TruthReveal } from "@/components/TruthReveal";
import { VotingResults } from "@/components/VotingResults";
import { ECGMonitor } from "@/components/ECGMonitor";
import { BubbleButton } from "@/components/BubbleButton";
import { toast } from "sonner";
import crystalBall from "@/assets/crystal-ball.jpg";

const Index = () => {
  const [showResult, setShowResult] = useState(false);
  const [showVotingResults, setShowVotingResults] = useState(false);
  const [result, setResult] = useState<BubbleComparison | null>(null);
  const [userChoice, setUserChoice] = useState<"believe" | "bullshit" | null>(null);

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

    // Show feedback toast
    toast(
      belief === "believe"
        ? "Your belief has been recorded."
        : "Your skepticism has been noted.",
      {
        description: "The truth remains unchanged.",
      }
    );

    // Set user choice and transition to voting results
    setUserChoice(belief);
    setShowResult(false);
    
    // Small delay for smooth transition
    setTimeout(() => {
      setShowVotingResults(true);
    }, 300);
  };

  const handleVotingResultsClose = () => {
    setShowVotingResults(false);
    setUserChoice(null);
    setResult(null);
  };

  // Calculate target date for voting results
  const getTargetDate = () => {
    if (!result) return new Date();
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + result.daysUntilBurst);
    return targetDate;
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
        <div className="text-center space-y-12 max-w-4xl">
          {/* Title with glass morphism */}
          <div className="space-y-6">
            <div className="inline-block backdrop-blur-md bg-background/30 border border-mystical-glow/20 rounded-2xl px-8 py-6 shadow-2xl">
              <h1
                className="text-6xl md:text-8xl font-black tracking-tight text-foreground"
                style={{
                  textShadow: "0 0 40px hsl(var(--mystical-glow) / 0.6), 0 4px 8px rgba(0,0,0,0.8)",
                }}
              >
                The End of the AI Bubble
              </h1>
            </div>
            
            <div className="inline-block backdrop-blur-md bg-background/25 border border-mystical-glow/15 rounded-xl px-6 py-4 shadow-xl">
              <p className="text-2xl md:text-3xl font-bold text-foreground tracking-wide"
                style={{
                  textShadow: "0 0 20px hsl(var(--mystical-glow) / 0.4), 0 2px 4px rgba(0,0,0,0.8)",
                }}
              >
                How many days until it bursts?
              </p>
            </div>
          </div>

          {/* ECG Monitor + Bubble Button */}
          <div className="relative py-8">
            <ECGMonitor />
            <BubbleButton onClick={revealTruth}>
              Show Me the Truth
            </BubbleButton>
          </div>

          {/* Disclaimer with glass morphism */}
          <div className="inline-block backdrop-blur-md bg-background/20 border border-mystical-glow/10 rounded-lg px-6 py-3 shadow-lg">
            <p className="text-sm font-medium text-foreground/90 max-w-md mx-auto leading-relaxed"
              style={{
                textShadow: "0 1px 3px rgba(0,0,0,0.8)",
              }}
            >
              Based on comparison with historical market bubbles
              <br />
              Using mock economic indicators
            </p>
          </div>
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

      {/* Voting Results Overlay */}
      {showVotingResults && userChoice && (
        <VotingResults
          targetDate={getTargetDate()}
          userChoice={userChoice}
          onClose={handleVotingResultsClose}
        />
      )}
    </div>
  );
};

export default Index;

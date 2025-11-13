import { useEffect, useState } from "react";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Button } from "@/components/ui/button";
import { X, Users, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface VotingResultsProps {
  targetDate: Date;
  userChoice: "believe" | "bullshit";
  onClose: () => void;
}

export const VotingResults = ({ targetDate, userChoice, onClose }: VotingResultsProps) => {
  const [visible, setVisible] = useState(false);
  const [animateProgress, setAnimateProgress] = useState(false);
  
  // Mock data based on user choice
  const mockData = {
    believe: {
      percentage: 78,
      message: "share your belief",
      trend: "Growing confidence in AI longevity",
      totalVotes: 12847,
      recentTrend: "+12% this week"
    },
    bullshit: {
      percentage: 78,
      message: "share your skepticism", 
      trend: "Rising doubt about AI sustainability",
      totalVotes: 12847,
      recentTrend: "+15% this week"
    }
  };

  const data = mockData[userChoice];

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    setTimeout(() => setAnimateProgress(true), 800);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-mystical-void/95 backdrop-blur-sm transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors z-60"
      >
        <X size={32} />
      </button>

      <div
        className={`max-w-4xl mx-4 text-center transform transition-all duration-1000 ${
          visible ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        {/* Countdown Timer */}
        <div className="mb-12">
          <div className="mb-6">
            <CountdownTimer targetDate={targetDate} />
          </div>
          <div className="text-2xl md:text-3xl text-muted-foreground tracking-widest uppercase font-bold">
            Until Collapse
          </div>
        </div>

        {/* Voting Results */}
        <div className="space-y-8">
          {/* Main Result */}
          <div className="bg-card/30 border border-mystical-glow/20 rounded-2xl p-8 backdrop-blur-md">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Users className="text-mystical-ethereal" size={28} />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                You're Not Alone
              </h2>
            </div>
            
            <div className="space-y-6">
              <div className="text-4xl md:text-5xl font-black text-mystical-ethereal">
                {data.percentage}%
              </div>
              
              <p className="text-xl md:text-2xl text-foreground/90">
                of people <span className="text-mystical-ethereal font-semibold">{data.message}</span>
              </p>

              {/* Progress Bar */}
              <div className="max-w-md mx-auto space-y-3">
                <Progress 
                  value={animateProgress ? data.percentage : 0} 
                  className="h-3 bg-background/50"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{userChoice === "believe" ? "Skeptics" : "Believers"}</span>
                  <span>{userChoice === "believe" ? "Believers" : "Skeptics"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card/20 border border-border/30 rounded-lg p-6 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="text-mystical-ethereal" size={20} />
                <h3 className="text-sm uppercase tracking-wider text-muted-foreground">
                  Current Trend
                </h3>
              </div>
              <p className="text-foreground/90 font-medium">{data.trend}</p>
              <p className="text-mystical-ethereal font-semibold mt-1">{data.recentTrend}</p>
            </div>

            <div className="bg-card/20 border border-border/30 rounded-lg p-6 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-3">
                <Users className="text-mystical-ethereal" size={20} />
                <h3 className="text-sm uppercase tracking-wider text-muted-foreground">
                  Total Votes
                </h3>
              </div>
              <p className="text-2xl font-bold text-foreground">{data.totalVotes.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground mt-1">and counting...</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="pt-6">
            <Button
              onClick={onClose}
              variant="outline"
              size="lg"
              className="min-w-[200px] border-mystical-glow/50 text-mystical-ethereal hover:bg-mystical-glow/10 font-semibold tracking-wide"
            >
              View Another Prediction
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

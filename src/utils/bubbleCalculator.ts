import { currentAIIndicators } from "@/data/aiIndicators";
import { dotcomBubble, cryptoBubble } from "@/data/historicalBubbles";

export interface BubbleComparison {
  similarity: number; // 0-100 percentage
  daysUntilBurst: number;
  closestBubble: string;
  riskFactors: string[];
}

// Calculate similarity between two indicator sets
function calculateSimilarity(
  current: any,
  historical: any
): { score: number; factors: string[] } {
  const factors: string[] = [];
  let totalScore = 0;
  let metrics = 0;

  // Market cap comparison (weight: 1.5x)
  const marketCapRatio = current.marketCap / historical.marketCap;
  if (marketCapRatio > 0.4) {
    totalScore += Math.min(marketCapRatio * 100, 100) * 1.5;
    if (marketCapRatio > 0.8) {
      factors.push(
        "Companies are worth trillions of dollars, but many haven't proven they can actually make money yet. It's like paying $100 for a lemonade stand that only made $5 last year."
      );
    }
  }
  metrics += 1.5;

  // Valuation multiple comparison (weight: 2x - critical)
  const valuationRatio = current.valuationMultiple / historical.valuationMultiple;
  if (valuationRatio > 0.2) {
    totalScore += Math.min(valuationRatio * 100, 100) * 2;
    if (valuationRatio > 0.5) {
      factors.push(
        "Stock prices are way too high compared to actual profits. Investors are paying 40x more than what companies earn each year. That's like buying a $40 burger when it only costs $1 to make."
      );
    }
  }
  metrics += 2;

  // Hype index (weight: 1.5x)
  const hypeRatio = current.hypeIndex / historical.hypeIndex;
  totalScore += hypeRatio * 100 * 1.5;
  if (hypeRatio > 0.85) {
    factors.push(
      "Everyone is talking about AI non-stop. News articles, social media, your parents - they all think it's the next big thing. When everyone believes something can only go up, that's usually when it crashes."
    );
  }
  metrics += 1.5;

  // Infrastructure overcapacity (weight: 1.2x)
  const infraRatio = current.infrastructureCosts / historical.infrastructureCosts;
  if (infraRatio > 1) {
    totalScore += Math.min(infraRatio * 100, 100) * 1.2;
    if (infraRatio > 1.5) {
      factors.push(
        "Companies spent $450+ billion building AI data centers and buying powerful computer chips. That's more than it cost to build past tech bubbles. It's like building 100 factories before you know if anyone will buy your product."
      );
    }
  }
  metrics += 1.2;

  // Revenue vs spending gap (weight: 1.8x)
  const currentGap = (current.infrastructureCosts + current.marketCap) / current.realRevenue;
  const historicalGap = (historical.infrastructureCosts + historical.marketCap) / historical.realRevenue;
  const gapRatio = currentGap / historicalGap;
  if (gapRatio > 0.5) {
    totalScore += Math.min(gapRatio * 100, 100) * 1.8;
    if (gapRatio > 0.9) {
      factors.push(
        "The money being spent on AI is way bigger than the money AI products are actually making. Companies are burning cash hoping it pays off later. That's like spending $10,000 on gaming equipment but only making $100 from streaming."
      );
    }
  }
  metrics += 1.8;

  // Employment bubble (weight: 1x)
  const employmentRatio = current.employmentGrowth / historical.employmentGrowth;
  if (employmentRatio > 0.6) {
    totalScore += Math.min(employmentRatio * 100, 100);
    if (employmentRatio > 0.8) {
      factors.push(
        "AI job postings grew by 340% in one year. Everyone wants to hire AI engineers. But when the bubble pops, most of these jobs will disappear overnight. It happened with crypto jobs, and it happened with dot-com jobs."
      );
    }
  }
  metrics += 1;

  // Low adoption vs high investment (weight: 1.3x)
  const adoptionGap = historical.adoptionRate / Math.max(current.adoptionRate, 1);
  if (current.adoptionRate < historical.adoptionRate * 0.5) {
    totalScore += adoptionGap * 50 * 1.3;
    factors.push(
      "Only 23% of businesses are actually using AI in their daily work, yet billions are being invested. It's like everyone betting on electric scooters becoming the future of transportation, but only a few people actually ride them."
    );
  }
  metrics += 1.3;

  return {
    score: Math.min(totalScore / metrics, 100),
    factors,
  };
}

export function calculateBubbleBurst(): BubbleComparison {
  // Compare against both historical bubbles
  const dotcomComparison = calculateSimilarity(
    currentAIIndicators,
    dotcomBubble.indicators
  );
  const cryptoComparison = calculateSimilarity(
    currentAIIndicators,
    cryptoBubble.indicators
  );

  // Use the bubble with higher similarity
  const useDotcom = dotcomComparison.score > cryptoComparison.score;
  const closestBubble = useDotcom ? dotcomBubble : cryptoBubble;
  const comparison = useDotcom ? dotcomComparison : cryptoComparison;

  // Calculate days until burst based on similarity
  // Higher similarity = sooner burst
  // Base timeline: 180-720 days, scaled by similarity
  const maxDays = 720;
  const minDays = 45;
  const similarityFactor = comparison.score / 100;
  
  // Non-linear scaling: as similarity approaches 100%, days drop rapidly
  const daysUntilBurst = Math.round(
    maxDays - (maxDays - minDays) * Math.pow(similarityFactor, 1.5)
  );

  return {
    similarity: Math.round(comparison.score),
    daysUntilBurst,
    closestBubble: closestBubble.name,
    riskFactors: comparison.factors,
  };
}

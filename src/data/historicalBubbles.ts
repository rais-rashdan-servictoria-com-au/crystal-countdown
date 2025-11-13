// Historical bubble data for comparison

export const dotcomBubble = {
  name: "Dot-com Bubble",
  peakDate: "2000-03-10",
  burstDate: "2000-03-11",
  daysToCollapse: 1, // immediate collapse after peak
  indicators: {
    marketCap: 6700, // billions USD (NASDAQ peak)
    ventureCapital: 119, // billions USD (2000)
    valuationMultiple: 200, // average P/E for tech companies
    hypeIndex: 9.8,
    adoptionRate: 12, // percentage of businesses with websites
    infrastructureCosts: 280, // billions in telecom/fiber infrastructure
    realRevenue: 180, // billions actual e-commerce revenue
    employmentGrowth: 450, // percentage growth in tech jobs
    regulatoryScrutiny: 2.1,
  },
};

export const cryptoBubble = {
  name: "Crypto Winter",
  peakDate: "2021-11-10",
  burstDate: "2022-01-15",
  daysToCollapse: 66, // gradual collapse
  indicators: {
    marketCap: 2900, // billions USD (total crypto market)
    ventureCapital: 32, // billions USD in crypto/blockchain startups
    valuationMultiple: 180, // price-to-realized-value ratio
    hypeIndex: 9.5,
    adoptionRate: 8, // percentage of population owning crypto
    infrastructureCosts: 85, // billions in mining equipment
    realRevenue: 45, // billions in actual utility/usage
    employmentGrowth: 420, // percentage growth in crypto jobs
    regulatoryScrutiny: 7.2,
  },
};

export const allBubbles = [dotcomBubble, cryptoBubble];

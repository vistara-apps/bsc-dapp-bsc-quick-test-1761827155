export interface TradingSignal {
  id: string;
  pair: string;
  type: 'LONG' | 'SHORT';
  entry: string;
  target: string;
  stopLoss: string;
  confidence: number;
  timeframe: string;
  analysis: string;
  timestamp: string;
  author: string;
  authorAddress: string;
  tips: number;
  isPremium: boolean;
}

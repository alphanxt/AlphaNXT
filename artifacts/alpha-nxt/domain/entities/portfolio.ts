/**
 * Portfolio Entity — Domain Layer
 *
 * Aggregated view of a user's virtual trading account.
 * Positions represent currently held assets.
 *
 * Risk Score (0–100):
 *  0–30  = Conservative
 * 31–60  = Moderate
 * 61–80  = Aggressive
 * 81–100 = Very High Risk
 */

export type RiskLevel = 'conservative' | 'moderate' | 'aggressive' | 'very_high';

export interface Position {
  symbol: string;
  assetName: string;
  /** Units currently held */
  quantity: number;
  /** Volume-weighted average buy price (INR) */
  avgBuyPrice: number;
  /** Current market price (INR) */
  currentPrice: number;
  /** Total market value of this position (INR) */
  marketValue: number;
  /** Unrealised Profit & Loss (INR) */
  pnl: number;
  /** PnL as percentage of cost basis */
  pnlPercent: number;
}

export interface Portfolio {
  userId: string;
  /** Cash available for new trades (INR) */
  virtualBalance: number;
  /** Total amount invested in open positions (INR) */
  totalInvested: number;
  /** Total current market value of positions (INR) */
  totalMarketValue: number;
  /** Net Profit & Loss across all trades, open + closed (INR) */
  totalPnl: number;
  /** PnL as percentage */
  totalPnlPercent: number;
  /** Percentage of closed trades that were profitable */
  winRate: number;
  /** Total number of trades placed */
  totalTrades: number;
  /** Total number of closed trades */
  closedTrades: number;
  /** Currently open positions */
  positions: Position[];
  /** Risk score 0–100 based on portfolio composition */
  riskScore: number;
  updatedAt: Date;
}

export function getRiskLevel(score: number): RiskLevel {
  if (score <= 30) return 'conservative';
  if (score <= 60) return 'moderate';
  if (score <= 80) return 'aggressive';
  return 'very_high';
}

export function getTotalPortfolioValue(portfolio: Portfolio): number {
  return portfolio.virtualBalance + portfolio.totalMarketValue;
}

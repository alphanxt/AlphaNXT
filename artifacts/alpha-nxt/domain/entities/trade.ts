/**
 * Trade Entity — Domain Layer
 *
 * Represents a paper trade order. Supports Market, Limit,
 * Stop Loss, and Take Profit order types.
 *
 * All monetary values are in INR.
 */

export type OrderType = 'market' | 'limit' | 'stop_loss' | 'take_profit';
export type OrderSide = 'buy' | 'sell';
export type TradeStatus = 'open' | 'closed' | 'cancelled';

export interface Trade {
  id: string;
  userId: string;
  /** Ticker symbol */
  symbol: string;
  /** Full asset name */
  assetName: string;
  side: OrderSide;
  type: OrderType;
  /** Number of units / shares */
  quantity: number;
  /** Execution price at time of placing order (INR) */
  price: number;
  /** Target price for limit orders (INR) */
  limitPrice?: number;
  /** Trigger price for stop-loss / take-profit (INR) */
  stopPrice?: number;
  /** Live market price (refreshed periodically) */
  currentPrice?: number;
  /** Realised or unrealised Profit & Loss (INR) */
  pnl?: number;
  /** PnL as percentage */
  pnlPercent?: number;
  status: TradeStatus;
  createdAt: Date;
  closedAt?: Date;
}

export function calculatePnL(
  side: OrderSide,
  entryPrice: number,
  currentPrice: number,
  quantity: number,
): { pnl: number; pnlPercent: number } {
  const direction = side === 'buy' ? 1 : -1;
  const pnl = direction * (currentPrice - entryPrice) * quantity;
  const pnlPercent = direction * ((currentPrice - entryPrice) / entryPrice) * 100;
  return { pnl, pnlPercent };
}

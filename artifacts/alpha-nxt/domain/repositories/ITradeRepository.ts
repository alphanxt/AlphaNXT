/**
 * ITradeRepository — Domain Layer
 *
 * Repository interface for paper trading operations.
 * Concrete implementations live in data/repositories/.
 */

import type { Trade, OrderSide, OrderType } from '@/domain/entities/trade';

export interface PlaceOrderParams {
  symbol: string;
  assetName: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  /** Current market price used for market orders */
  price: number;
  limitPrice?: number;
  stopPrice?: number;
}

export interface ITradeRepository {
  /** Place a new paper trade order */
  placeTrade(userId: string, params: PlaceOrderParams): Promise<Trade>;

  /** Get all currently open positions for a user */
  getOpenPositions(userId: string): Promise<Trade[]>;

  /** Get the full trade history (open + closed) for a user */
  getTradeHistory(userId: string): Promise<Trade[]>;

  /** Close an open position at the given current price */
  closeTrade(tradeId: string, currentPrice: number): Promise<Trade>;

  /** Cancel a pending limit / stop order */
  cancelTrade(tradeId: string): Promise<Trade>;
}

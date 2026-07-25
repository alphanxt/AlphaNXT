/**
 * TradeModel — Data Layer
 *
 * Handles serialisation/deserialisation between the Trade domain entity
 * and the Firestore / AsyncStorage document format.
 */

import type { Trade, OrderType, OrderSide, TradeStatus } from '@/domain/entities/trade';

/** Shape of the Firestore `transactions/{tradeId}` document */
export interface TradeDocument {
  id: string;
  userId: string;
  symbol: string;
  assetName: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  price: number;
  limitPrice?: number;
  stopPrice?: number;
  currentPrice?: number;
  pnl?: number;
  pnlPercent?: number;
  status: TradeStatus;
  /** Unix timestamp (ms) */
  createdAt: number;
  closedAt?: number;
}

export class TradeModel {
  /** Convert a Firestore document to a Trade domain entity */
  static fromFirestore(doc: TradeDocument): Trade {
    return {
      ...doc,
      createdAt: new Date(doc.createdAt),
      closedAt: doc.closedAt ? new Date(doc.closedAt) : undefined,
    };
  }

  /** Convert a Trade domain entity to a Firestore document */
  static toFirestore(trade: Trade): TradeDocument {
    return {
      id: trade.id,
      userId: trade.userId,
      symbol: trade.symbol,
      assetName: trade.assetName,
      side: trade.side,
      type: trade.type,
      quantity: trade.quantity,
      price: trade.price,
      limitPrice: trade.limitPrice,
      stopPrice: trade.stopPrice,
      currentPrice: trade.currentPrice,
      pnl: trade.pnl,
      pnlPercent: trade.pnlPercent,
      status: trade.status,
      createdAt: trade.createdAt.getTime(),
      closedAt: trade.closedAt?.getTime(),
    };
  }
}

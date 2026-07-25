/**
 * TradeRepository — Data Layer
 *
 * AsyncStorage-backed implementation of ITradeRepository.
 * Phase 2 will migrate this to Firestore (transactions collection).
 */

import type { Trade } from '@/domain/entities/trade';
import type { ITradeRepository, PlaceOrderParams } from '@/domain/repositories/ITradeRepository';
import { AsyncStorageSource, STORAGE_KEYS } from '@/data/sources/local/asyncStorageSource';
import { TradeModel } from '@/data/models/TradeModel';

function generateId(): string {
  return `trade_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export class TradeRepository implements ITradeRepository {
  async placeTrade(userId: string, params: PlaceOrderParams): Promise<Trade> {
    const trade: Trade = {
      id: generateId(),
      userId,
      symbol: params.symbol,
      assetName: params.assetName,
      side: params.side,
      type: params.type,
      quantity: params.quantity,
      price: params.price,
      limitPrice: params.limitPrice,
      stopPrice: params.stopPrice,
      currentPrice: params.price,
      status: params.type === 'market' ? 'open' : 'open',
      pnl: 0,
      pnlPercent: 0,
      createdAt: new Date(),
    };

    const existing = await this.getAllTrades(userId);
    await AsyncStorageSource.set(STORAGE_KEYS.TRADE_HISTORY, [
      TradeModel.toFirestore(trade),
      ...existing.map((t) => TradeModel.toFirestore(t)),
    ]);

    return trade;
  }

  async getOpenPositions(userId: string): Promise<Trade[]> {
    const trades = await this.getAllTrades(userId);
    return trades.filter((t) => t.userId === userId && t.status === 'open');
  }

  async getTradeHistory(userId: string): Promise<Trade[]> {
    const trades = await this.getAllTrades(userId);
    return trades.filter((t) => t.userId === userId);
  }

  async closeTrade(tradeId: string, currentPrice: number): Promise<Trade> {
    const trades = await this.getAllRawTrades();
    const idx = trades.findIndex((t) => t.id === tradeId);
    if (idx === -1) throw new Error(`Trade ${tradeId} not found.`);

    const raw = trades[idx]!;
    const direction = raw.side === 'buy' ? 1 : -1;
    const pnl = direction * (currentPrice - raw.price) * raw.quantity;
    const pnlPercent = direction * ((currentPrice - raw.price) / raw.price) * 100;

    const updated = {
      ...raw,
      currentPrice,
      pnl,
      pnlPercent,
      status: 'closed' as const,
      closedAt: Date.now(),
    };
    trades[idx] = updated;
    await AsyncStorageSource.set(STORAGE_KEYS.TRADE_HISTORY, trades);
    return TradeModel.fromFirestore(updated);
  }

  async cancelTrade(tradeId: string): Promise<Trade> {
    const trades = await this.getAllRawTrades();
    const idx = trades.findIndex((t) => t.id === tradeId);
    if (idx === -1) throw new Error(`Trade ${tradeId} not found.`);
    const updated = { ...trades[idx]!, status: 'cancelled' as const };
    trades[idx] = updated;
    await AsyncStorageSource.set(STORAGE_KEYS.TRADE_HISTORY, trades);
    return TradeModel.fromFirestore(updated);
  }

  private async getAllRawTrades(): Promise<ReturnType<typeof TradeModel.toFirestore>[]> {
    return (await AsyncStorageSource.get(STORAGE_KEYS.TRADE_HISTORY)) ?? [];
  }

  private async getAllTrades(userId: string): Promise<Trade[]> {
    const docs = await this.getAllRawTrades();
    return docs
      .filter((d) => d.userId === userId)
      .map((d) => TradeModel.fromFirestore(d));
  }
}

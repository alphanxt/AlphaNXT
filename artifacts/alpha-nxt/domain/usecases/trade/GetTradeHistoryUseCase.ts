/**
 * GetTradeHistoryUseCase — Domain Layer
 *
 * Fetches and optionally filters the user's full trade history.
 */

import type { ITradeRepository } from '@/domain/repositories/ITradeRepository';
import type { Trade, TradeStatus } from '@/domain/entities/trade';

export interface TradeHistoryFilters {
  status?: TradeStatus;
  symbol?: string;
  limit?: number;
}

export class GetTradeHistoryUseCase {
  constructor(private readonly tradeRepository: ITradeRepository) {}

  async execute(userId: string, filters?: TradeHistoryFilters): Promise<Trade[]> {
    const trades = await this.tradeRepository.getTradeHistory(userId);

    let result = trades;

    if (filters?.status) {
      result = result.filter((t) => t.status === filters.status);
    }
    if (filters?.symbol) {
      result = result.filter(
        (t) => t.symbol.toUpperCase() === filters.symbol!.toUpperCase(),
      );
    }
    if (filters?.limit) {
      result = result.slice(0, filters.limit);
    }

    // Sort newest first
    return result.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }
}

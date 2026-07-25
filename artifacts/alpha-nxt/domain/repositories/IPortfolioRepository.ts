/**
 * IPortfolioRepository — Domain Layer
 *
 * Repository interface for portfolio aggregation and analytics.
 * Concrete implementations live in data/repositories/.
 */

import type { Portfolio } from '@/domain/entities/portfolio';

export interface IPortfolioRepository {
  /** Fetch the full portfolio snapshot for a user */
  getPortfolio(userId: string): Promise<Portfolio>;

  /** Apply a partial update to the user's portfolio document */
  updatePortfolio(userId: string, patch: Partial<Portfolio>): Promise<void>;

  /**
   * Deduct an amount from the user's virtual balance (buy order).
   * Throws if balance would go negative.
   */
  deductBalance(userId: string, amount: number): Promise<number>;

  /**
   * Credit an amount to the user's virtual balance (sell order / close position).
   */
  creditBalance(userId: string, amount: number): Promise<number>;

  /** Subscribe to live portfolio updates — returns an unsubscribe function */
  onPortfolioChanged(
    userId: string,
    callback: (portfolio: Portfolio) => void,
  ): () => void;
}

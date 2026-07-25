/**
 * PortfolioRepository — Data Layer
 *
 * AsyncStorage-backed implementation of IPortfolioRepository.
 * Phase 2 will migrate this to Firestore (portfolio collection).
 */

import type { Portfolio, Position } from '@/domain/entities/portfolio';
import type { IPortfolioRepository } from '@/domain/repositories/IPortfolioRepository';
import {
  AsyncStorageSource,
  STORAGE_KEYS,
} from '@/data/sources/local/asyncStorageSource';
import { INITIAL_VIRTUAL_BALANCE } from '@/domain/entities/user';

const portfolioListeners: Map<
  string,
  Array<(portfolio: Portfolio) => void>
> = new Map();

function notifyListeners(userId: string, portfolio: Portfolio): void {
  const listeners = portfolioListeners.get(userId) ?? [];
  listeners.forEach((l) => l(portfolio));
}

export class PortfolioRepository implements IPortfolioRepository {
  async getPortfolio(userId: string): Promise<Portfolio> {
    const cached = await AsyncStorageSource.get<Portfolio>(
      STORAGE_KEYS.PORTFOLIO_CACHE,
    );
    if (cached && cached.userId === userId) {
      return {
        ...cached,
        updatedAt: new Date(cached.updatedAt),
      };
    }

    // Return a fresh default portfolio
    return this.defaultPortfolio(userId);
  }

  async updatePortfolio(
    userId: string,
    patch: Partial<Portfolio>,
  ): Promise<void> {
    const current = await this.getPortfolio(userId);
    const updated: Portfolio = {
      ...current,
      ...patch,
      userId,
      updatedAt: new Date(),
    };
    await AsyncStorageSource.set(STORAGE_KEYS.PORTFOLIO_CACHE, updated);
    notifyListeners(userId, updated);
  }

  async deductBalance(userId: string, amount: number): Promise<number> {
    const portfolio = await this.getPortfolio(userId);
    if (portfolio.virtualBalance < amount) {
      throw new Error('Insufficient virtual balance.');
    }
    const newBalance = portfolio.virtualBalance - amount;
    await this.updatePortfolio(userId, {
      virtualBalance: newBalance,
      totalInvested: portfolio.totalInvested + amount,
    });
    return newBalance;
  }

  async creditBalance(userId: string, amount: number): Promise<number> {
    const portfolio = await this.getPortfolio(userId);
    const newBalance = portfolio.virtualBalance + amount;
    await this.updatePortfolio(userId, { virtualBalance: newBalance });
    return newBalance;
  }

  onPortfolioChanged(
    userId: string,
    callback: (portfolio: Portfolio) => void,
  ): () => void {
    const existing = portfolioListeners.get(userId) ?? [];
    portfolioListeners.set(userId, [...existing, callback]);
    return () => {
      const listeners = portfolioListeners.get(userId) ?? [];
      portfolioListeners.set(
        userId,
        listeners.filter((l) => l !== callback),
      );
    };
  }

  private defaultPortfolio(userId: string): Portfolio {
    return {
      userId,
      virtualBalance: INITIAL_VIRTUAL_BALANCE,
      totalInvested: 0,
      totalMarketValue: 0,
      totalPnl: 0,
      totalPnlPercent: 0,
      winRate: 0,
      totalTrades: 0,
      closedTrades: 0,
      positions: [] as Position[],
      riskScore: 0,
      updatedAt: new Date(),
    };
  }
}

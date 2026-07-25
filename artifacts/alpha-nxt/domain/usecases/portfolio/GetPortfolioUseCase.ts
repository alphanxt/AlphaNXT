/**
 * GetPortfolioUseCase — Domain Layer
 *
 * Fetches the user's portfolio and enriches positions with live prices.
 */

import type { IPortfolioRepository } from '@/domain/repositories/IPortfolioRepository';
import type { IMarketRepository } from '@/domain/repositories/IMarketRepository';
import type { Portfolio } from '@/domain/entities/portfolio';
import { calculatePnL } from '@/domain/entities/trade';

export class GetPortfolioUseCase {
  constructor(
    private readonly portfolioRepository: IPortfolioRepository,
    private readonly marketRepository: IMarketRepository,
  ) {}

  async execute(userId: string): Promise<Portfolio> {
    const portfolio = await this.portfolioRepository.getPortfolio(userId);

    // Enrich each position with live price data
    const enrichedPositions = await Promise.all(
      portfolio.positions.map(async (position) => {
        try {
          const asset = await this.marketRepository.getAssetBySymbol(
            position.symbol,
          );
          const { pnl, pnlPercent } = calculatePnL(
            'buy',
            position.avgBuyPrice,
            asset.currentPrice,
            position.quantity,
          );
          return {
            ...position,
            currentPrice: asset.currentPrice,
            marketValue: asset.currentPrice * position.quantity,
            pnl,
            pnlPercent,
          };
        } catch {
          // Return position with cached price if market data fetch fails
          return position;
        }
      }),
    );

    return { ...portfolio, positions: enrichedPositions };
  }
}

/**
 * PlaceTradeUseCase — Domain Layer
 *
 * Business logic for placing a paper trade:
 *  1. Validate order parameters
 *  2. Verify the user has sufficient virtual balance (for buy orders)
 *  3. Delegate to trade and portfolio repositories
 *
 * This is the core trading engine — all trades pass through here.
 */

import type { ITradeRepository, PlaceOrderParams } from '@/domain/repositories/ITradeRepository';
import type { IPortfolioRepository } from '@/domain/repositories/IPortfolioRepository';
import type { Trade } from '@/domain/entities/trade';

export class PlaceTradeUseCase {
  constructor(
    private readonly tradeRepository: ITradeRepository,
    private readonly portfolioRepository: IPortfolioRepository,
  ) {}

  async execute(userId: string, params: PlaceOrderParams): Promise<Trade> {
    // Validate basic order params
    if (params.quantity <= 0) {
      throw new Error('Quantity must be greater than 0.');
    }
    if (params.price <= 0) {
      throw new Error('Price must be greater than 0.');
    }
    if (params.type === 'limit' && !params.limitPrice) {
      throw new Error('A limit price is required for limit orders.');
    }
    if (
      (params.type === 'stop_loss' || params.type === 'take_profit') &&
      !params.stopPrice
    ) {
      throw new Error('A stop price is required for stop-loss / take-profit orders.');
    }

    // For BUY orders: verify sufficient virtual balance
    if (params.side === 'buy') {
      const portfolio = await this.portfolioRepository.getPortfolio(userId);
      const orderCost = params.quantity * params.price;
      if (portfolio.virtualBalance < orderCost) {
        const shortfall = orderCost - portfolio.virtualBalance;
        throw new Error(
          `Insufficient virtual balance. ` +
            `Required: ₹${orderCost.toFixed(2)}, ` +
            `Available: ₹${portfolio.virtualBalance.toFixed(2)}, ` +
            `Shortfall: ₹${shortfall.toFixed(2)}.`,
        );
      }
    }

    // Place the trade
    const trade = await this.tradeRepository.placeTrade(userId, params);

    // Deduct cost from virtual balance for market/filled buy orders
    if (params.side === 'buy' && params.type === 'market') {
      const cost = params.quantity * params.price;
      await this.portfolioRepository.deductBalance(userId, cost);
    }

    return trade;
  }
}

/**
 * IMarketRepository — Domain Layer
 *
 * Repository interface for market data and watchlist operations.
 * Concrete implementations live in data/repositories/.
 */

import type { Asset } from '@/domain/entities/asset';

export interface IMarketRepository {
  /** Get a paginated list of all available assets */
  getAssets(limit?: number, offset?: number): Promise<Asset[]>;

  /** Get a single asset by its ticker symbol */
  getAssetBySymbol(symbol: string): Promise<Asset>;

  /** Search assets by name or symbol */
  searchAssets(query: string): Promise<Asset[]>;

  /** Get the top trending / most-active assets */
  getTrendingAssets(limit?: number): Promise<Asset[]>;

  /** Get the user's watchlist as an array of symbols */
  getWatchlist(userId: string): Promise<string[]>;

  /** Add an asset symbol to the user's watchlist */
  addToWatchlist(userId: string, symbol: string): Promise<void>;

  /** Remove an asset symbol from the user's watchlist */
  removeFromWatchlist(userId: string, symbol: string): Promise<void>;

  /** Get full Asset objects for the user's watchlist symbols */
  getWatchlistAssets(userId: string): Promise<Asset[]>;
}

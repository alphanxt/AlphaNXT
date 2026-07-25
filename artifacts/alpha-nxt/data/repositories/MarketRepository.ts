/**
 * MarketRepository — Data Layer
 *
 * Mock implementation of IMarketRepository using static asset data.
 * Phase 3 will replace this with a live market data API integration.
 *
 * Prices are simulated with a small random jitter on each fetch
 * to mimic live market movement during development.
 */

import type { Asset } from '@/domain/entities/asset';
import type { IMarketRepository } from '@/domain/repositories/IMarketRepository';
import { AsyncStorageSource, STORAGE_KEYS } from '@/data/sources/local/asyncStorageSource';
import { MOCK_ASSETS, AssetModel } from '@/data/models/AssetModel';

/** Apply a small ±0.5% random jitter to simulate live prices */
function jitter(price: number): number {
  const factor = 1 + (Math.random() - 0.5) * 0.01;
  return parseFloat((price * factor).toFixed(2));
}

function buildAssets(): Asset[] {
  return MOCK_ASSETS.map((doc) =>
    AssetModel.fromDocument({
      ...doc,
      currentPrice: jitter(doc.currentPrice),
    }),
  );
}

export class MarketRepository implements IMarketRepository {
  async getAssets(limit = 20, offset = 0): Promise<Asset[]> {
    return buildAssets().slice(offset, offset + limit);
  }

  async getAssetBySymbol(symbol: string): Promise<Asset> {
    const asset = buildAssets().find(
      (a) => a.symbol.toUpperCase() === symbol.toUpperCase(),
    );
    if (!asset) throw new Error(`Asset not found: ${symbol}`);
    return asset;
  }

  async searchAssets(query: string): Promise<Asset[]> {
    const q = query.toLowerCase().trim();
    return buildAssets().filter(
      (a) =>
        a.symbol.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q),
    );
  }

  async getTrendingAssets(limit = 5): Promise<Asset[]> {
    return buildAssets()
      .sort((a, b) => Math.abs(b.changePercent24h) - Math.abs(a.changePercent24h))
      .slice(0, limit);
  }

  async getWatchlist(userId: string): Promise<string[]> {
    const key = `${STORAGE_KEYS.WATCHLIST}_${userId}`;
    return (await AsyncStorageSource.get<string[]>(key)) ?? [];
  }

  async addToWatchlist(userId: string, symbol: string): Promise<void> {
    const key = `${STORAGE_KEYS.WATCHLIST}_${userId}`;
    const list = await this.getWatchlist(userId);
    if (!list.includes(symbol)) {
      await AsyncStorageSource.set(key, [...list, symbol]);
    }
  }

  async removeFromWatchlist(userId: string, symbol: string): Promise<void> {
    const key = `${STORAGE_KEYS.WATCHLIST}_${userId}`;
    const list = await this.getWatchlist(userId);
    await AsyncStorageSource.set(key, list.filter((s) => s !== symbol));
  }

  async getWatchlistAssets(userId: string): Promise<Asset[]> {
    const symbols = await this.getWatchlist(userId);
    const assets = buildAssets();
    return assets.filter((a) => symbols.includes(a.symbol));
  }
}

/**
 * AssetModel — Data Layer
 *
 * Handles serialisation/deserialisation between the Asset domain entity
 * and external data source formats (market API / Firestore cache).
 */

import type { Asset, AssetType } from '@/domain/entities/asset';

/** Shape of an asset document from the market data source */
export interface AssetDocument {
  symbol: string;
  name: string;
  type: AssetType;
  currentPrice: number;
  change24h: number;
  changePercent24h: number;
  volume24h: number;
  marketCap?: number;
  logoUrl?: string;
  exchange?: string;
  sector?: string;
}

export class AssetModel {
  static fromDocument(doc: AssetDocument): Asset {
    return { ...doc };
  }

  static toDocument(asset: Asset): AssetDocument {
    return { ...asset };
  }
}

/**
 * Mock market data for Phase 1 development.
 * Replace with a live market data API in Phase 3.
 */
export const MOCK_ASSETS: AssetDocument[] = [
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    type: 'stock',
    currentPrice: 2845.5,
    change24h: 42.3,
    changePercent24h: 1.51,
    volume24h: 12500000,
    marketCap: 19250000000000,
    exchange: 'NSE',
    sector: 'Energy',
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    type: 'stock',
    currentPrice: 3920.0,
    change24h: -28.5,
    changePercent24h: -0.72,
    volume24h: 8200000,
    marketCap: 14200000000000,
    exchange: 'NSE',
    sector: 'Technology',
  },
  {
    symbol: 'INFY',
    name: 'Infosys Limited',
    type: 'stock',
    currentPrice: 1780.25,
    change24h: 15.75,
    changePercent24h: 0.89,
    volume24h: 9800000,
    marketCap: 7480000000000,
    exchange: 'NSE',
    sector: 'Technology',
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    type: 'crypto',
    currentPrice: 5480000,
    change24h: 125000,
    changePercent24h: 2.33,
    volume24h: 2800000000,
    exchange: 'Crypto',
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    type: 'crypto',
    currentPrice: 284500,
    change24h: -4200,
    changePercent24h: -1.46,
    volume24h: 1200000000,
    exchange: 'Crypto',
  },
  {
    symbol: 'NIFTY50',
    name: 'Nifty 50 Index ETF',
    type: 'etf',
    currentPrice: 238.5,
    change24h: 1.8,
    changePercent24h: 0.76,
    volume24h: 45000000,
    exchange: 'NSE',
    sector: 'Index',
  },
  {
    symbol: 'HDFC',
    name: 'HDFC Bank',
    type: 'stock',
    currentPrice: 1640.0,
    change24h: -12.5,
    changePercent24h: -0.76,
    volume24h: 11200000,
    exchange: 'NSE',
    sector: 'Banking',
  },
  {
    symbol: 'WIPRO',
    name: 'Wipro Limited',
    type: 'stock',
    currentPrice: 462.3,
    change24h: 8.9,
    changePercent24h: 1.96,
    volume24h: 7600000,
    exchange: 'NSE',
    sector: 'Technology',
  },
];

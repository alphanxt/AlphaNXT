/**
 * Asset Entity — Domain Layer
 *
 * Represents a tradable asset (stock, crypto, ETF, or commodity).
 * Prices are in INR. All assets are paper-traded only.
 */

export type AssetType = 'stock' | 'crypto' | 'etf' | 'commodity';

export interface Asset {
  /** Ticker symbol, e.g. "RELIANCE", "BTC" */
  symbol: string;
  /** Full display name, e.g. "Reliance Industries" */
  name: string;
  type: AssetType;
  /** Current market price in INR */
  currentPrice: number;
  /** Absolute 24h price change in INR */
  change24h: number;
  /** Percentage 24h price change */
  changePercent24h: number;
  /** 24h trading volume */
  volume24h: number;
  /** Market capitalisation in INR */
  marketCap?: number;
  /** URL to the asset's logo image */
  logoUrl?: string;
  /** Exchange the asset trades on */
  exchange?: string;
  /** Industry / sector classification */
  sector?: string;
}

export function isPositiveChange(asset: Asset): boolean {
  return asset.changePercent24h >= 0;
}

export function formatPrice(price: number): string {
  if (price >= 1000) {
    return `₹${price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
  }
  return `₹${price.toFixed(2)}`;
}

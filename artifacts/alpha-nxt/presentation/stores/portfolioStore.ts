/**
 * PortfolioStore — Presentation Layer (Zustand)
 *
 * Caches the user's portfolio in memory for fast UI access.
 * Updated by PortfolioRepository.onPortfolioChanged listener.
 */

import { create } from 'zustand';
import type { Portfolio, Position } from '@/domain/entities/portfolio';
import { getTotalPortfolioValue } from '@/domain/entities/portfolio';

interface PortfolioState {
  portfolio: Portfolio | null;
  isLoading: boolean;
  error: string | null;

  setPortfolio: (portfolio: Portfolio) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolio: null,
  isLoading: false,
  error: null,

  setPortfolio: (portfolio) =>
    set({ portfolio, isLoading: false, error: null }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error, isLoading: false }),

  reset: () => set({ portfolio: null, isLoading: false, error: null }),
}));

// ─── Selectors ───────────────────────────────────────────────────────────────

export const selectVirtualBalance = (s: PortfolioState) =>
  s.portfolio?.virtualBalance ?? 0;

export const selectTotalPortfolioValue = (s: PortfolioState) =>
  s.portfolio ? getTotalPortfolioValue(s.portfolio) : 0;

export const selectOpenPositions = (s: PortfolioState): Position[] =>
  s.portfolio?.positions ?? [];

export const selectTotalPnl = (s: PortfolioState) =>
  s.portfolio?.totalPnl ?? 0;

export const selectWinRate = (s: PortfolioState) =>
  s.portfolio?.winRate ?? 0;

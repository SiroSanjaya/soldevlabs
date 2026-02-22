/**
 * Helius DAS API integration for on-chain leaderboard.
 * Indexes XP soulbound token (Token-2022) balances to derive rankings.
 * 
 * Falls back to mock data when VITE_HELIUS_API_KEY is not configured
 * or when no on-chain data is available (e.g. pre-devnet deployment).
 */

import type { LeaderboardEntry } from './types';
import { MOCK_LEADERBOARD } from './mock-data';

const HELIUS_API_KEY = import.meta.env.VITE_HELIUS_API_KEY;
const HELIUS_RPC_URL = HELIUS_API_KEY
  ? `https://devnet.helius-rpc.com/?api-key=${HELIUS_API_KEY}`
  : null;

// XP Token Mint (Token-2022 soulbound) — replace with actual mint after deployment
const XP_TOKEN_MINT = import.meta.env.VITE_XP_TOKEN_MINT || '';

interface HeliusAsset {
  id: string;
  content?: {
    metadata?: {
      name?: string;
      symbol?: string;
    };
  };
  token_info?: {
    balance?: number;
    decimals?: number;
    mint_authority?: string;
    supply?: number;
  };
  ownership?: {
    owner?: string;
  };
}

interface HeliusSearchResponse {
  result?: {
    items?: HeliusAsset[];
    total?: number;
    page?: number;
  };
}

/**
 * Search for all holders of the XP token using Helius DAS API.
 * Uses searchAssets to find all token accounts for the XP mint.
 */
async function fetchXPHolders(): Promise<Array<{ wallet: string; balance: number }>> {
  if (!HELIUS_RPC_URL || !XP_TOKEN_MINT) return [];

  try {
    const response = await fetch(HELIUS_RPC_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 'xp-leaderboard',
        method: 'searchAssets',
        params: {
          grouping: ['collection', XP_TOKEN_MINT],
          page: 1,
          limit: 100,
          sortBy: { sortBy: 'created', sortDirection: 'desc' },
        },
      }),
    });

    const data: HeliusSearchResponse = await response.json();
    const items = data.result?.items || [];

    return items
      .filter((item) => item.ownership?.owner && item.token_info?.balance)
      .map((item) => ({
        wallet: item.ownership!.owner!,
        balance: (item.token_info!.balance || 0) / Math.pow(10, item.token_info!.decimals || 0),
      }))
      .sort((a, b) => b.balance - a.balance);
  } catch (err) {
    console.warn('[Helius] Failed to fetch XP holders, using fallback:', err);
    return [];
  }
}

/**
 * Get an individual wallet's XP token balance via Helius DAS API.
 */
export async function getWalletXPBalance(walletAddress: string): Promise<number> {
  if (!HELIUS_RPC_URL || !XP_TOKEN_MINT) return 0;

  try {
    const response = await fetch(HELIUS_RPC_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 'wallet-xp',
        method: 'getAssetsByOwner',
        params: {
          ownerAddress: walletAddress,
          page: 1,
          limit: 100,
          displayOptions: { showFungible: true },
        },
      }),
    });

    const data = await response.json();
    const items = data.result?.items || [];

    const xpToken = items.find(
      (item: HeliusAsset) => item.id === XP_TOKEN_MINT || item.token_info?.mint_authority === XP_TOKEN_MINT
    );

    if (xpToken?.token_info?.balance) {
      return xpToken.token_info.balance / Math.pow(10, xpToken.token_info.decimals || 0);
    }

    return 0;
  } catch {
    return 0;
  }
}

/**
 * Build leaderboard entries from on-chain XP token balances.
 * Falls back to mock data if Helius is not configured or returns no results.
 */
export async function fetchLeaderboard(
  timeframe: 'weekly' | 'monthly' | 'alltime' = 'alltime'
): Promise<LeaderboardEntry[]> {
  // Try fetching on-chain data first
  const holders = await fetchXPHolders();

  if (holders.length > 0) {
    return holders.map((holder, index) => ({
      rank: index + 1,
      user: {
        id: holder.wallet,
        displayName: truncateWallet(holder.wallet),
        username: holder.wallet.slice(0, 8).toLowerCase(),
        avatar: '',
      },
      xp: Math.round(holder.balance),
      level: Math.floor(Math.sqrt(holder.balance / 100)),
      streak: 0, // Streak is frontend-only, not available on-chain
    }));
  }

  // Fallback to mock data (sorted by timeframe for variety)
  if (timeframe === 'weekly') {
    return [...MOCK_LEADERBOARD].sort((a, b) => b.streak - a.streak).map((e, i) => ({ ...e, rank: i + 1 }));
  }
  if (timeframe === 'monthly') {
    return [...MOCK_LEADERBOARD].sort((a, b) => (b.xp * 0.7 + b.streak * 100) - (a.xp * 0.7 + a.streak * 100)).map((e, i) => ({ ...e, rank: i + 1 }));
  }
  return MOCK_LEADERBOARD;
}

function truncateWallet(addr: string): string {
  if (addr.length <= 12) return addr;
  return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
}

/**
 * Check if Helius DAS API is configured and available.
 */
export function isHeliusConfigured(): boolean {
  return !!HELIUS_API_KEY && !!XP_TOKEN_MINT;
}

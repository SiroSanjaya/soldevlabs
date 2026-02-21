/**
 * Solana Stablecoin Standard — Preset Configurations
 * 
 * Opinionated defaults for SSS-1 (Minimal) and SSS-2 (Compliant).
 */

import { Preset, type StablecoinConfig } from './types';

export const PRESET_CONFIGS: Record<Preset, Omit<StablecoinConfig, 'name' | 'symbol' | 'uri'>> = {
  [Preset.SSS_1]: {
    decimals: 6,
    enablePermanentDelegate: false,
    enableTransferHook: false,
    defaultAccountFrozen: false,
  },
  [Preset.SSS_2]: {
    decimals: 6,
    enablePermanentDelegate: true,
    enableTransferHook: true,
    defaultAccountFrozen: false,
  },
};

export function resolveConfig(
  params: { preset?: Preset; name: string; symbol: string; decimals?: number; uri?: string; extensions?: Record<string, boolean> }
): StablecoinConfig {
  const base = params.preset ? PRESET_CONFIGS[params.preset] : PRESET_CONFIGS[Preset.SSS_1];

  return {
    name: params.name,
    symbol: params.symbol,
    uri: params.uri || '',
    decimals: params.decimals ?? base.decimals,
    enablePermanentDelegate: params.extensions?.permanentDelegate ?? base.enablePermanentDelegate,
    enableTransferHook: params.extensions?.transferHook ?? base.enableTransferHook,
    defaultAccountFrozen: base.defaultAccountFrozen,
  };
}

/** Human-friendly summary of what a preset includes */
export const PRESET_FEATURES: Record<Preset, { label: string; description: string; features: string[] }> = {
  [Preset.SSS_1]: {
    label: 'SSS-1 — Minimal Stablecoin',
    description: 'Mint authority + freeze authority + metadata. What every stablecoin needs, nothing more.',
    features: [
      'Token-2022 mint with metadata',
      'Mint authority (role-gated)',
      'Freeze authority (reactive compliance)',
      'Burn capability',
      'Pause / unpause',
      'Role-based access control',
    ],
  },
  [Preset.SSS_2]: {
    label: 'SSS-2 — Compliant Stablecoin',
    description: 'SSS-1 + permanent delegate + transfer hook + blacklist enforcement for regulated tokens.',
    features: [
      'Everything in SSS-1',
      'Permanent delegate (token seizure)',
      'Transfer hook (blacklist enforcement)',
      'On-chain blacklist PDAs',
      'Seize instruction (via permanent delegate)',
      'Audit trail for all compliance actions',
      'Per-minter quotas',
    ],
  },
};

/**
 * @stbr/sss-token — Solana Stablecoin Standard SDK
 * 
 * A modular, configurable toolkit for creating and managing
 * stablecoins on Solana using Token-2022 extensions.
 * 
 * @example
 * ```ts
 * import { SolanaStablecoin, Presets } from "@stbr/sss-token";
 * 
 * const stable = await SolanaStablecoin.create(connection, {
 *   preset: Presets.SSS_2,
 *   name: "My Stablecoin",
 *   symbol: "MYUSD",
 *   decimals: 6,
 *   authority: adminKeypair,
 * });
 * 
 * await stable.mint({ recipient, amount: 1_000_000 });
 * await stable.compliance.blacklistAdd(address, "OFAC match");
 * ```
 */

export { SolanaStablecoin } from './client';
export { Preset as Presets, Role } from './types';
export { PRESET_CONFIGS, PRESET_FEATURES, resolveConfig } from './presets';
export type {
  CreateStablecoinParams,
  StablecoinConfig,
  ISolanaStablecoin,
  ComplianceModule,
  MintParams,
  BurnParams,
  FreezeParams,
  ThawParams,
  SeizeParams,
  BlacklistEntry,
  AuditLogEntry,
  AuditAction,
  TokenInfo,
  AccountInfo,
  RoleAssignment,
  MinterQuota,
} from './types';

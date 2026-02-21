/**
 * Solana Stablecoin Standard (SSS) — Core Types
 * 
 * These types define the configuration, roles, and operations
 * for stablecoin tokens built on Solana using Token-2022.
 */

import { PublicKey, Keypair, Connection, TransactionSignature } from '@solana/web3.js';

// ─── Presets ──────────────────────────────────────────────

export enum Preset {
  /** Minimal stablecoin: mint + freeze + metadata */
  SSS_1 = 'sss-1',
  /** Compliant stablecoin: SSS-1 + permanent delegate + transfer hook + blacklist */
  SSS_2 = 'sss-2',
}

// ─── Config ───────────────────────────────────────────────

export interface StablecoinConfig {
  name: string;
  symbol: string;
  uri: string;
  decimals: number;
  // SSS-2 compliance extensions
  enablePermanentDelegate: boolean;
  enableTransferHook: boolean;
  defaultAccountFrozen: boolean;
}

export interface CreateStablecoinParams {
  preset?: Preset;
  name: string;
  symbol: string;
  decimals?: number;
  uri?: string;
  authority: Keypair | PublicKey;
  extensions?: {
    permanentDelegate?: boolean;
    transferHook?: boolean;
    confidentialTransfers?: boolean;
  };
}

// ─── Roles ────────────────────────────────────────────────

export enum Role {
  MasterAuthority = 'master_authority',
  Minter = 'minter',
  Burner = 'burner',
  Pauser = 'pauser',
  Blacklister = 'blacklister',  // SSS-2 only
  Seizer = 'seizer',            // SSS-2 only
}

export interface RoleAssignment {
  role: Role;
  address: string;
  assignedAt: Date;
  assignedBy: string;
}

export interface MinterQuota {
  address: string;
  maxAmount: number;
  usedAmount: number;
  resetPeriod: 'daily' | 'weekly' | 'monthly' | 'none';
}

// ─── Operations ───────────────────────────────────────────

export interface MintParams {
  recipient: string | PublicKey;
  amount: number;
  minter?: Keypair;
}

export interface BurnParams {
  from: string | PublicKey;
  amount: number;
  burner?: Keypair;
}

export interface FreezeParams {
  account: string | PublicKey;
  reason?: string;
}

export interface ThawParams {
  account: string | PublicKey;
  reason?: string;
}

export interface SeizeParams {
  from: string | PublicKey;
  to: string | PublicKey;
  amount?: number; // If omitted, seize full balance
}

export interface BlacklistEntry {
  address: string;
  reason: string;
  addedAt: Date;
  addedBy: string;
}

// ─── Events / Audit ───────────────────────────────────────

export type AuditAction =
  | 'mint'
  | 'burn'
  | 'freeze'
  | 'thaw'
  | 'pause'
  | 'unpause'
  | 'blacklist_add'
  | 'blacklist_remove'
  | 'seize'
  | 'role_assign'
  | 'role_revoke'
  | 'transfer';

export interface AuditLogEntry {
  id: string;
  action: AuditAction;
  actor: string;
  target?: string;
  amount?: number;
  reason?: string;
  timestamp: Date;
  txSignature?: string;
  metadata?: Record<string, unknown>;
}

// ─── Token Info ───────────────────────────────────────────

export interface TokenInfo {
  mint: string;
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: number;
  preset: Preset;
  isPaused: boolean;
  config: StablecoinConfig;
  programId: string;
  createdAt: Date;
}

export interface AccountInfo {
  address: string;
  balance: number;
  isFrozen: boolean;
  isBlacklisted: boolean; // SSS-2
}

// ─── SDK Interface ────────────────────────────────────────

export interface ComplianceModule {
  blacklistAdd(address: string, reason: string): Promise<TransactionSignature>;
  blacklistRemove(address: string): Promise<TransactionSignature>;
  getBlacklist(): Promise<BlacklistEntry[]>;
  isBlacklisted(address: string): Promise<boolean>;
  seize(params: SeizeParams): Promise<TransactionSignature>;
  getAuditLog(filter?: { action?: AuditAction; limit?: number }): Promise<AuditLogEntry[]>;
}

export interface ISolanaStablecoin {
  // Core operations
  mint(params: MintParams): Promise<TransactionSignature>;
  burn(params: BurnParams): Promise<TransactionSignature>;
  freezeAccount(params: FreezeParams): Promise<TransactionSignature>;
  thawAccount(params: ThawParams): Promise<TransactionSignature>;
  pause(): Promise<TransactionSignature>;
  unpause(): Promise<TransactionSignature>;

  // Info
  getTokenInfo(): Promise<TokenInfo>;
  getTotalSupply(): Promise<number>;
  getAccountInfo(address: string): Promise<AccountInfo>;

  // Roles
  assignRole(role: Role, address: string): Promise<TransactionSignature>;
  revokeRole(role: Role, address: string): Promise<TransactionSignature>;
  getRoles(): Promise<RoleAssignment[]>;

  // Minter management
  setMinterQuota(address: string, quota: Partial<MinterQuota>): Promise<TransactionSignature>;
  getMinters(): Promise<MinterQuota[]>;

  // SSS-2 compliance (null if SSS-1)
  compliance: ComplianceModule | null;
}

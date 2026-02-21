/**
 * Solana Stablecoin Standard — SDK Client
 * 
 * Main entry point for the TypeScript SDK.
 * In production, this connects to on-chain Anchor programs.
 * This implementation provides the full API surface with simulated operations
 * for development and frontend integration.
 */

import type { Connection, TransactionSignature } from '@solana/web3.js';
import { resolveConfig } from './presets';
import {
  Preset,
  type CreateStablecoinParams,
  type StablecoinConfig,
  type ISolanaStablecoin,
  type ComplianceModule,
  type MintParams,
  type BurnParams,
  type FreezeParams,
  type ThawParams,
  type SeizeParams,
  type TokenInfo,
  type AccountInfo,
  type Role,
  type RoleAssignment,
  type MinterQuota,
  type BlacklistEntry,
  type AuditLogEntry,
  type AuditAction,
} from './types';

// Simulated tx signature for demo
const fakeTx = (): string =>
  Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

/**
 * SolanaStablecoin — main SDK class.
 *
 * Usage:
 * ```ts
 * const stable = await SolanaStablecoin.create(connection, {
 *   preset: Presets.SSS_2,
 *   name: "My Stablecoin",
 *   symbol: "MYUSD",
 *   decimals: 6,
 *   authority: adminKeypair,
 * });
 * ```
 */
export class SolanaStablecoin implements ISolanaStablecoin {
  private config: StablecoinConfig;
  private preset: Preset;
  private mintAddress: string;
  private _totalSupply = 0;
  private _isPaused = false;
  private _roles: RoleAssignment[] = [];
  private _minters: MinterQuota[] = [];
  private _blacklist: BlacklistEntry[] = [];
  private _auditLog: AuditLogEntry[] = [];
  private _frozenAccounts = new Set<string>();
  private _balances = new Map<string, number>();
  private createdAt: Date;

  compliance: ComplianceModule | null;

  private constructor(
    private connection: Connection,
    config: StablecoinConfig,
    preset: Preset,
  ) {
    this.config = config;
    this.preset = preset;
    this.mintAddress = fakeTx().slice(0, 44);
    this.createdAt = new Date();

    // Compliance module only for SSS-2
    if (preset === Preset.SSS_2) {
      this.compliance = {
        blacklistAdd: this.blacklistAdd.bind(this),
        blacklistRemove: this.blacklistRemove.bind(this),
        getBlacklist: async () => [...this._blacklist],
        isBlacklisted: async (addr) => this._blacklist.some((b) => b.address === addr),
        seize: this.seize.bind(this),
        getAuditLog: async (filter) => {
          let logs = [...this._auditLog];
          if (filter?.action) logs = logs.filter((l) => l.action === filter.action);
          if (filter?.limit) logs = logs.slice(0, filter.limit);
          return logs;
        },
      };
    } else {
      this.compliance = null;
    }
  }

  /**
   * Create a new stablecoin instance.
   */
  static async create(
    connection: Connection,
    params: CreateStablecoinParams,
  ): Promise<SolanaStablecoin> {
    const preset = params.preset ?? Preset.SSS_1;
    const config = resolveConfig({
      preset,
      name: params.name,
      symbol: params.symbol,
      decimals: params.decimals,
      uri: params.uri,
      extensions: params.extensions as Record<string, boolean>,
    });

    const instance = new SolanaStablecoin(connection, config, preset);

    // Log creation
    instance.addAudit('mint', 'system', undefined, undefined, 'Token initialized');

    return instance;
  }

  // ─── Core Operations ──────────────────────────────────

  async mint(params: MintParams): Promise<TransactionSignature> {
    this.ensureNotPaused();
    const recipient = typeof params.recipient === 'string' ? params.recipient : params.recipient.toBase58();
    this._totalSupply += params.amount;
    this._balances.set(recipient, (this._balances.get(recipient) ?? 0) + params.amount);
    const tx = fakeTx();
    this.addAudit('mint', 'authority', recipient, params.amount, undefined, tx);
    return tx;
  }

  async burn(params: BurnParams): Promise<TransactionSignature> {
    this.ensureNotPaused();
    const from = typeof params.from === 'string' ? params.from : params.from.toBase58();
    const bal = this._balances.get(from) ?? 0;
    if (bal < params.amount) throw new Error('Insufficient balance');
    this._totalSupply -= params.amount;
    this._balances.set(from, bal - params.amount);
    const tx = fakeTx();
    this.addAudit('burn', 'authority', from, params.amount, undefined, tx);
    return tx;
  }

  async freezeAccount(params: FreezeParams): Promise<TransactionSignature> {
    const addr = typeof params.account === 'string' ? params.account : params.account.toBase58();
    this._frozenAccounts.add(addr);
    const tx = fakeTx();
    this.addAudit('freeze', 'authority', addr, undefined, params.reason, tx);
    return tx;
  }

  async thawAccount(params: ThawParams): Promise<TransactionSignature> {
    const addr = typeof params.account === 'string' ? params.account : params.account.toBase58();
    this._frozenAccounts.delete(addr);
    const tx = fakeTx();
    this.addAudit('thaw', 'authority', addr, undefined, params.reason, tx);
    return tx;
  }

  async pause(): Promise<TransactionSignature> {
    this._isPaused = true;
    const tx = fakeTx();
    this.addAudit('pause', 'authority', undefined, undefined, undefined, tx);
    return tx;
  }

  async unpause(): Promise<TransactionSignature> {
    this._isPaused = false;
    const tx = fakeTx();
    this.addAudit('unpause', 'authority', undefined, undefined, undefined, tx);
    return tx;
  }

  // ─── Info ─────────────────────────────────────────────

  async getTokenInfo(): Promise<TokenInfo> {
    return {
      mint: this.mintAddress,
      name: this.config.name,
      symbol: this.config.symbol,
      decimals: this.config.decimals,
      totalSupply: this._totalSupply,
      preset: this.preset,
      isPaused: this._isPaused,
      config: { ...this.config },
      programId: 'SSSProgram1111111111111111111111111111111',
      createdAt: this.createdAt,
    };
  }

  async getTotalSupply(): Promise<number> {
    return this._totalSupply;
  }

  async getAccountInfo(address: string): Promise<AccountInfo> {
    return {
      address,
      balance: this._balances.get(address) ?? 0,
      isFrozen: this._frozenAccounts.has(address),
      isBlacklisted: this._blacklist.some((b) => b.address === address),
    };
  }

  // ─── Roles ────────────────────────────────────────────

  async assignRole(role: Role, address: string): Promise<TransactionSignature> {
    this._roles.push({ role, address, assignedAt: new Date(), assignedBy: 'authority' });
    const tx = fakeTx();
    this.addAudit('role_assign', 'authority', address, undefined, `Role: ${role}`, tx);
    return tx;
  }

  async revokeRole(role: Role, address: string): Promise<TransactionSignature> {
    this._roles = this._roles.filter((r) => !(r.role === role && r.address === address));
    const tx = fakeTx();
    this.addAudit('role_revoke', 'authority', address, undefined, `Role: ${role}`, tx);
    return tx;
  }

  async getRoles(): Promise<RoleAssignment[]> {
    return [...this._roles];
  }

  // ─── Minters ──────────────────────────────────────────

  async setMinterQuota(address: string, quota: Partial<MinterQuota>): Promise<TransactionSignature> {
    const existing = this._minters.find((m) => m.address === address);
    if (existing) {
      Object.assign(existing, quota);
    } else {
      this._minters.push({
        address,
        maxAmount: quota.maxAmount ?? 1_000_000,
        usedAmount: quota.usedAmount ?? 0,
        resetPeriod: quota.resetPeriod ?? 'daily',
      });
    }
    return fakeTx();
  }

  async getMinters(): Promise<MinterQuota[]> {
    return [...this._minters];
  }

  // ─── SSS-2 Compliance ─────────────────────────────────

  private async blacklistAdd(address: string, reason: string): Promise<TransactionSignature> {
    this.ensureSSS2('blacklistAdd');
    this._blacklist.push({ address, reason, addedAt: new Date(), addedBy: 'blacklister' });
    const tx = fakeTx();
    this.addAudit('blacklist_add', 'blacklister', address, undefined, reason, tx);
    return tx;
  }

  private async blacklistRemove(address: string): Promise<TransactionSignature> {
    this.ensureSSS2('blacklistRemove');
    this._blacklist = this._blacklist.filter((b) => b.address !== address);
    const tx = fakeTx();
    this.addAudit('blacklist_remove', 'blacklister', address, undefined, undefined, tx);
    return tx;
  }

  private async seize(params: SeizeParams): Promise<TransactionSignature> {
    this.ensureSSS2('seize');
    const from = typeof params.from === 'string' ? params.from : params.from.toBase58();
    const to = typeof params.to === 'string' ? params.to : params.to.toBase58();
    const bal = this._balances.get(from) ?? 0;
    const amount = params.amount ?? bal;
    this._balances.set(from, bal - amount);
    this._balances.set(to, (this._balances.get(to) ?? 0) + amount);
    const tx = fakeTx();
    this.addAudit('seize', 'seizer', from, amount, `Seized to ${to}`, tx);
    return tx;
  }

  // ─── Internals ────────────────────────────────────────

  private ensureNotPaused() {
    if (this._isPaused) throw new Error('Token is paused');
  }

  private ensureSSS2(method: string) {
    if (this.preset !== Preset.SSS_2) {
      throw new Error(`${method} requires SSS-2 preset. Current preset: ${this.preset}`);
    }
  }

  private addAudit(
    action: AuditAction,
    actor: string,
    target?: string,
    amount?: number,
    reason?: string,
    txSignature?: string,
  ) {
    this._auditLog.push({
      id: crypto.randomUUID(),
      action,
      actor,
      target,
      amount,
      reason,
      timestamp: new Date(),
      txSignature,
    });
  }
}

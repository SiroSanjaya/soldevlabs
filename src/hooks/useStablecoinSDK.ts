import { useState, useCallback } from 'react';
import { SolanaStablecoin, Presets } from '@/sdk';
import type { TokenInfo, AuditLogEntry, BlacklistEntry, RoleAssignment, MinterQuota } from '@/sdk';
import { Connection } from '@solana/web3.js';

const DEVNET_URL = 'https://api.devnet.solana.com';

export function useStablecoinSDK() {
  const [instance, setInstance] = useState<SolanaStablecoin | null>(null);
  const [tokenInfo, setTokenInfo] = useState<TokenInfo | null>(null);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>([]);
  const [blacklist, setBlacklist] = useState<BlacklistEntry[]>([]);
  const [roles, setRoles] = useState<RoleAssignment[]>([]);
  const [minters, setMinters] = useState<MinterQuota[]>([]);
  const [loading, setLoading] = useState(false);

  const createToken = useCallback(async (params: {
    preset: Presets;
    name: string;
    symbol: string;
    decimals: number;
  }) => {
    setLoading(true);
    try {
      const connection = new Connection(DEVNET_URL);
      const sdk = await SolanaStablecoin.create(connection, {
        preset: params.preset,
        name: params.name,
        symbol: params.symbol,
        decimals: params.decimals,
        authority: {} as any, // Demo — real impl uses Keypair
      });
      setInstance(sdk);
      await refreshAll(sdk);
      return sdk;
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshAll = useCallback(async (sdk?: SolanaStablecoin) => {
    const s = sdk || instance;
    if (!s) return;
    const [info, log, bl, rl, mt] = await Promise.all([
      s.getTokenInfo(),
      s.compliance?.getAuditLog({}) ?? Promise.resolve([]),
      s.compliance?.getBlacklist() ?? Promise.resolve([]),
      s.getRoles(),
      s.getMinters(),
    ]);
    setTokenInfo(info);
    setAuditLog(log);
    setBlacklist(bl);
    setRoles(rl);
    setMinters(mt);
  }, [instance]);

  return {
    instance,
    tokenInfo,
    auditLog,
    blacklist,
    roles,
    minters,
    loading,
    createToken,
    refreshAll,
  };
}

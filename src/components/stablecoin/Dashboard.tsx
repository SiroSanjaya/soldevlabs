import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Coins, ArrowUpRight, ArrowDownRight, Snowflake, Sun, Ban, ShieldAlert,
  Users, Clock, Copy, Pause, Play, Plus, Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import type { useStablecoinSDK } from '@/hooks/useStablecoinSDK';
import { Presets, Role } from '@/sdk';

type SDK = ReturnType<typeof useStablecoinSDK>;

interface Props {
  sdk: SDK;
}

function StatCard({ label, value, icon: Icon, color = 'primary' }: { label: string; value: string; icon: any; color?: string }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-muted-foreground font-medium">{label}</span>
        <div className={`p-1.5 rounded-lg bg-${color}/10`}>
          <Icon className={`w-4 h-4 text-${color}`} />
        </div>
      </div>
      <p className="text-xl font-bold text-foreground">{value}</p>
    </Card>
  );
}

export function StablecoinDashboard({ sdk }: Props) {
  const { instance, tokenInfo, auditLog, blacklist, refreshAll } = sdk;
  const [mintAddr, setMintAddr] = useState('');
  const [mintAmount, setMintAmount] = useState('');
  const [freezeAddr, setFreezeAddr] = useState('');
  const [blacklistAddr, setBlacklistAddr] = useState('');
  const [blacklistReason, setBlacklistReason] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  if (!tokenInfo || !instance) return null;

  const isSSS2 = tokenInfo.preset === Presets.SSS_2;
  const supplyFormatted = (tokenInfo.totalSupply / 10 ** tokenInfo.decimals).toLocaleString();

  const exec = async (key: string, fn: () => Promise<string>) => {
    setActionLoading(key);
    try {
      const tx = await fn();
      await refreshAll();
      toast.success(`${key} successful`, { description: `TX: ${tx.slice(0, 16)}...` });
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setActionLoading(null);
    }
  };

  const copyMint = () => {
    navigator.clipboard.writeText(tokenInfo.mint);
    toast.success('Mint address copied');
  };

  return (
    <div className="space-y-6">
      {/* Token Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-foreground">{tokenInfo.name}</h2>
            <Badge variant={isSSS2 ? 'destructive' : 'secondary'}>
              {isSSS2 ? 'SSS-2 Compliant' : 'SSS-1 Minimal'}
            </Badge>
            {tokenInfo.isPaused && <Badge variant="outline" className="text-destructive border-destructive">PAUSED</Badge>}
          </div>
          <button onClick={copyMint} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground mt-1 transition-colors">
            <span className="font-mono">{tokenInfo.mint.slice(0, 16)}...{tokenInfo.mint.slice(-8)}</span>
            <Copy className="w-3 h-3" />
          </button>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={tokenInfo.isPaused ? 'default' : 'outline'}
            onClick={() => exec(tokenInfo.isPaused ? 'Unpause' : 'Pause', () =>
              tokenInfo.isPaused ? instance.unpause() : instance.pause()
            )}
            disabled={!!actionLoading}
          >
            {tokenInfo.isPaused ? <Play className="w-3.5 h-3.5 mr-1" /> : <Pause className="w-3.5 h-3.5 mr-1" />}
            {tokenInfo.isPaused ? 'Unpause' : 'Pause'}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Supply" value={`${supplyFormatted} ${tokenInfo.symbol}`} icon={Coins} />
        <StatCard label="Decimals" value={String(tokenInfo.decimals)} icon={ArrowUpRight} />
        <StatCard label="Audit Events" value={String(auditLog.length)} icon={Clock} />
        <StatCard label="Blacklisted" value={String(blacklist.length)} icon={Ban} color="destructive" />
      </div>

      {/* Action Tabs */}
      <Tabs defaultValue="mint" className="w-full">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="mint">Mint / Burn</TabsTrigger>
          <TabsTrigger value="freeze">Freeze / Thaw</TabsTrigger>
          {isSSS2 && <TabsTrigger value="compliance">Compliance</TabsTrigger>}
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
        </TabsList>

        {/* Mint/Burn */}
        <TabsContent value="mint">
          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-4">Mint Tokens</h3>
            <div className="flex gap-3">
              <Input
                placeholder="Recipient address"
                value={mintAddr}
                onChange={(e) => setMintAddr(e.target.value)}
                className="flex-1"
              />
              <Input
                placeholder="Amount"
                type="number"
                value={mintAmount}
                onChange={(e) => setMintAmount(e.target.value)}
                className="w-40"
              />
              <Button
                onClick={() => exec('Mint', () =>
                  instance.mint({ recipient: mintAddr, amount: Number(mintAmount) * 10 ** tokenInfo.decimals })
                )}
                disabled={!mintAddr || !mintAmount || !!actionLoading}
                className="gap-1"
              >
                <ArrowUpRight className="w-4 h-4" /> Mint
              </Button>
            </div>
            <div className="mt-4">
              <h3 className="font-semibold text-foreground mb-4">Burn Tokens</h3>
              <div className="flex gap-3">
                <Input placeholder="From address" value={mintAddr} onChange={(e) => setMintAddr(e.target.value)} className="flex-1" />
                <Input placeholder="Amount" type="number" value={mintAmount} onChange={(e) => setMintAmount(e.target.value)} className="w-40" />
                <Button
                  variant="destructive"
                  onClick={() => exec('Burn', () =>
                    instance.burn({ from: mintAddr, amount: Number(mintAmount) * 10 ** tokenInfo.decimals })
                  )}
                  disabled={!mintAddr || !mintAmount || !!actionLoading}
                  className="gap-1"
                >
                  <ArrowDownRight className="w-4 h-4" /> Burn
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Freeze/Thaw */}
        <TabsContent value="freeze">
          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-4">Freeze / Thaw Account</h3>
            <div className="flex gap-3">
              <Input
                placeholder="Account address"
                value={freezeAddr}
                onChange={(e) => setFreezeAddr(e.target.value)}
                className="flex-1"
              />
              <Button
                onClick={() => exec('Freeze', () => instance.freezeAccount({ account: freezeAddr }))}
                disabled={!freezeAddr || !!actionLoading}
                className="gap-1"
              >
                <Snowflake className="w-4 h-4" /> Freeze
              </Button>
              <Button
                variant="outline"
                onClick={() => exec('Thaw', () => instance.thawAccount({ account: freezeAddr }))}
                disabled={!freezeAddr || !!actionLoading}
                className="gap-1"
              >
                <Sun className="w-4 h-4" /> Thaw
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Compliance (SSS-2 only) */}
        {isSSS2 && (
          <TabsContent value="compliance">
            <Card className="p-5 space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-destructive" /> Blacklist Management
                </h3>
                <div className="flex gap-3 mb-4">
                  <Input
                    placeholder="Address"
                    value={blacklistAddr}
                    onChange={(e) => setBlacklistAddr(e.target.value)}
                    className="flex-1"
                  />
                  <Input
                    placeholder="Reason (e.g. OFAC match)"
                    value={blacklistReason}
                    onChange={(e) => setBlacklistReason(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    variant="destructive"
                    onClick={() => exec('Blacklist Add', async () => {
                      const tx = await instance.compliance!.blacklistAdd(blacklistAddr, blacklistReason);
                      setBlacklistAddr('');
                      setBlacklistReason('');
                      return tx;
                    })}
                    disabled={!blacklistAddr || !blacklistReason || !!actionLoading}
                    className="gap-1"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </Button>
                </div>

                {/* Blacklist table */}
                {blacklist.length > 0 && (
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-secondary">
                        <tr>
                          <th className="text-left px-4 py-2 text-muted-foreground font-medium">Address</th>
                          <th className="text-left px-4 py-2 text-muted-foreground font-medium">Reason</th>
                          <th className="text-left px-4 py-2 text-muted-foreground font-medium">Date</th>
                          <th className="px-4 py-2" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {blacklist.map((entry) => (
                          <tr key={entry.address}>
                            <td className="px-4 py-2 font-mono text-xs text-foreground">{entry.address.slice(0, 16)}...</td>
                            <td className="px-4 py-2 text-muted-foreground">{entry.reason}</td>
                            <td className="px-4 py-2 text-muted-foreground">{entry.addedAt.toLocaleDateString()}</td>
                            <td className="px-4 py-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => exec('Blacklist Remove', () => instance.compliance!.blacklistRemove(entry.address))}
                                disabled={!!actionLoading}
                              >
                                <Trash2 className="w-3.5 h-3.5 text-destructive" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        )}

        {/* Audit Log */}
        <TabsContent value="audit">
          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Audit Trail
            </h3>
            {auditLog.length === 0 ? (
              <p className="text-sm text-muted-foreground">No events yet.</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {[...auditLog].reverse().map((entry) => (
                  <div key={entry.id} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 border border-border">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs font-mono">{entry.action}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {entry.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1 space-x-2">
                        {entry.target && <span>Target: <span className="font-mono">{entry.target.slice(0, 16)}...</span></span>}
                        {entry.amount != null && <span>Amount: {entry.amount.toLocaleString()}</span>}
                        {entry.reason && <span>— {entry.reason}</span>}
                      </div>
                    </div>
                    {entry.txSignature && (
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {entry.txSignature.slice(0, 12)}...
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

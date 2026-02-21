import { useState } from 'react';
import { motion } from 'framer-motion';
import { Coins, Shield, Check, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Presets } from '@/sdk';
import { PRESET_FEATURES } from '@/sdk/presets';

interface Props {
  onSubmit: (params: { preset: Presets; name: string; symbol: string; decimals: number }) => Promise<any>;
  loading: boolean;
}

export function StablecoinCreateForm({ onSubmit, loading }: Props) {
  const [preset, setPreset] = useState<Presets>(Presets.SSS_1);
  const [name, setName] = useState('');
  const [symbol, setSymbol] = useState('');
  const [decimals, setDecimals] = useState(6);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !symbol) return;
    onSubmit({ preset, name, symbol, decimals });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Preset Selection */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Choose Standard</h2>
        {([Presets.SSS_1, Presets.SSS_2] as const).map((p) => {
          const info = PRESET_FEATURES[p];
          const isSelected = preset === p;
          const isCompliant = p === Presets.SSS_2;
          return (
            <motion.button
              key={p}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setPreset(p)}
              className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                isSelected
                  ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                  : 'border-border bg-card hover:border-muted-foreground/30'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${isCompliant ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}`}>
                  {isCompliant ? <Shield className="w-5 h-5" /> : <Coins className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{info.label}</span>
                    {isSelected && <Check className="w-5 h-5 text-primary" />}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{info.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {info.features.map((f) => (
                      <span
                        key={f}
                        className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Config Form */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Token Configuration</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Token Name</Label>
            <Input
              id="name"
              placeholder="e.g. Brazilian Real Stablecoin"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="symbol">Symbol</Label>
            <Input
              id="symbol"
              placeholder="e.g. BRLUSD"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              maxLength={10}
              required
            />
          </div>
          <div>
            <Label htmlFor="decimals">Decimals</Label>
            <Input
              id="decimals"
              type="number"
              min={0}
              max={18}
              value={decimals}
              onChange={(e) => setDecimals(Number(e.target.value))}
            />
          </div>

          <div className="pt-2 p-4 rounded-lg bg-secondary/50 border border-border">
            <p className="text-xs font-medium text-muted-foreground mb-2">Extensions Enabled</p>
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-primary" />
                <span className="text-foreground">Mint Authority</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-primary" />
                <span className="text-foreground">Freeze Authority</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-primary" />
                <span className="text-foreground">Token Metadata</span>
              </div>
              {preset === Presets.SSS_2 && (
                <>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-destructive" />
                    <span className="text-foreground">Permanent Delegate</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-destructive" />
                    <span className="text-foreground">Transfer Hook</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <Button type="submit" className="w-full gap-2" disabled={loading || !name || !symbol}>
            {loading ? (
              <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Initialize Token <ChevronRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </form>
      </Card>
    </div>
  );
}

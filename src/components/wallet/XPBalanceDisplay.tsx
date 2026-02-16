import { motion } from 'framer-motion';
import { Zap, TrendingUp } from 'lucide-react';

interface XPBalanceDisplayProps {
  xp: number;
  level: number;
  variant?: 'compact' | 'full';
}

export function XPBalanceDisplay({ xp, level, variant = 'compact' }: XPBalanceDisplayProps) {
  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 border border-border">
        <Zap className="w-3.5 h-3.5 text-accent" />
        <span className="text-sm font-mono font-semibold text-foreground">{xp.toLocaleString()}</span>
        <div className="w-px h-4 bg-border" />
        <TrendingUp className="w-3.5 h-3.5 text-primary" />
        <span className="text-sm font-semibold text-foreground">Lv.{level}</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-xl border border-border bg-card relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-solana-gradient opacity-[0.03]" />
      <div className="relative">
        <p className="text-xs text-muted-foreground mb-1">XP Token Balance</p>
        <div className="flex items-baseline gap-2">
          <motion.span
            className="text-3xl font-display font-bold text-gradient"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {xp.toLocaleString()}
          </motion.span>
          <span className="text-sm text-muted-foreground">XP</span>
        </div>
        <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5 text-primary" /> Level {level}</span>
          <span className="text-xs font-mono bg-secondary px-2 py-0.5 rounded">Soulbound Token</span>
        </div>
      </div>
    </motion.div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Zap, TrendingUp, Crown } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { useTranslation } from '@/i18n/LanguageContext';
import { MOCK_LEADERBOARD } from '@/services/mock-data';

const timeframes = ['weekly', 'monthly', 'alltime'] as const;

const Leaderboard = () => {
  const { t } = useTranslation();
  const [timeframe, setTimeframe] = useState<string>('alltime');

  const top3 = MOCK_LEADERBOARD.slice(0, 3);
  const rest = MOCK_LEADERBOARD.slice(3);

  const podiumOrder = [top3[1], top3[0], top3[2]];
  const podiumHeights = ['h-28', 'h-36', 'h-24'];
  const podiumColors = [
    'from-muted-foreground/20 to-muted-foreground/5',
    'from-accent/30 to-accent/5',
    'from-primary/20 to-primary/5',
  ];
  const medals = ['🥈', '🥇', '🥉'];

  return (
    <MainLayout>
      <SEO title="Leaderboard" description="See top Solana Academy learners ranked by XP. Compete weekly, monthly, or all-time." path="/leaderboard" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-1">Rankings</p>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">{t('leaderboard.title')}</h1>
          <p className="text-sm text-muted-foreground mb-8">Top developers ranked by XP earned.</p>
        </motion.div>

        {/* Timeframe */}
        <div className="flex gap-1 mb-10 p-1 rounded-xl bg-secondary/50 w-fit">
          {timeframes.map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                timeframe === tf ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {timeframe === tf && (
                <motion.div layoutId="lb-tab" className="absolute inset-0 bg-card rounded-lg border border-border shadow-sm" />
              )}
              <span className="relative z-10">{t(`leaderboard.${tf}`)}</span>
            </button>
          ))}
        </div>

        {/* Podium — dramatic height differences */}
        <div className="flex items-end justify-center gap-3 mb-10">
          {podiumOrder.map((entry, i) => {
            if (!entry) return null;
            const isFirst = entry.rank === 1;
            return (
              <motion.div
                key={entry.user.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, type: 'spring', stiffness: 200 }}
                className="flex-1 max-w-[180px]"
              >
                {/* User card */}
                <div className={`text-center mb-3 ${isFirst ? 'scale-105' : ''}`}>
                  <div className="relative inline-block mb-2">
                    <div className={`w-14 h-14 rounded-2xl bg-solana-gradient flex items-center justify-center text-background font-bold text-lg ${isFirst ? 'ring-2 ring-accent/40 ring-offset-2 ring-offset-background' : ''}`}>
                      {entry.user.displayName[0]}
                    </div>
                    {isFirst && (
                      <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute -top-3 -right-2"
                      >
                        <Crown className="w-5 h-5 text-accent fill-accent/20" />
                      </motion.div>
                    )}
                  </div>
                  <p className="font-display font-bold text-foreground text-sm">{entry.user.displayName}</p>
                  <p className="text-[10px] text-muted-foreground">@{entry.user.username}</p>
                  <div className="flex items-center justify-center gap-1 text-xs mt-1">
                    <Zap className="w-3 h-3 text-accent" />
                    <span className="font-bold text-foreground">{entry.xp.toLocaleString()}</span>
                  </div>
                </div>
                {/* Podium bar */}
                <div className={`${podiumHeights[i]} rounded-t-xl bg-gradient-to-t ${podiumColors[i]} relative overflow-hidden noise`}>
                  <div className="absolute inset-0 dot-grid opacity-30" />
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 text-2xl">{medals[i]}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Table */}
        <div className="rounded-2xl card-premium overflow-hidden noise">
          <div className="grid grid-cols-12 gap-2 px-5 py-3 text-[10px] font-medium text-muted-foreground uppercase tracking-wider border-b border-border">
            <div className="col-span-1">#</div>
            <div className="col-span-5">Learner</div>
            <div className="col-span-2 text-right">XP</div>
            <div className="col-span-2 text-right">Level</div>
            <div className="col-span-2 text-right">Streak</div>
          </div>
          {rest.map((entry, i) => {
            const isCurrentUser = entry.user.id === 'user-1';
            return (
              <motion.div
                key={entry.user.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.04 }}
                className={`grid grid-cols-12 gap-2 px-5 py-3.5 items-center text-sm border-b border-border/50 last:border-0 ${
                  isCurrentUser ? 'bg-primary/5 relative' : 'hover:bg-secondary/20'
                } transition-colors`}
              >
                {isCurrentUser && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary rounded-r" />}
                <div className="col-span-1 font-mono text-muted-foreground text-xs">{entry.rank}</div>
                <div className="col-span-5 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-xs font-bold text-foreground">
                    {entry.user.displayName[0]}
                  </div>
                  <div>
                    <span className={`font-medium text-sm ${isCurrentUser ? 'text-primary' : 'text-foreground'}`}>{entry.user.displayName}</span>
                    {isCurrentUser && <span className="text-[10px] text-primary ml-1.5">(you)</span>}
                  </div>
                </div>
                <div className="col-span-2 text-right flex items-center justify-end gap-1 text-xs">
                  <Zap className="w-3 h-3 text-accent" />
                  <span className="font-semibold">{entry.xp.toLocaleString()}</span>
                </div>
                <div className="col-span-2 text-right flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  <TrendingUp className="w-3 h-3 text-primary" /> {entry.level}
                </div>
                <div className="col-span-2 text-right flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  <Flame className="w-3 h-3 text-destructive" /> {entry.streak}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
};

export default Leaderboard;

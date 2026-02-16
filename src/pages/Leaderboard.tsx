import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Zap, TrendingUp } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useTranslation } from '@/i18n/LanguageContext';
import { MOCK_LEADERBOARD } from '@/services/mock-data';

const timeframes = ['weekly', 'monthly', 'alltime'] as const;

const Leaderboard = () => {
  const { t } = useTranslation();
  const [timeframe, setTimeframe] = useState<string>('alltime');

  const top3 = MOCK_LEADERBOARD.slice(0, 3);
  const rest = MOCK_LEADERBOARD.slice(3);

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">{t('leaderboard.title')}</h1>
          <p className="text-muted-foreground mb-6">Top developers ranked by XP earned.</p>
        </motion.div>

        {/* Timeframe filters */}
        <div className="flex gap-2 mb-8">
          {timeframes.map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                timeframe === tf
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary border border-transparent'
              }`}
            >
              {t(`leaderboard.${tf}`)}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[top3[1], top3[0], top3[2]].map((entry, i) => {
            if (!entry) return null;
            const isFirst = entry.rank === 1;
            const medals = ['🥈', '🥇', '🥉'];
            return (
              <motion.div
                key={entry.user.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className={`p-5 rounded-xl border text-center ${
                  isFirst ? 'border-accent/30 bg-accent/5 lg:-mt-4' : 'border-border bg-card'
                }`}
              >
                <div className="text-3xl mb-2">{medals[i]}</div>
                <div className="w-12 h-12 rounded-full bg-solana-gradient mx-auto mb-2 flex items-center justify-center text-background font-bold">
                  {entry.user.displayName[0]}
                </div>
                <p className="font-semibold text-foreground text-sm">{entry.user.displayName}</p>
                <p className="text-xs text-muted-foreground mb-2">@{entry.user.username}</p>
                <div className="flex items-center justify-center gap-1 text-sm">
                  <Zap className="w-3.5 h-3.5 text-accent" />
                  <span className="font-bold text-foreground">{entry.xp.toLocaleString()}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">Level {entry.level} • 🔥 {entry.streak}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Rest of the list */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-12 gap-2 px-4 py-3 text-xs font-medium text-muted-foreground border-b border-border bg-secondary/20">
            <div className="col-span-1">{t('leaderboard.rank')}</div>
            <div className="col-span-5">{t('leaderboard.learner')}</div>
            <div className="col-span-2 text-right">{t('leaderboard.xp')}</div>
            <div className="col-span-2 text-right">{t('leaderboard.level')}</div>
            <div className="col-span-2 text-right">{t('leaderboard.streak')}</div>
          </div>
          {rest.map((entry, i) => {
            const isCurrentUser = entry.user.id === 'user-1';
            return (
              <motion.div
                key={entry.user.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`grid grid-cols-12 gap-2 px-4 py-3 items-center text-sm border-b border-border last:border-0 ${
                  isCurrentUser ? 'bg-primary/5' : 'hover:bg-secondary/30'
                } transition-colors`}
              >
                <div className="col-span-1 font-medium text-muted-foreground">#{entry.rank}</div>
                <div className="col-span-5 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-foreground">
                    {entry.user.displayName[0]}
                  </div>
                  <div>
                    <span className={`font-medium ${isCurrentUser ? 'text-primary' : 'text-foreground'}`}>{entry.user.displayName}</span>
                    {isCurrentUser && <span className="text-xs text-primary ml-1">(you)</span>}
                  </div>
                </div>
                <div className="col-span-2 text-right flex items-center justify-end gap-1">
                  <Zap className="w-3 h-3 text-accent" /> {entry.xp.toLocaleString()}
                </div>
                <div className="col-span-2 text-right flex items-center justify-end gap-1">
                  <TrendingUp className="w-3 h-3 text-primary" /> {entry.level}
                </div>
                <div className="col-span-2 text-right flex items-center justify-end gap-1">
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

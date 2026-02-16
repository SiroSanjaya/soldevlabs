import { motion } from 'framer-motion';
import type { Achievement } from '@/services/types';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface AchievementGridProps {
  achievements: Achievement[];
  columns?: number;
}

const categoryColors: Record<string, string> = {
  progress: 'border-primary/30 bg-primary/5',
  streak: 'border-destructive/30 bg-destructive/5',
  skill: 'border-accent/30 bg-accent/5',
  community: 'border-solana-purple/30 bg-solana-purple/5',
  special: 'border-accent/30 bg-accent/5',
};

export function AchievementGrid({ achievements, columns = 4 }: AchievementGridProps) {
  const unlocked = achievements.filter(a => a.unlockedAt);
  const locked = achievements.filter(a => !a.unlockedAt);

  return (
    <div className={`grid gap-3`} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {unlocked.map((achievement, i) => (
        <Tooltip key={achievement.id}>
          <TooltipTrigger asChild>
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.06, type: 'spring', stiffness: 250 }}
              whileHover={{ scale: 1.08, y: -2 }}
              className={`p-3 rounded-xl border ${categoryColors[achievement.category] || 'border-border bg-card'} text-center cursor-default transition-shadow hover:shadow-lg hover:shadow-primary/5`}
            >
              <motion.div
                className="text-2xl mb-1.5"
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ delay: i * 0.06 + 0.3, duration: 0.4 }}
              >
                {achievement.icon}
              </motion.div>
              <div className="text-xs font-semibold text-foreground leading-tight">{achievement.name}</div>
              {achievement.unlockedAt && (
                <div className="text-[9px] text-muted-foreground mt-1">
                  {new Date(achievement.unlockedAt).toLocaleDateString()}
                </div>
              )}
            </motion.div>
          </TooltipTrigger>
          <TooltipContent className="max-w-[200px] text-center">
            <p className="font-medium">{achievement.name}</p>
            <p className="text-xs text-muted-foreground">{achievement.description}</p>
          </TooltipContent>
        </Tooltip>
      ))}

      {locked.map((achievement, i) => (
        <Tooltip key={achievement.id}>
          <TooltipTrigger asChild>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              transition={{ delay: (unlocked.length + i) * 0.04 }}
              className="p-3 rounded-xl border border-border bg-card text-center cursor-default"
            >
              <div className="text-2xl mb-1.5 grayscale">{achievement.icon}</div>
              <div className="text-xs font-medium text-muted-foreground leading-tight">{achievement.name}</div>
              <div className="text-[9px] text-muted-foreground mt-1">🔒 Locked</div>
            </motion.div>
          </TooltipTrigger>
          <TooltipContent className="max-w-[200px] text-center">
            <p className="font-medium">{achievement.name}</p>
            <p className="text-xs text-muted-foreground">{achievement.description}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

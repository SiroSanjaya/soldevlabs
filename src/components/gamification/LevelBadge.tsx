import { motion } from 'framer-motion';

interface LevelBadgeProps {
  level: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
}

const levelTiers = [
  { min: 0, max: 2, label: 'Novice', ring: 'ring-muted-foreground/30' },
  { min: 3, max: 5, label: 'Apprentice', ring: 'ring-primary/40' },
  { min: 6, max: 8, label: 'Developer', ring: 'ring-primary/60' },
  { min: 9, max: 12, label: 'Expert', ring: 'ring-accent/60' },
  { min: 13, max: 99, label: 'Master', ring: 'ring-accent' },
];

function getTier(level: number) {
  return levelTiers.find(t => level >= t.min && level <= t.max) || levelTiers[0];
}

export function LevelBadge({ level, size = 'md', showLabel = true, animated = true }: LevelBadgeProps) {
  const tier = getTier(level);
  const sizes = {
    sm: { container: 'w-10 h-10', text: 'text-sm', label: 'text-[10px]' },
    md: { container: 'w-14 h-14', text: 'text-lg', label: 'text-xs' },
    lg: { container: 'w-20 h-20', text: 'text-2xl', label: 'text-sm' },
  };
  const s = sizes[size];

  const badge = (
    <div className="relative inline-flex flex-col items-center gap-1">
      {/* Outer glow */}
      <div className="relative">
        {level >= 6 && (
          <div className="absolute inset-0 rounded-full bg-solana-gradient opacity-20 blur-md animate-pulse-glow" />
        )}
        <motion.div
          initial={animated ? { scale: 0, rotate: -180 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          className={`${s.container} rounded-full ring-2 ${tier.ring} bg-card flex items-center justify-center relative overflow-hidden`}
        >
          {/* Background gradient for higher levels */}
          {level >= 3 && (
            <div className="absolute inset-0 bg-solana-gradient opacity-10" />
          )}
          <span className={`${s.text} font-display font-bold text-foreground relative z-10`}>{level}</span>
        </motion.div>
      </div>
      {showLabel && (
        <motion.span
          initial={animated ? { opacity: 0, y: 5 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`${s.label} font-medium text-muted-foreground`}
        >
          {tier.label}
        </motion.span>
      )}
    </div>
  );

  return badge;
}

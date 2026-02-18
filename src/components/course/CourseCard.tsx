import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Clock, BookOpen } from 'lucide-react';
import { Course } from '@/services/types';
import { useTranslation } from '@/i18n/LanguageContext';
import { Badge } from '@/components/ui/badge';

interface CourseCardProps {
  course: Course;
  progress?: number;
  featured?: boolean;
}

const difficultyConfig = {
  beginner: { class: 'bg-accent/15 text-accent border-accent/20', dot: 'bg-accent' },
  intermediate: { class: 'bg-primary/15 text-primary border-primary/20', dot: 'bg-primary' },
  advanced: { class: 'bg-destructive/15 text-destructive border-destructive/20', dot: 'bg-destructive' },
};

const trackVisuals: Record<string, { gradient: string; pattern: string; accent: string }> = {
  'Solana Core': {
    gradient: 'from-primary/40 via-primary/15 to-accent/25',
    pattern: 'radial-gradient(circle at 70% 30%, hsl(var(--primary) / 0.2) 0%, transparent 50%), radial-gradient(circle at 20% 80%, hsl(var(--accent) / 0.15) 0%, transparent 40%)',
    accent: 'bg-primary',
  },
  'Program Development': {
    gradient: 'from-[hsl(200,80%,50%)]/30 via-primary/15 to-primary/5',
    pattern: 'repeating-linear-gradient(45deg, transparent, transparent 8px, hsl(var(--primary) / 0.04) 8px, hsl(var(--primary) / 0.04) 16px)',
    accent: 'bg-primary',
  },
  'DeFi Engineering': {
    gradient: 'from-accent/35 via-accent/10 to-primary/20',
    pattern: 'radial-gradient(ellipse at 30% 50%, hsl(var(--accent) / 0.2) 0%, transparent 60%), linear-gradient(135deg, transparent 40%, hsl(var(--primary) / 0.08) 100%)',
    accent: 'bg-accent',
  },
  'Digital Assets': {
    gradient: 'from-[hsl(280,70%,60%)]/25 via-primary/15 to-accent/15',
    pattern: 'conic-gradient(from 180deg at 80% 20%, hsl(var(--primary) / 0.12) 0deg, transparent 120deg, hsl(var(--accent) / 0.08) 240deg, transparent 360deg)',
    accent: 'bg-primary',
  },
};

const trackIcons: Record<string, string> = {
  'Solana Core': '◆',
  'Program Development': '⚓',
  'DeFi Engineering': '◈',
  'Digital Assets': '◇',
};

export function CourseCard({ course, progress, featured }: CourseCardProps) {
  const { t } = useTranslation();
  const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const tv = trackVisuals[course.track] || trackVisuals['Solana Core'];
  const dc = difficultyConfig[course.difficulty];

  if (featured) {
    return (
      <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }} className="group">
        <Link to={`/courses/${course.slug}`} className="block">
          <div className="relative rounded-2xl bg-card border border-border/50 overflow-hidden transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
            <div className="absolute -inset-px rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 pointer-events-none" />
            <div className="grid md:grid-cols-2 gap-0">
              {/* Visual side */}
              <div className={`relative h-48 md:h-full min-h-[220px] bg-gradient-to-br ${tv.gradient} overflow-hidden`}>
                <div className="absolute inset-0" style={{ background: tv.pattern }} />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] text-foreground/[0.03] font-display select-none"
                >
                  {trackIcons[course.track] || '◆'}
                </motion.div>
                {/* Floating XP badge */}
                <div className="absolute bottom-4 right-4 text-xs font-mono text-accent font-bold bg-card/90 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-accent/10">
                  +{course.xpReward} XP
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className={`text-[10px] font-semibold ${dc.class} gap-1 backdrop-blur-sm`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${dc.dot}`} />
                    {t(`courses.${course.difficulty}`)}
                  </Badge>
                </div>
              </div>
              {/* Content side */}
              <div className="p-6 md:p-8 flex flex-col justify-center relative">
                <p className="text-[10px] text-primary font-bold mb-2 uppercase tracking-[0.15em]">{course.track}</p>
                <h3 className="font-display font-bold text-foreground text-xl md:text-2xl group-hover:text-primary transition-colors mb-3">
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{course.shortDescription}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" />{totalLessons} lessons</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
                  <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{course.enrolledCount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.25 }} className="group h-full">
      <Link to={`/courses/${course.slug}`} className="block h-full">
        <div className="h-full rounded-2xl bg-card border border-border/50 overflow-hidden transition-all duration-300 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 relative">
          {/* Hover glow */}
          <div className="absolute -inset-px rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 pointer-events-none" />
          
          {/* Thumbnail with track-specific gradient + unique pattern */}
          <div className={`h-36 bg-gradient-to-br ${tv.gradient} relative overflow-hidden`}>
            {/* Unique pattern overlay per track */}
            <div className="absolute inset-0" style={{ background: tv.pattern }} />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
            
            {/* Animated accent line at top */}
            <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
                className={`w-1/3 h-full ${tv.accent} opacity-40`}
              />
            </div>
            
            {/* Animated track icon watermark */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl text-foreground/[0.03] font-display select-none"
            >
              {trackIcons[course.track] || '◆'}
            </motion.div>
            
            <div className="absolute top-3 left-3">
              <Badge className={`text-[10px] font-semibold ${dc.class} gap-1 backdrop-blur-sm`}>
                <span className={`w-1.5 h-1.5 rounded-full ${dc.dot}`} />
                {t(`courses.${course.difficulty}`)}
              </Badge>
            </div>
            <div className="absolute bottom-3 right-3 text-[10px] font-mono text-accent font-bold bg-card/90 px-2.5 py-1 rounded-lg backdrop-blur-sm border border-accent/10">
              +{course.xpReward} XP
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-3 relative">
            <div>
              <p className="text-[10px] text-primary font-bold mb-1 uppercase tracking-[0.15em]">{course.track}</p>
              <h3 className="font-display font-semibold text-foreground text-sm group-hover:text-primary transition-colors line-clamp-1">
                {course.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">{course.shortDescription}</p>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{totalLessons}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.enrolledCount.toLocaleString()}</span>
            </div>

            {/* Progress */}
            {progress !== undefined && progress > 0 && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-primary font-bold">{Math.round(progress)}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full bg-solana-gradient relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[gradient-shift_3s_ease_infinite] bg-[length:200%_100%]" />
                  </motion.div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Flame, Trophy, TrendingUp, BookOpen, Award, Clock, Compass } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { CourseCard } from '@/components/CourseCard';
import { XPProgressBar } from '@/components/gamification/XPProgressBar';
import { LevelBadge } from '@/components/gamification/LevelBadge';
import { StreakCalendar } from '@/components/gamification/StreakCalendar';
import { AchievementGrid } from '@/components/gamification/AchievementGrid';
import { XPBalanceDisplay } from '@/components/wallet/XPBalanceDisplay';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { DashboardStatSkeleton } from '@/components/ui/loading-states';
import { useTranslation } from '@/i18n/LanguageContext';
import { learningService } from '@/services/learning-progress';
import { MOCK_COURSES, MOCK_ACHIEVEMENTS, MOCK_USER } from '@/services/mock-data';
import type { StreakData } from '@/services/types';

const Dashboard = () => {
  const { t } = useTranslation();
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(0);
  const [streak, setStreak] = useState<StreakData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [x, l, s] = await Promise.all([
        learningService.getXP('user-1'),
        learningService.getLevel('user-1'),
        learningService.getStreak('user-1'),
      ]);
      setXp(x); setLevel(l); setStreak(s);
      setTimeout(() => setLoading(false), 600);
    };
    load();
  }, []);

  const enrolledCourses = MOCK_COURSES.slice(0, 2);
  const recommendedCourses = MOCK_COURSES.slice(2, 4);

  const statCards = [
    { label: t('dashboard.xp'), value: xp, sub: 'Soulbound Token', icon: Zap, color: 'text-accent', glow: 'hover:shadow-accent/10' },
    { label: t('dashboard.level'), value: level, sub: `${((level+1)**2*100 - xp).toLocaleString()} XP to next`, icon: TrendingUp, color: 'text-primary', glow: 'hover:shadow-primary/10' },
    { label: t('dashboard.streak'), value: streak?.current || 0, sub: `Longest: ${streak?.longest || 0} days`, icon: Flame, color: 'text-destructive', glow: 'hover:shadow-destructive/10' },
    { label: t('dashboard.rank'), value: 6, sub: 'Top 15%', icon: Trophy, color: 'text-solana-purple', glow: 'hover:shadow-solana-purple/10', prefix: '#' },
  ];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-1">{t('dashboard.title')}</h1>
            <p className="text-muted-foreground">{t('dashboard.welcome')}, {MOCK_USER.displayName} 👋</p>
          </div>
          <XPBalanceDisplay xp={xp} level={level} variant="compact" />
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <DashboardStatSkeleton key={i} />)
          ) : (
            statCards.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`p-5 rounded-xl border border-border bg-card ${stat.glow} hover:shadow-lg transition-all duration-300`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-secondary">
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{stat.label}</span>
                </div>
                <div className="text-2xl font-display font-bold text-foreground">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} duration={1.2} />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
              </motion.div>
            ))
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Level Progress */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-5 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-4 mb-4">
                <LevelBadge level={level} size="md" />
                <div className="flex-1">
                  <XPProgressBar currentXP={xp} currentLevel={level} />
                </div>
              </div>
            </motion.div>

            {/* Current Courses */}
            <div>
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" /> {t('dashboard.current_courses')}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {enrolledCourses.map(c => (
                  <CourseCard key={c.id} course={c} progress={c.id === 'solana-fundamentals' ? 40 : 10} />
                ))}
              </div>
            </div>

            {/* Recommended Courses */}
            <div>
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Compass className="w-4 h-4 text-accent" /> {t('dashboard.recommended')}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {recommendedCourses.map(c => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-accent" /> {t('dashboard.achievements')}
              </h3>
              <AchievementGrid achievements={MOCK_ACHIEVEMENTS} columns={4} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Streak Calendar */}
            {streak && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="p-5 rounded-xl border border-border bg-card">
                <StreakCalendar streakData={streak} weeks={5} />
              </motion.div>
            )}

            {/* Recent Activity */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" /> {t('dashboard.recent_activity')}
              </h3>
              <div className="space-y-3">
                {[
                  { text: 'Completed "Accounts Model"', time: '2 hours ago', xp: '+25 XP', color: 'bg-accent' },
                  { text: 'Completed "What is Solana?"', time: '1 day ago', xp: '+20 XP', color: 'bg-primary' },
                  { text: 'Enrolled in Anchor Mastery', time: '2 days ago', xp: '', color: 'bg-primary' },
                  { text: 'Achievement: Week Warrior 🔥', time: '5 days ago', xp: '+50 XP', color: 'bg-destructive' },
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.08 }} className="flex items-start gap-3 group">
                    <div className={`w-2 h-2 rounded-full ${item.color} mt-2 flex-shrink-0 group-hover:scale-125 transition-transform`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground leading-snug">{item.text}</p>
                      <div className="flex justify-between mt-0.5">
                        <span className="text-[11px] text-muted-foreground">{item.time}</span>
                        {item.xp && <span className="text-[11px] text-accent font-semibold">{item.xp}</span>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;

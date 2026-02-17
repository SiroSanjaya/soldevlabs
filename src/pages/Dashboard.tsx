import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Flame, Trophy, TrendingUp, BookOpen, Award, Clock, Compass, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { CourseCard } from '@/components/course/CourseCard';
import { XPProgressBar } from '@/components/gamification/XPProgressBar';
import { LevelBadge } from '@/components/gamification/LevelBadge';
import { StreakCalendar } from '@/components/gamification/StreakCalendar';
import { AchievementGrid } from '@/components/gamification/AchievementGrid';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { DashboardStatSkeleton } from '@/components/ui/loading-states';
import { useTranslation } from '@/i18n/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useLearningService } from '@/services/ServiceProvider';
import { MOCK_COURSES, MOCK_ACHIEVEMENTS } from '@/services/mock-data';
import { AIRecommender } from '@/components/ai/AIRecommender';
import type { StreakData } from '@/services/types';

const Dashboard = () => {
  const { t } = useTranslation();
  const { user, profile } = useAuth();
  const learningService = useLearningService();
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(0);
  const [streak, setStreak] = useState<StreakData | null>(null);
  const [loading, setLoading] = useState(true);

  const userId = user?.id || 'anonymous';
  const displayName = profile?.display_name || user?.email?.split('@')[0] || 'Developer';

  useEffect(() => {
    const load = async () => {
      const [x, l, s] = await Promise.all([
        learningService.getXP(userId),
        learningService.getLevel(userId),
        learningService.getStreak(userId),
      ]);
      // Prefer profile data from DB if available
      setXp(profile?.xp ?? x);
      setLevel(profile?.level ?? l);
      setStreak(s);
      setTimeout(() => setLoading(false), 600);
    };
    load();
  }, [userId, profile]);

  const enrolledCourses = MOCK_COURSES.slice(0, 2);
  const recommendedCourses = MOCK_COURSES.slice(2, 4);
  const currentStreak = profile?.streak ?? streak?.current ?? 0;

  return (
    <MainLayout>
      <SEO title="Dashboard" description="Track your learning progress, XP balance, streak, and achievements on Solana Academy." path="/dashboard" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-1">{t('dashboard.title')}</p>
          <h1 className="font-display text-3xl font-bold text-foreground">{t('dashboard.welcome')}, {displayName} 👋</h1>
        </motion.div>

        {/* Bento Grid — Stats + Level + Streak */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <DashboardStatSkeleton key={i} />)
          ) : (
            <>
              {/* XP — large span */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="col-span-2 p-6 rounded-2xl card-premium noise relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-solana-gradient" />
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-2">{t('dashboard.xp')}</p>
                    <div className="text-4xl font-display font-bold text-foreground">
                      <AnimatedCounter value={xp} duration={1.2} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Soulbound Token</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20">
                    <Zap className="w-5 h-5 text-accent" />
                  </div>
                </div>
                <XPProgressBar currentXP={xp} currentLevel={level} showLabel={false} size="sm" />
              </motion.div>

              {/* Level */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="p-5 rounded-2xl card-premium noise flex flex-col items-center justify-center text-center"
              >
                <LevelBadge level={level} size="md" />
                <p className="text-[10px] text-muted-foreground mt-2">{((level+1)**2*100 - xp).toLocaleString()} XP to next</p>
              </motion.div>

              {/* Streak */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 }}
                className="p-5 rounded-2xl card-premium noise flex flex-col items-center justify-center text-center relative overflow-hidden"
              >
                {currentStreak >= 7 && (
                  <div className="absolute inset-0 bg-destructive/5" />
                )}
                <div className="relative">
                  <Flame className="w-8 h-8 text-destructive mb-1" />
                  <div className="text-2xl font-display font-bold text-foreground">{currentStreak}</div>
                  <p className="text-[10px] text-muted-foreground">day streak</p>
                </div>
              </motion.div>

              {/* Rank */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24 }}
                className="p-5 rounded-2xl card-premium noise flex flex-col items-center justify-center text-center"
              >
                <Trophy className="w-8 h-8 text-primary mb-1" />
                <div className="text-2xl font-display font-bold text-foreground">#—</div>
                <p className="text-[10px] text-muted-foreground">Unranked</p>
              </motion.div>

              {/* Quick link */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32 }}
              >
                <Link to="/leaderboard" className="block h-full p-5 rounded-2xl gradient-border group flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform">
                  <TrendingUp className="w-6 h-6 text-primary mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-xs font-medium text-foreground">Leaderboard</p>
                  <ArrowRight className="w-3 h-3 text-muted-foreground mt-1 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            </>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current Courses */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-primary" /> {t('dashboard.current_courses')}
                </h3>
                <Link to="/courses" className="text-xs text-primary font-medium hover:text-primary/80 flex items-center gap-1">
                  See all <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {enrolledCourses.map(c => (
                  <CourseCard key={c.id} course={c} progress={c.id === 'solana-fundamentals' ? 40 : 10} />
                ))}
              </div>
            </div>

            {/* Recommended */}
            <div>
              <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                <Compass className="w-4 h-4 text-accent" /> {t('dashboard.recommended')}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {recommendedCourses.map(c => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </div>

            {/* AI Recommender */}
            <AIRecommender
              completedCourses={enrolledCourses.map(c => c.title)}
              currentLevel={profile?.level ?? 1}
              skills={{ Rust: 30, Anchor: 20, Frontend: 60, Security: 10 }}
            />

            {/* Achievements */}
            <div>
              <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-accent" /> {t('dashboard.achievements')}
              </h3>
              <AchievementGrid achievements={MOCK_ACHIEVEMENTS} columns={4} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Streak Calendar */}
            {streak && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="p-5 rounded-2xl card-premium noise">
                <StreakCalendar streakData={streak} weeks={5} />
              </motion.div>
            )}

            {/* Recent Activity */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="p-5 rounded-2xl card-premium noise">
              <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" /> {t('dashboard.recent_activity')}
              </h3>
              <div className="space-y-4">
                {[
                  { text: 'Completed "Accounts Model"', time: '2 hours ago', xp: '+25 XP', color: 'bg-accent' },
                  { text: 'Completed "What is Solana?"', time: '1 day ago', xp: '+20 XP', color: 'bg-primary' },
                  { text: 'Enrolled in Anchor Mastery', time: '2 days ago', xp: '', color: 'bg-primary' },
                  { text: 'Achievement: Week Warrior 🔥', time: '5 days ago', xp: '+50 XP', color: 'bg-destructive' },
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.08 }} className="flex items-start gap-3 group">
                    <div className={`w-1.5 h-1.5 rounded-full ${item.color} mt-2 flex-shrink-0 group-hover:scale-150 transition-transform`} />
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

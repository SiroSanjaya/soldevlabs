import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Flame, Trophy, TrendingUp, BookOpen, Award, Clock } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { CourseCard } from '@/components/CourseCard';
import { useTranslation } from '@/i18n/LanguageContext';
import { learningService } from '@/services/learning-progress';
import { MOCK_COURSES, MOCK_ACHIEVEMENTS, MOCK_USER } from '@/services/mock-data';
import type { StreakData } from '@/services/types';

const fadeUp = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

const Dashboard = () => {
  const { t } = useTranslation();
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(0);
  const [streak, setStreak] = useState<StreakData | null>(null);

  useEffect(() => {
    const load = async () => {
      const [x, l, s] = await Promise.all([
        learningService.getXP('user-1'),
        learningService.getLevel('user-1'),
        learningService.getStreak('user-1'),
      ]);
      setXp(x); setLevel(l); setStreak(s);
    };
    load();
  }, []);

  const nextLevelXP = ((level + 1) ** 2) * 100;
  const currentLevelXP = (level ** 2) * 100;
  const levelProgress = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

  const enrolledCourses = MOCK_COURSES.slice(0, 2);
  const unlockedAchievements = MOCK_ACHIEVEMENTS.filter(a => a.unlockedAt);
  const lockedAchievements = MOCK_ACHIEVEMENTS.filter(a => !a.unlockedAt);

  // Streak calendar
  const today = new Date();
  const last30 = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (29 - i));
    const key = d.toISOString().split('T')[0];
    return { date: d, active: streak?.history[key] || false };
  });

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div {...fadeUp}>
          <h1 className="font-display text-3xl font-bold text-foreground mb-1">{t('dashboard.title')}</h1>
          <p className="text-muted-foreground mb-8">{t('dashboard.welcome')}, {MOCK_USER.displayName} 👋</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: t('dashboard.xp'), value: xp.toLocaleString(), icon: Zap, color: 'text-accent' },
            { label: t('dashboard.level'), value: level.toString(), icon: TrendingUp, color: 'text-primary' },
            { label: t('dashboard.streak'), value: `${streak?.current || 0}🔥`, icon: Flame, color: 'text-destructive' },
            { label: t('dashboard.rank'), value: '#6', icon: Trophy, color: 'text-solana-purple' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-4 rounded-xl border border-border bg-card"
            >
              <div className="flex items-center gap-2 mb-2">
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
              <div className="text-2xl font-display font-bold text-foreground">{stat.value}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Level Progress */}
            <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="p-5 rounded-xl border border-border bg-card">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-foreground">Level {level} → {level + 1}</h3>
                <span className="text-xs text-muted-foreground">{xp - currentLevelXP}/{nextLevelXP - currentLevelXP} XP</span>
              </div>
              <div className="h-3 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(levelProgress, 100)}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full rounded-full bg-solana-gradient"
                />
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

            {/* Achievements */}
            <div>
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-accent" /> {t('dashboard.achievements')}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {unlockedAchievements.map(a => (
                  <div key={a.id} className="p-3 rounded-xl border border-accent/20 bg-accent/5 text-center">
                    <div className="text-2xl mb-1">{a.icon}</div>
                    <div className="text-xs font-medium text-foreground">{a.name}</div>
                    <div className="text-[10px] text-muted-foreground">{a.description}</div>
                  </div>
                ))}
                {lockedAchievements.slice(0, 4).map(a => (
                  <div key={a.id} className="p-3 rounded-xl border border-border bg-card text-center opacity-40">
                    <div className="text-2xl mb-1 grayscale">{a.icon}</div>
                    <div className="text-xs font-medium text-muted-foreground">{a.name}</div>
                    <div className="text-[10px] text-muted-foreground">{a.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Streak Calendar */}
            <div className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Flame className="w-4 h-4 text-destructive" /> Streak
              </h3>
              <div className="grid grid-cols-7 gap-1.5">
                {['M','T','W','T','F','S','S'].map((d, i) => (
                  <div key={i} className="text-[10px] text-muted-foreground text-center">{d}</div>
                ))}
                {/* Offset for alignment */}
                {Array.from({ length: (last30[0]?.date.getDay() + 6) % 7 }, (_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {last30.map((day, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded-sm ${
                      day.active ? 'bg-accent/60' : 'bg-secondary'
                    }`}
                    title={day.date.toLocaleDateString()}
                  />
                ))}
              </div>
              <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                <span>Current: {streak?.current || 0} days</span>
                <span>Longest: {streak?.longest || 0} days</span>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" /> {t('dashboard.recent_activity')}
              </h3>
              <div className="space-y-3">
                {[
                  { text: 'Completed "Accounts Model"', time: '2 hours ago', xp: '+25 XP' },
                  { text: 'Completed "What is Solana?"', time: '1 day ago', xp: '+20 XP' },
                  { text: 'Enrolled in Anchor Mastery', time: '2 days ago', xp: '' },
                  { text: 'Achievement: Week Warrior 🔥', time: '5 days ago', xp: '+50 XP' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{item.text}</p>
                      <div className="flex justify-between">
                        <span className="text-[11px] text-muted-foreground">{item.time}</span>
                        {item.xp && <span className="text-[11px] text-accent">{item.xp}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;

import { motion } from 'framer-motion';
import { Github, Twitter } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { XPProgressBar } from '@/components/gamification/XPProgressBar';
import { LevelBadge } from '@/components/gamification/LevelBadge';
import { AchievementGrid } from '@/components/gamification/AchievementGrid';
import { NFTCredentialGallery } from '@/components/wallet/NFTCredentialGallery';
import { useTranslation } from '@/i18n/LanguageContext';
import { MOCK_USER, MOCK_ACHIEVEMENTS, MOCK_CREDENTIALS, MOCK_COURSES } from '@/services/mock-data';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { t } = useTranslation();
  const user = MOCK_USER;
  const skills = Object.entries(user.skills);
  const maxSkill = Math.max(...skills.map(([, v]) => v));

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start gap-6 mb-8"
        >
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-solana-gradient flex items-center justify-center text-3xl font-bold text-background flex-shrink-0 relative">
              {user.displayName[0]}
              <div className="absolute -bottom-1 -right-1">
                <LevelBadge level={user.level} size="sm" showLabel={false} />
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="font-display text-2xl font-bold text-foreground">{user.displayName}</h1>
              <span className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded-lg">@{user.username}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{user.bio}</p>

            <div className="flex items-center gap-4 mt-3 flex-wrap">
              <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                <span className="text-accent">⚡</span> {user.xp.toLocaleString()} XP
              </span>
              <span className="text-sm text-muted-foreground">Level {user.level}</span>
              <span className="text-sm text-muted-foreground">🔥 {user.streak} day streak</span>
              {user.walletAddress && (
                <span className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded">{user.walletAddress}</span>
              )}
            </div>

            <div className="flex items-center gap-3 mt-3">
              {user.socialLinks?.github && (
                <a href="#" className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                  <Github className="w-4 h-4" />
                </a>
              )}
              {user.socialLinks?.twitter && (
                <a href="#" className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              <Link to="/settings">
                <Button variant="outline" size="sm" className="border-border text-foreground ml-2">{t('profile.edit')}</Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* XP Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 rounded-xl border border-border bg-card mb-6"
        >
          <XPProgressBar currentXP={user.xp} currentLevel={user.level} size="lg" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-xl border border-border bg-card"
            >
              <h3 className="font-semibold text-foreground mb-5">{t('profile.skills')}</h3>
              <div className="space-y-3">
                {skills.map(([name, value], i) => (
                  <div key={name} className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground w-20 flex-shrink-0">{name}</span>
                    <div className="flex-1 h-2.5 rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(value / maxSkill) * 100}%` }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.08 }}
                        className="h-full rounded-full bg-solana-gradient"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-10 text-right font-mono">{value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* NFT Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="font-semibold text-foreground mb-4">{t('profile.credentials')}</h3>
              <NFTCredentialGallery credentials={MOCK_CREDENTIALS} />
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-6 rounded-xl border border-border bg-card"
            >
              <h3 className="font-semibold text-foreground mb-4">{t('profile.achievements')}</h3>
              <AchievementGrid achievements={MOCK_ACHIEVEMENTS} columns={3} />
            </motion.div>

            {/* Completed Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="p-6 rounded-xl border border-border bg-card"
            >
              <h3 className="font-semibold text-foreground mb-4">{t('profile.completed')}</h3>
              <div className="space-y-2">
                {MOCK_COURSES.slice(0, 1).map(c => (
                  <Link key={c.id} to={`/courses/${c.slug}`} className="block p-3 rounded-lg border border-border hover:border-primary/20 transition-all">
                    <p className="text-sm font-medium text-foreground">{c.title}</p>
                    <p className="text-xs text-accent mt-0.5">+{c.xpReward} XP earned</p>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Profile;

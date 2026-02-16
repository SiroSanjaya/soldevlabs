import { motion } from 'framer-motion';
import { Zap, Award, ExternalLink, Github, Twitter } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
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
          <div className="w-20 h-20 rounded-2xl bg-solana-gradient flex items-center justify-center text-3xl font-bold text-background flex-shrink-0">
            {user.displayName[0]}
          </div>
          <div className="flex-1">
            <h1 className="font-display text-2xl font-bold text-foreground">{user.displayName}</h1>
            <p className="text-muted-foreground text-sm">@{user.username}</p>
            <p className="text-sm text-muted-foreground mt-2">{user.bio}</p>
            <div className="flex items-center gap-4 mt-3">
              <span className="flex items-center gap-1 text-sm"><Zap className="w-4 h-4 text-accent" />{user.xp} XP</span>
              <span className="text-sm text-muted-foreground">Level {user.level}</span>
              <span className="text-sm text-muted-foreground">🔥 {user.streak} day streak</span>
              {user.walletAddress && <span className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded">{user.walletAddress}</span>}
            </div>
            <div className="flex gap-2 mt-3">
              {user.socialLinks?.github && (
                <a href="#" className="p-1.5 rounded text-muted-foreground hover:text-foreground"><Github className="w-4 h-4" /></a>
              )}
              {user.socialLinks?.twitter && (
                <a href="#" className="p-1.5 rounded text-muted-foreground hover:text-foreground"><Twitter className="w-4 h-4" /></a>
              )}
            </div>
          </div>
          <Link to="/settings">
            <Button variant="outline" size="sm" className="border-border text-foreground">{t('profile.edit')}</Button>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Skills Radar */}
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-4">{t('profile.skills')}</h3>
              <div className="space-y-3">
                {skills.map(([name, value]) => (
                  <div key={name} className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground w-20">{name}</span>
                    <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(value / maxSkill) * 100}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full rounded-full bg-solana-gradient"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">{value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Credentials */}
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" /> {t('profile.credentials')}
              </h3>
              {MOCK_CREDENTIALS.map(cred => (
                <div key={cred.id} className="flex items-center gap-4 p-3 rounded-lg border border-border bg-secondary/20">
                  <div className="w-12 h-12 rounded-lg bg-solana-gradient flex items-center justify-center text-background text-lg">🎓</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{cred.courseName}</p>
                    <p className="text-xs text-muted-foreground">Level {cred.level} • {cred.track}</p>
                  </div>
                  <Link to={`/certificates/${cred.id}`}>
                    <Button variant="outline" size="sm" className="gap-1 border-border text-foreground">
                      View <ExternalLink className="w-3 h-3" />
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-4">{t('profile.achievements')}</h3>
              <div className="grid grid-cols-3 gap-2">
                {MOCK_ACHIEVEMENTS.filter(a => a.unlockedAt).map(a => (
                  <div key={a.id} className="p-2 rounded-lg bg-accent/5 border border-accent/20 text-center" title={a.description}>
                    <div className="text-xl">{a.icon}</div>
                    <div className="text-[10px] text-foreground mt-1">{a.name}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-4">{t('profile.completed')}</h3>
              <div className="space-y-2">
                {MOCK_COURSES.slice(0, 1).map(c => (
                  <Link key={c.id} to={`/courses/${c.slug}`} className="block p-3 rounded-lg border border-border hover:border-primary/20 transition-colors">
                    <p className="text-sm font-medium text-foreground">{c.title}</p>
                    <p className="text-xs text-muted-foreground">+{c.xpReward} XP</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Profile;

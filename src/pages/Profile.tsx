import { motion } from 'framer-motion';
import { Github, Twitter, Calendar, ExternalLink } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { XPProgressBar } from '@/components/gamification/XPProgressBar';
import { LevelBadge } from '@/components/gamification/LevelBadge';
import { AchievementGrid } from '@/components/gamification/AchievementGrid';
import { NFTCredentialGallery } from '@/components/wallet/NFTCredentialGallery';
import { useTranslation } from '@/i18n/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { MOCK_ACHIEVEMENTS, MOCK_CREDENTIALS, MOCK_COURSES } from '@/services/mock-data';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { t } = useTranslation();
  const { profile } = useAuth();

  const displayName = profile?.display_name || 'Developer';
  const username = profile?.username || 'user';
  const bio = profile?.bio || '';
  const xp = profile?.xp ?? 0;
  const level = profile?.level ?? 1;
  const streak = profile?.streak ?? 0;
  const joinedAt = profile?.joined_at || new Date().toISOString();
  const githubUsername = profile?.github_username;
  const twitterUsername = profile?.twitter_username;
  const walletAddress = profile?.wallet_address;

  // Stub skills — will come from learning service later
  const skills: Record<string, number> = { Rust: 65, Anchor: 45, Frontend: 80, Security: 30, DeFi: 20, NFTs: 55 };
  const skillEntries = Object.entries(skills);
  const maxSkill = Math.max(...skillEntries.map(([, v]) => v));

  return (
    <MainLayout>
      <SEO title="My Profile" description="View your Solana Academy profile, on-chain credentials, achievements, and learning stats." path="/profile" />
      {/* Hero banner */}
      <div className="relative h-40 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient-hero" />
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10 pb-12">
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start gap-5 mb-8"
        >
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 rounded-2xl bg-solana-gradient flex items-center justify-center text-4xl font-bold text-background ring-4 ring-background shadow-xl">
              {displayName[0]?.toUpperCase() || 'D'}
            </div>
            <div className="absolute -bottom-1 -right-1">
              <LevelBadge level={level} size="sm" showLabel={false} />
            </div>
          </div>

          <div className="flex-1 pt-2">
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <h1 className="font-display text-2xl font-bold text-foreground">{displayName}</h1>
              <span className="text-xs font-mono text-muted-foreground bg-secondary px-2.5 py-1 rounded-lg">@{username}</span>
            </div>
            {bio && <p className="text-sm text-muted-foreground mt-1 max-w-lg">{bio}</p>}

            <div className="flex items-center gap-4 mt-3 flex-wrap text-sm">
              <span className="flex items-center gap-1 font-semibold text-foreground">
                <span className="text-accent">⚡</span> {xp.toLocaleString()} XP
              </span>
              <span className="text-muted-foreground">Level {level}</span>
              <span className="text-muted-foreground">🔥 {streak} day streak</span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="w-3.5 h-3.5" /> Joined {new Date(joinedAt).toLocaleDateString('en', { month: 'short', year: 'numeric' })}
              </span>
            </div>

            <div className="flex items-center gap-2 mt-4">
              {githubUsername && (
                <a href={`https://github.com/${githubUsername}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                  <Github className="w-4 h-4" />
                </a>
              )}
              {twitterUsername && (
                <a href={`https://twitter.com/${twitterUsername}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              {walletAddress && (
                <a
                  href={`https://explorer.solana.com/address/${walletAddress}?cluster=devnet`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-mono text-muted-foreground bg-secondary/50 px-2 py-1 rounded-lg flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  {walletAddress.length > 12 ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : walletAddress}
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              )}
              <Link to="/settings" className="ml-auto">
                <Button variant="outline" size="sm" className="border-border text-foreground text-xs">{t('profile.edit')}</Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* XP Progress */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-5 rounded-2xl card-premium noise mb-8">
          <XPProgressBar currentXP={xp} currentLevel={level} size="lg" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-8">
            {/* Skills */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 rounded-2xl card-premium noise">
              <h3 className="font-display font-semibold text-foreground mb-5">{t('profile.skills')}</h3>
              <div className="space-y-3.5">
                {skillEntries.map(([name, value], i) => (
                  <div key={name} className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground w-16 flex-shrink-0 font-medium">{name}</span>
                    <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(value / maxSkill) * 100}%` }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.08 }}
                        className="h-full rounded-full bg-solana-gradient"
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground w-8 text-right font-mono">{value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* NFT Credentials */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h3 className="font-display font-semibold text-foreground mb-4">{t('profile.credentials')}</h3>
              <NFTCredentialGallery credentials={MOCK_CREDENTIALS} />
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="p-6 rounded-2xl card-premium noise">
              <h3 className="font-display font-semibold text-foreground mb-4">{t('profile.achievements')}</h3>
              <AchievementGrid achievements={MOCK_ACHIEVEMENTS} columns={3} />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="p-6 rounded-2xl card-premium noise">
              <h3 className="font-display font-semibold text-foreground mb-4">{t('profile.completed')}</h3>
              <div className="space-y-2">
                {MOCK_COURSES.slice(0, 2).map(c => (
                  <Link key={c.id} to={`/courses/${c.slug}`} className="block p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all group">
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{c.title}</p>
                    <p className="text-[10px] text-accent mt-0.5 font-medium">+{c.xpReward} XP earned</p>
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

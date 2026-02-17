import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Globe, Bell, Wallet, Sun, Moon, Link2, Unlink, CheckCircle2 } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { useTranslation } from '@/i18n/LanguageContext';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { useWallet } from '@solana/wallet-adapter-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { lovable } from '@/integrations/lovable/index';
import { Language } from '@/i18n/translations';

const tabs = [
  { id: 'profile', icon: User, key: 'settings.profile' },
  { id: 'account', icon: Shield, key: 'settings.account' },
  { id: 'preferences', icon: Globe, key: 'settings.preferences' },
  { id: 'privacy', icon: Bell, key: 'settings.privacy' },
];

const Settings = () => {
  const { t, language, setLanguage } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { user, profile, updateProfile, refreshProfile } = useAuth();
  const { publicKey, connected, select, disconnect, wallets } = useWallet();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);

  // Profile form state
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [username, setUsername] = useState('');
  const [github, setGithub] = useState('');
  const [twitter, setTwitter] = useState('');
  const [profilePublic, setProfilePublic] = useState(true);

  // Sync form state with profile
  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name || '');
      setBio(profile.bio || '');
      setUsername(profile.username || '');
      setGithub(profile.github_username || '');
      setTwitter(profile.twitter_username || '');
      setProfilePublic(profile.profile_public);
    }
  }, [profile]);

  // Save wallet address to profile when connected
  useEffect(() => {
    if (connected && publicKey && profile && !profile.wallet_address) {
      updateProfile({
        wallet_address: publicKey.toBase58(),
        wallet_connected: true,
      });
    }
  }, [connected, publicKey, profile]);

  const handleSaveProfile = async () => {
    setSaving(true);
    const { error } = await updateProfile({
      display_name: displayName,
      bio: bio || null,
      username: username || null,
      github_username: github || null,
      twitter_username: twitter || null,
    });
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Profile updated!' });
    }
    setSaving(false);
  };

  const handleConnectWallet = async () => {
    // Select Phantom by default if available
    const phantom = wallets.find(w => w.adapter.name === 'Phantom');
    if (phantom) {
      select(phantom.adapter.name);
    } else if (wallets.length > 0) {
      select(wallets[0].adapter.name);
    }
  };

  const handleDisconnectWallet = async () => {
    await disconnect();
    await updateProfile({ wallet_address: null, wallet_connected: false });
    toast({ title: 'Wallet disconnected' });
  };

  const handleLinkGoogle = async () => {
    const { error } = await lovable.auth.signInWithOAuth('google', {
      redirect_uri: window.location.origin + '/settings',
    });
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const truncateAddress = (addr: string) =>
    addr.length > 12 ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : addr;

  const walletAddress = profile?.wallet_address || (connected && publicKey ? publicKey.toBase58() : null);

  return (
    <MainLayout>
      <SEO title="Settings" description="Manage your Solana Academy account, preferences, connected wallets, and privacy settings." path="/settings" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground mb-8">{t('settings.title')}</h1>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-6">
          {/* Tabs */}
          <div className="sm:w-48 flex sm:flex-col gap-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all text-left ${
                  activeTab === tab.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {t(tab.key)}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'profile' && (
              <div className="space-y-6 p-6 rounded-xl border border-border bg-card">
                <div className="space-y-2">
                  <Label className="text-foreground">Display Name</Label>
                  <Input value={displayName} onChange={e => setDisplayName(e.target.value)} className="bg-background border-border" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Username</Label>
                  <Input value={username} onChange={e => setUsername(e.target.value)} className="bg-background border-border" placeholder="@username" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Bio</Label>
                  <Textarea value={bio} onChange={e => setBio(e.target.value)} className="bg-background border-border min-h-[100px]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">GitHub Username</Label>
                  <Input value={github} onChange={e => setGithub(e.target.value)} className="bg-background border-border" placeholder="github-username" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Twitter / X Username</Label>
                  <Input value={twitter} onChange={e => setTwitter(e.target.value)} className="bg-background border-border" placeholder="@handle" />
                </div>
                <Button onClick={handleSaveProfile} disabled={saving} className="bg-solana-gradient text-background hover:opacity-90">
                  {saving ? 'Saving...' : t('settings.save')}
                </Button>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="space-y-6 p-6 rounded-xl border border-border bg-card">
                {/* Email */}
                <div className="space-y-2">
                  <Label className="text-foreground">Email</Label>
                  <Input value={user?.email || ''} disabled className="bg-secondary/30 border-border text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">Email cannot be changed here</p>
                </div>

                {/* Wallet Connection */}
                <div>
                  <Label className="text-foreground mb-3 block">Solana Wallet</Label>
                  {walletAddress ? (
                    <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-solana-gradient flex items-center justify-center">
                            <Wallet className="w-4 h-4 text-background" />
                          </div>
                          <div>
                            <p className="text-sm font-mono font-medium text-foreground">{truncateAddress(walletAddress)}</p>
                            <p className="text-xs text-muted-foreground">Connected</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent" />
                          <Button variant="ghost" size="sm" onClick={handleDisconnectWallet} className="text-muted-foreground hover:text-destructive">
                            <Unlink className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl border border-dashed border-border bg-secondary/10">
                      <p className="text-sm text-muted-foreground mb-3">
                        Connect your Solana wallet to receive on-chain credentials and XP tokens.
                      </p>
                      <Button onClick={handleConnectWallet} variant="outline" className="gap-2 border-primary/30 text-primary hover:bg-primary/10">
                        <Wallet className="w-4 h-4" /> Connect Wallet
                      </Button>
                    </div>
                  )}
                </div>

                {/* Social Account Linking */}
                <div>
                  <Label className="text-foreground mb-3 block">Linked Accounts</Label>
                  <div className="space-y-3">
                    {/* Google */}
                    <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-secondary/10">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center">
                          <svg className="w-4 h-4" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Google</p>
                          {user?.app_metadata?.providers?.includes('google') ? (
                            <p className="text-xs text-accent">Linked</p>
                          ) : (
                            <p className="text-xs text-muted-foreground">Not linked</p>
                          )}
                        </div>
                      </div>
                      {!user?.app_metadata?.providers?.includes('google') && (
                        <Button variant="outline" size="sm" onClick={handleLinkGoogle} className="gap-1.5 text-xs">
                          <Link2 className="w-3.5 h-3.5" /> Link
                        </Button>
                      )}
                    </div>

                    {/* Apple */}
                    <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-secondary/10">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center">
                          <svg className="w-4 h-4 text-foreground" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Apple</p>
                          {user?.app_metadata?.providers?.includes('apple') ? (
                            <p className="text-xs text-accent">Linked</p>
                          ) : (
                            <p className="text-xs text-muted-foreground">Not linked</p>
                          )}
                        </div>
                      </div>
                      {!user?.app_metadata?.providers?.includes('apple') && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5 text-xs"
                          onClick={async () => {
                            const { error } = await lovable.auth.signInWithOAuth('apple', {
                              redirect_uri: window.location.origin + '/settings',
                            });
                            if (error) {
                              toast({ title: 'Error', description: error.message, variant: 'destructive' });
                            }
                          }}
                        >
                          <Link2 className="w-3.5 h-3.5" /> Link
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-6 p-6 rounded-xl border border-border bg-card">
                <div>
                  <Label className="text-foreground mb-2 block">{t('settings.language')}</Label>
                  <div className="flex gap-2">
                    {(['en', 'pt', 'es'] as Language[]).map(lang => (
                      <button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          language === lang
                            ? 'bg-primary/10 text-primary border border-primary/20'
                            : 'text-muted-foreground hover:text-foreground border border-border'
                        }`}
                      >
                        {lang === 'en' ? 'English' : lang === 'pt' ? 'Português' : 'Español'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Theme</p>
                    <p className="text-xs text-muted-foreground">Switch between dark and light mode</p>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-all"
                  >
                    {theme === 'dark' ? <Moon className="w-4 h-4 text-primary" /> : <Sun className="w-4 h-4 text-accent" />}
                    <span className="text-sm text-foreground capitalize">{theme}</span>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Email Notifications</p>
                    <p className="text-xs text-muted-foreground">Receive updates about new courses</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Streak Reminders</p>
                    <p className="text-xs text-muted-foreground">Daily reminder to keep your streak</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-6 p-6 rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Public Profile</p>
                    <p className="text-xs text-muted-foreground">Show your profile on the leaderboard</p>
                  </div>
                  <Switch
                    checked={profilePublic}
                    onCheckedChange={async (val) => {
                      setProfilePublic(val);
                      await updateProfile({ profile_public: val });
                    }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Show Achievements</p>
                    <p className="text-xs text-muted-foreground">Display achievements on your profile</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="pt-4 border-t border-border">
                  <Button variant="outline" className="border-border text-foreground">Export My Data</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Settings;

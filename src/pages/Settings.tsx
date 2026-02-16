import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Globe, Bell, Wallet, Sun, Moon } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useTranslation } from '@/i18n/LanguageContext';
import { useTheme } from '@/hooks/useTheme';
import { MOCK_USER } from '@/services/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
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
  const [activeTab, setActiveTab] = useState('profile');
  const [displayName, setDisplayName] = useState(MOCK_USER.displayName);
  const [bio, setBio] = useState(MOCK_USER.bio);
  const [username, setUsername] = useState(MOCK_USER.username);
  const [profilePublic, setProfilePublic] = useState(true);

  return (
    <MainLayout>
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
                  <Input value={username} onChange={e => setUsername(e.target.value)} className="bg-background border-border" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Bio</Label>
                  <Textarea value={bio} onChange={e => setBio(e.target.value)} className="bg-background border-border min-h-[100px]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">GitHub</Label>
                  <Input defaultValue={MOCK_USER.socialLinks?.github} className="bg-background border-border" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Twitter</Label>
                  <Input defaultValue={MOCK_USER.socialLinks?.twitter} className="bg-background border-border" />
                </div>
                <Button className="bg-solana-gradient text-background hover:opacity-90">{t('settings.save')}</Button>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="space-y-6 p-6 rounded-xl border border-border bg-card">
                <div className="space-y-2">
                  <Label className="text-foreground">Email</Label>
                  <Input defaultValue="dev@solana.com" className="bg-background border-border" />
                </div>
                <div>
                  <Label className="text-foreground mb-2 block">Connected Wallets</Label>
                  <div className="p-3 rounded-lg border border-border bg-secondary/20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-primary" />
                      <span className="text-sm font-mono text-foreground">{MOCK_USER.walletAddress}</span>
                    </div>
                    <span className="text-xs text-accent">Connected</span>
                  </div>
                </div>
                <Button variant="outline" className="gap-2 border-border text-foreground">
                  <Wallet className="w-4 h-4" /> Connect Another Wallet
                </Button>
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
                  <Switch checked={profilePublic} onCheckedChange={setProfilePublic} />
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

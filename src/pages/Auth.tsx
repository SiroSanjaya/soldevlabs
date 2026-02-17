import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, Zap, BookOpen, Award } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { useAuth } from '@/hooks/useAuth';
import { useTranslation } from '@/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const Auth = () => {
  const { t } = useTranslation();
  const { user, loading, signUp, signIn } = useAuth();
  const { toast } = useToast();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    
    setSubmitting(true);
    const { error } = mode === 'signup'
      ? await signUp(email, password, displayName)
      : await signIn(email, password);

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else if (mode === 'signup') {
      toast({ title: 'Account created!', description: 'Please check your email to verify your account.' });
    }
    setSubmitting(false);
  };

  const benefits = [
    { icon: Zap, text: 'Earn XP & level up', color: 'text-accent' },
    { icon: BookOpen, text: 'Access all courses', color: 'text-primary' },
    { icon: Award, text: 'On-chain credentials', color: 'text-solana-purple' },
  ];

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">
          {/* Left — branding */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:block"
          >
            <div className="mb-8">
              <div className="w-12 h-12 rounded-xl bg-solana-gradient flex items-center justify-center mb-6">
                <span className="text-xl font-bold text-background">S</span>
              </div>
              <h1 className="font-display text-4xl font-bold text-foreground mb-3">
                {mode === 'signup' ? 'Start Your Journey' : 'Welcome Back'}
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {mode === 'signup'
                  ? 'Join thousands of developers mastering Solana development.'
                  : 'Continue building on Solana. Your progress awaits.'}
              </p>
            </div>

            <div className="space-y-4">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary/50 flex items-center justify-center">
                    <b.icon className={`w-5 h-5 ${b.color}`} />
                  </div>
                  <span className="text-sm text-foreground font-medium">{b.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="p-8 rounded-2xl card-premium noise">
              {/* Mode tabs */}
              <div className="flex gap-1 p-1 rounded-xl bg-secondary/50 mb-8">
                {(['login', 'signup'] as const).map(m => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`relative flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      mode === m ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  >
                    {mode === m && (
                      <motion.div layoutId="auth-tab" className="absolute inset-0 bg-card rounded-lg border border-border shadow-sm" />
                    )}
                    <span className="relative z-10">{m === 'login' ? 'Sign In' : 'Sign Up'}</span>
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <AnimatePresence mode="wait">
                  {mode === 'signup' && (
                    <motion.div
                      key="name"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-2"
                    >
                      <Label className="text-foreground text-sm">Display Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          value={displayName}
                          onChange={e => setDisplayName(e.target.value)}
                          placeholder="SolDev"
                          className="pl-10 bg-background border-border"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-2">
                  <Label className="text-foreground text-sm">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="dev@solana.com"
                      required
                      className="pl-10 bg-background border-border"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground text-sm">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      minLength={6}
                      className="pl-10 pr-10 bg-background border-border"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-solana-gradient text-background hover:opacity-90 font-semibold h-11 rounded-xl gap-2"
                >
                  {submitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full"
                    />
                  ) : (
                    <>
                      {mode === 'login' ? 'Sign In' : 'Create Account'}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>

              <p className="text-xs text-muted-foreground text-center mt-6">
                {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="text-primary hover:underline font-medium">
                  {mode === 'login' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Auth;

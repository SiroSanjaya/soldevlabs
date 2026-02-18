import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Award, Flame, Users, BookOpen, Zap, Shield, Star, Mail, ChevronRight, Play } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { CourseCard } from '@/components/course/CourseCard';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { useTranslation } from '@/i18n/LanguageContext';
import { MOCK_COURSES, MOCK_TESTIMONIALS, MOCK_LEARNING_PATHS } from '@/services/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useRef } from 'react';

const stats = [
  { key: 'stats.courses', value: 12, suffix: '+', icon: BookOpen },
  { key: 'stats.learners', value: 5000, suffix: '+', icon: Users, format: 'compact' as const },
  { key: 'stats.xp_earned', value: 1200000, suffix: '', icon: Zap, format: 'compact' as const },
  { key: 'stats.credentials', value: 890, suffix: '+', icon: Award },
];

const features = [
  { key: 'features.interactive', descKey: 'features.interactive_desc', icon: Code, color: 'text-primary', accent: 'bg-primary/10 border-primary/20', glow: 'bg-primary/10' },
  { key: 'features.credentials', descKey: 'features.credentials_desc', icon: Award, color: 'text-accent', accent: 'bg-accent/10 border-accent/20', glow: 'bg-accent/10' },
  { key: 'features.gamification', descKey: 'features.gamification_desc', icon: Flame, color: 'text-destructive', accent: 'bg-destructive/10 border-destructive/20', glow: 'bg-destructive/10' },
  { key: 'features.community', descKey: 'features.community_desc', icon: Shield, color: 'text-accent', accent: 'bg-accent/10 border-accent/20', glow: 'bg-accent/10' },
];

const partnerLogos = [
  { name: 'Solana Foundation', icon: (
    <svg viewBox="0 0 397 312" className="w-5 h-5" fill="currentColor"><path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z"/><path d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z"/><path d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z"/></svg>
  )},
  { name: 'Superteam', icon: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
  )},
  { name: 'Metaplex', icon: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M12 2l10 6v8l-10 6-10-6V8l10-6zm0 2.18L4 9.09v5.82L12 19.82l8-4.91V9.09L12 4.18z"/><path d="M12 8l4 2.5v5L12 18l-4-2.5v-5L12 8z"/></svg>
  )},
  { name: 'Helius', icon: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><circle cx="12" cy="12" r="5"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>
  )},
  { name: 'Dialect', icon: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/></svg>
  )},
  { name: 'Anchor', icon: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" stroke="currentColor" strokeWidth="0.5"><path d="M12 2a3 3 0 00-3 3c0 1.3.84 2.4 2 2.82V11H9.5a.5.5 0 000 1H11v6.18A5.001 5.001 0 017 13H5a7 7 0 0014 0h-2a5.001 5.001 0 01-4 4.9V12h1.5a.5.5 0 000-1H13V7.82A3.001 3.001 0 0012 2zm0 2a1 1 0 110 2 1 1 0 010-2z"/></svg>
  )},
];

const Index = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <MainLayout>
      <SEO
        title="SolDev Labs"
        description="Master Solana development with interactive courses, coding challenges, and on-chain credentials. Learn by building real dApps."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "SolDev Labs",
          description: "Interactive learning platform for Solana developers",
          url: "https://soldevlabs.lovable.app",
        }}
      />

      {/* ═══ HERO ═══ */}
      <section ref={heroRef} className="relative overflow-hidden min-h-[80vh] sm:min-h-[90vh] flex items-center">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[10%] right-[15%] w-[400px] h-[400px] rounded-full bg-primary/12 blur-[120px]"
          />
          <motion.div
            animate={{ x: [0, -30, 0], y: [0, 25, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-accent/8 blur-[140px]"
          />
          <motion.div
            animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
            className="absolute top-[40%] left-[30%] w-64 h-64 rounded-full bg-primary/5 blur-[80px]"
          />
        </div>

        {/* Dot grid */}
        <div className="absolute inset-0 dot-grid opacity-25 pointer-events-none" />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm text-primary font-medium backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Powered by Solana
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] font-bold tracking-tight leading-[1.05] mb-6"
            >
              <span className="text-foreground">Master Solana.</span>
              <br />
              <span className="text-gradient">Earn On-Chain.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link to="/courses">
                <Button size="lg" className="relative bg-solana-gradient text-background hover:opacity-90 px-8 gap-2 font-semibold text-base h-12 rounded-xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="relative">{t('hero.cta_start')}</span> <ArrowRight className="w-4 h-4 relative" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button variant="ghost" size="lg" className="text-muted-foreground hover:text-foreground px-6 gap-2 font-medium text-base h-12">
                  <Play className="w-4 h-4" /> Watch Demo
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap gap-6 sm:gap-8 mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-border/40"
            >
              {stats.map((stat) => (
                <div key={stat.key}>
                  <div className="text-2xl font-display font-bold text-foreground">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} format={stat.format || 'number'} duration={2} />
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t(stat.key)}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Code preview */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotateY: -5 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="hidden lg:block relative"
          >
            {/* Multi-layer glow */}
            <div className="absolute -inset-8 bg-primary/6 rounded-3xl blur-3xl" />
            <div className="absolute -inset-4 bg-accent/4 rounded-3xl blur-2xl" />
            
            <div className="relative rounded-2xl bg-card border border-border/50 overflow-hidden">
              {/* Top shimmer line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-solana-gradient opacity-40" />
              <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
                  className="w-1/3 h-full bg-gradient-to-r from-transparent via-accent/80 to-transparent"
                />
              </div>

              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border/50 bg-secondary/20">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-accent/40" />
                  <div className="w-3 h-3 rounded-full bg-accent/60" />
                </div>
                <span className="text-xs text-muted-foreground font-mono ml-3">counter.rs</span>
                <div className="ml-auto flex gap-1">
                  <div className="px-2 py-0.5 rounded bg-accent/10 text-accent text-[10px] font-mono font-medium">PASS</div>
                </div>
              </div>
              <pre className="p-5 text-sm font-mono overflow-x-auto leading-relaxed">
                <code>
                  <span className="text-primary">use</span> <span className="text-accent">anchor_lang</span>::prelude::*;{'\n\n'}
                  <span className="text-muted-foreground">#[program]</span>{'\n'}
                  <span className="text-primary">pub mod</span> <span className="text-accent">counter</span> {'{\n'}
                  {'  '}<span className="text-primary">pub fn</span> <span className="text-foreground">increment</span>(ctx: Context&lt;Increment&gt;) -&gt; Result&lt;()&gt; {'{\n'}
                  {'    '}ctx.accounts.counter.count += <span className="text-accent">1</span>;{'\n'}
                  {'    '}<span className="text-muted-foreground">msg!("Counter: {}", ctx.accounts.counter.count);</span>{'\n'}
                  {'    '}Ok(()){'\n'}
                  {'  }\n}'}
                </code>
              </pre>
              <div className="px-5 py-3 border-t border-border/50 bg-background/50">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-accent">✓</span>
                  <span className="text-muted-foreground">All tests passed</span>
                  <span className="ml-auto text-accent/60 font-bold">+50 XP</span>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 z-10"
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-destructive/10 rounded-2xl blur-lg" />
                <div className="relative p-3 rounded-xl bg-card border border-border/50 flex items-center gap-3 backdrop-blur-sm">
                  <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center text-lg">🔥</div>
                  <div>
                    <p className="text-xs font-bold text-foreground">12-Day Streak!</p>
                    <p className="text-[10px] text-muted-foreground">Keep it going</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -top-4 -right-4 z-10"
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-accent/10 rounded-2xl blur-lg" />
                <div className="relative p-3 rounded-xl bg-card border border-border/50 flex items-center gap-2 backdrop-blur-sm">
                  <Zap className="w-4 h-4 text-accent" />
                  <span className="text-sm font-mono font-bold text-foreground">2,450 XP</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ PARTNERS ═══ */}
      <section className="border-y border-border/30 bg-card/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8">
            <span className="text-[10px] text-muted-foreground/40 uppercase tracking-[0.2em] font-semibold whitespace-nowrap">Trusted by</span>
            <div className="flex items-center gap-6 sm:gap-10 flex-wrap justify-center">
              {partnerLogos.map((partner, i) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-2 text-muted-foreground/30 hover:text-muted-foreground transition-colors whitespace-nowrap"
                  aria-label={partner.name}
                >
                  <span className="text-lg">{partner.icon}</span>
                  <span className="text-sm font-medium">{partner.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="py-16 sm:py-28 relative overflow-hidden">
        {/* Background orb */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-[120px]"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-primary" /> Why SolDev Labs
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground max-w-2xl leading-tight">{t('features.title')}</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative group"
              >
                {/* Hover glow */}
                <div className={`absolute -inset-px rounded-2xl ${feature.glow} opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500`} />
                <div className="relative p-6 rounded-2xl bg-card border border-border/50 h-full transition-all duration-300 group-hover:border-primary/20 overflow-hidden">
                  {/* Inner gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className={`relative w-11 h-11 rounded-xl ${feature.accent} border flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                    <feature.icon className={`w-5 h-5 ${feature.color}`} />
                  </div>
                  <h3 className="relative font-semibold text-foreground mb-2 text-sm">{t(feature.key)}</h3>
                  <p className="relative text-xs text-muted-foreground leading-relaxed">{t(feature.descKey)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ LEARNING PATHS ═══ */}
      <section className="py-16 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/40 via-transparent to-card/40" />
        <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-px bg-accent" /> Structured Learning
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">Curated Paths</h2>
            </div>
            <Link to="/courses" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1 font-medium transition-colors group">
              View all <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {MOCK_LEARNING_PATHS.map((path, i) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
              >
                <div className="absolute -inset-px rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500" />
                <Link to="/courses" className="block relative">
                  <div className="rounded-2xl bg-card border border-border/50 overflow-hidden p-6 h-full transition-all duration-300 group-hover:border-primary/20">
                    {/* Gradient accent bar */}
                    <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${path.color} opacity-60`} />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative text-3xl mb-4">{path.icon}</div>
                    <h3 className="relative font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{path.name}</h3>
                    <p className="relative text-sm text-muted-foreground mb-4 leading-relaxed">{path.description}</p>
                    <div className="relative flex items-center gap-1 text-xs text-primary font-semibold">
                      {path.courseIds.length} courses <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ COURSES ═══ */}
      <section className="py-16 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 right-[10%] w-[300px] h-[300px] rounded-full bg-accent/[0.04] blur-[100px]"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-3 flex items-center gap-2">
                <span className="w-6 h-px bg-primary" /> Start Building
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">{t('courses.title')}</h2>
            </div>
            <Link to="/courses" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1 font-medium transition-colors group">
              View all <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MOCK_COURSES.map((course, i) => (
              <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-16 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/30 via-transparent to-card/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-accent" /> Social Proof
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">What Developers Say</h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5">
            {MOCK_TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
              >
                <div className="absolute -inset-px rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500" />
                <div className="relative p-6 rounded-2xl bg-card border border-border/50 transition-all duration-300 group-hover:border-primary/20 overflow-hidden">
                  {/* Large quote mark */}
                  <span className="text-5xl font-display text-primary/8 absolute top-4 right-5 leading-none select-none">"</span>
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed relative z-10">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="absolute -inset-0.5 bg-solana-gradient rounded-full opacity-30 blur-sm" />
                      <div className="relative w-9 h-9 rounded-full bg-solana-gradient flex items-center justify-center text-background font-bold text-xs">
                        {testimonial.avatar}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{testimonial.name}</p>
                      <p className="text-[11px] text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-16 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Multi-layer gradient bg */}
            <div className="absolute inset-0 bg-solana-gradient opacity-[0.06]" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.04]" />
            <div className="absolute inset-0 dot-grid opacity-15" />
            {/* Border glow */}
            <div className="absolute inset-0 rounded-3xl border border-primary/10" />

            <div className="relative text-center py-20 px-8">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-4 leading-tight">
                  Ready to build<br />on <span className="text-gradient">Solana</span>?
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto mb-8">
                  Join thousands of developers earning on-chain credentials.
                </p>
                <Link to="/courses">
                  <Button size="lg" className="relative bg-solana-gradient text-background hover:opacity-90 px-10 gap-2 font-semibold rounded-xl h-12 overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative">{t('hero.cta_start')}</span> <ArrowRight className="w-4 h-4 relative" />
                  </Button>
                </Link>

                {/* Newsletter */}
                <div className="max-w-sm mx-auto mt-10">
                  <p className="text-xs text-muted-foreground mb-3">Weekly Solana dev tips & updates</p>
                  {subscribed ? (
                    <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-sm text-accent font-bold">
                      ✓ Subscribed!
                    </motion.p>
                  ) : (
                    <form onSubmit={e => { e.preventDefault(); if (email) setSubscribed(true); }} className="flex gap-2">
                      <Input
                        type="email"
                        placeholder="dev@solana.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="bg-background/50 border-border/40 flex-1 rounded-xl"
                        required
                      />
                      <Button type="submit" variant="outline" className="gap-2 border-border/40 text-foreground rounded-xl hover:bg-primary/5">
                        <Mail className="w-4 h-4" />
                      </Button>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Index;

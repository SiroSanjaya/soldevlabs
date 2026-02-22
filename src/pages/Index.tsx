import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Award, Flame, Users, BookOpen, Zap, Star, Mail, ChevronRight, Play, Terminal, Sparkles, TrendingUp, CheckCircle, Layers, Rocket, GraduationCap, Trophy, Target, GitBranch, Cpu, Wallet, Globe, Shield, Clock, ExternalLink } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { CourseCard } from '@/components/course/CourseCard';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { useTranslation } from '@/i18n/LanguageContext';
import { MOCK_TESTIMONIALS, MOCK_LEARNING_PATHS } from '@/services/mock-data';
import { useCourses } from '@/cms/useCMSContent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useRef } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } }),
};

const stats = [
  { key: 'stats.courses', value: 12, suffix: '+', icon: BookOpen },
  { key: 'stats.learners', value: 5000, suffix: '+', icon: Users, format: 'compact' as const },
  { key: 'stats.xp_earned', value: 1200000, suffix: '', icon: Zap, format: 'compact' as const },
  { key: 'stats.credentials', value: 890, suffix: '+', icon: Award },
];

const howItWorks = [
  { step: '01', title: 'Pick Your Path', desc: 'Choose from curated tracks — Rust, Anchor, Token-2022, or full-stack Solana dApps.', icon: Target },
  { step: '02', title: 'Code & Learn', desc: 'Solve hands-on coding challenges in our browser IDE with instant feedback and tests.', icon: Code },
  { step: '03', title: 'Earn XP & Level Up', desc: 'Gain soulbound XP tokens, maintain streaks, and climb the leaderboard.', icon: TrendingUp },
  { step: '04', title: 'Get Certified On-Chain', desc: 'Mint soulbound NFT credentials on Solana that prove your skills to employers.', icon: Award },
];

const whySolana = [
  { stat: '65,000', label: 'TPS Capacity', icon: Zap },
  { stat: '$0.00025', label: 'Avg Tx Cost', icon: Target },
  { stat: '2,500+', label: 'Monthly Active Devs', icon: Users },
  { stat: '400ms', label: 'Block Time', icon: Clock },
];

const curriculum = [
  { phase: 'Foundation', weeks: '1–2', topics: ['Solana Architecture & Consensus', 'Account Model vs. UTXO', 'Transaction Lifecycle', 'CLI & Local Validator'], icon: BookOpen },
  { phase: 'Smart Contracts', weeks: '3–5', topics: ['Rust for Solana', 'Anchor Framework', 'PDAs & CPIs', 'Token-2022 Extensions'], icon: Code },
  { phase: 'DeFi & NFTs', weeks: '6–7', topics: ['AMM Design Patterns', 'Lending Protocols', 'Metaplex Core NFTs', 'Compressed NFTs'], icon: Layers },
  { phase: 'Production', weeks: '8+', topics: ['Security Auditing', 'Testing & Fuzzing', 'Deployment & Monitoring', 'Indexing with Helius'], icon: Shield },
];

const techStack = [
  { name: 'Rust', icon: Cpu, desc: 'Systems programming' },
  { name: 'Anchor', icon: GitBranch, desc: 'Solana framework' },
  { name: 'Token-2022', icon: Layers, desc: 'Token extensions' },
  { name: 'Metaplex', icon: Wallet, desc: 'NFT standard' },
  { name: 'Web3.js', icon: Code, desc: 'Client SDK' },
  { name: 'React', icon: Zap, desc: 'Frontend dApps' },
];

const platformFeatures = [
  { title: 'Browser-Based IDE', desc: 'Write, compile, and test Rust & TypeScript directly in your browser with Monaco Editor. Full syntax highlighting, autocompletion, and integrated terminal output.', icon: Terminal, span: 'lg:col-span-2' },
  { title: 'Soulbound NFT Credentials', desc: 'Every completed track mints a Metaplex Core NFT to your wallet — non-transferable, on-chain proof of your skills.', icon: Award, span: '' },
  { title: 'XP & Leveling', desc: 'Earn soulbound Token-2022 XP tokens from lessons, challenges, and streaks. Your on-chain reputation score.', icon: Flame, span: '' },
  { title: 'Multi-Language', desc: 'Full interface in English, Portuguese (PT-BR), and Spanish. Built for the LATAM Solana community.', icon: Globe, span: '' },
  { title: 'Open Source & Forkable', desc: 'MIT licensed. Any Superteam chapter can fork, customize, and deploy their own instance.', icon: GitBranch, span: '' },
  { title: 'Community-Driven', desc: 'Discussion forums, peer code review, and a global leaderboard with 5,000+ builders.', icon: Users, span: '' },
];

const ecosystemPartners = ['Solana Foundation', 'Superteam', 'Metaplex', 'Helius', 'Anchor', 'Dialect'];

const Index = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const { data: dbCourses = [] } = useCourses();

  return (
    <MainLayout>
      <SEO
        title="SolDev Labs — The Solana Developer Academy"
        description="Master Solana development with interactive courses, coding challenges, and on-chain credentials. From Rust basics to production DeFi — learn by building real dApps."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "SolDev Labs",
          description: "Interactive learning platform for Solana developers. Powered by Superteam Brazil.",
          url: "https://soldevlabs.lovable.app",
        }}
      />

      {/* ═══════════ HERO ═══════════ */}
      <section ref={heroRef} className="relative overflow-hidden min-h-[92vh] flex items-center">
        {/* Ambient background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 mesh-gradient-hero" />
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/8 blur-[180px]"
          />
          <motion.div
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
            className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/5 blur-[160px]"
          />
          <div className="absolute inset-0 dot-grid opacity-[0.03]" />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
          <div className="grid lg:grid-cols-[1fr_480px] gap-16 items-center">
            {/* Left — Copy */}
            <motion.div initial="hidden" animate="visible" className="space-y-7">
              <motion.div variants={fadeUp} custom={0}>
                <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                  </span>
                  <span className="text-accent">LIVE ON DEVNET</span>
                  <span className="w-px h-3 bg-border/50" />
                  <span className="text-muted-foreground">Powered by Superteam Brazil</span>
                </span>
              </motion.div>

              <motion.h1 variants={fadeUp} custom={1} className="font-display text-[2.75rem] sm:text-6xl lg:text-[4.75rem] font-extrabold tracking-[-0.035em] leading-[0.92]">
                <span className="text-foreground">The Academy</span>
                <br />
                <span className="text-foreground">for </span>
                <span className="text-gradient">Solana</span>
                <br />
                <span className="text-gradient">Builders.</span>
              </motion.h1>

              <motion.p variants={fadeUp} custom={2} className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">
                From Rust fundamentals to production DeFi — master Solana development through 
                interactive challenges, earn soulbound XP tokens, and mint on-chain NFT credentials.
              </motion.p>

              <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-3">
                <Link to="/courses">
                  <Button size="lg" className="relative bg-solana-gradient text-background hover:opacity-90 px-8 gap-2.5 font-bold text-sm h-12 rounded-xl overflow-hidden group shadow-lg shadow-primary/25">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                    <span className="relative">{t('hero.cta_start')}</span>
                    <ArrowRight className="w-4 h-4 relative" />
                  </Button>
                </Link>
                <Link to="/courses">
                  <Button variant="outline" size="lg" className="border-border/40 text-muted-foreground hover:text-foreground px-6 gap-2.5 font-medium text-sm h-12 rounded-xl bg-card/30 backdrop-blur-sm hover:bg-card/60 hover:border-primary/20 transition-all">
                    <Play className="w-4 h-4" /> Watch Demo
                  </Button>
                </Link>
              </motion.div>

              {/* Trust bullets */}
              <motion.div variants={fadeUp} custom={4} className="flex flex-col gap-2">
                {[
                  'Browser IDE — write Rust & deploy without local setup',
                  'Soulbound XP tokens & evolving NFT credentials',
                  'PT-BR, Spanish & English — built for LATAM',
                  'Open-source & forkable by any community',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-muted-foreground/80">
                    <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </motion.div>

              {/* Stats row */}
              <motion.div variants={fadeUp} custom={5} className="flex flex-wrap gap-8 pt-2">
                {stats.map((stat, i) => (
                  <div key={stat.key} className="relative">
                    {i > 0 && <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-px h-8 bg-border/30 hidden sm:block" />}
                    <div className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} format={stat.format || 'number'} duration={2} />
                    </div>
                    <div className="text-[10px] text-muted-foreground/50 mt-0.5 uppercase tracking-[0.2em] font-semibold">{t(stat.key)}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Code terminal mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="hidden lg:block relative"
            >
              <div className="absolute -inset-12 bg-primary/[0.04] rounded-[50px] blur-3xl" />
              
              <div className="relative rounded-2xl overflow-hidden border border-border/30 bg-card shadow-2xl shadow-primary/[0.08]">
                {/* Animated top border */}
                <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
                  <motion.div
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
                    className="w-1/3 h-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"
                  />
                </div>

                {/* Window chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border/30 bg-secondary/20">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-accent/25" />
                    <div className="w-2.5 h-2.5 rounded-full bg-accent/40" />
                  </div>
                  <div className="ml-3 flex gap-1">
                    <div className="px-3 py-1 rounded-md bg-card text-[10px] text-foreground font-mono font-medium border border-border/30">transfer.rs</div>
                    <div className="px-3 py-1 rounded-md text-[10px] text-muted-foreground/40 font-mono">test.ts</div>
                  </div>
                </div>

                {/* Code content */}
                <div className="flex">
                  <div className="px-3 py-5 text-right select-none border-r border-border/15 bg-secondary/10">
                    {Array.from({ length: 12 }, (_, i) => (
                      <div key={i} className="text-[12px] font-mono leading-[1.85] text-muted-foreground/20">{i + 1}</div>
                    ))}
                  </div>
                  <pre className="flex-1 px-4 py-5 text-[12px] font-mono leading-[1.85] overflow-hidden">
                    <code>
                      <span className="text-primary font-semibold">use</span> <span className="text-accent">anchor_lang</span>::prelude::*;{'\n'}
                      {'\n'}
                      <span className="text-muted-foreground/40">#[program]</span>{'\n'}
                      <span className="text-primary font-semibold">pub mod</span> <span className="text-accent">sol_transfer</span> {'{\n'}
                      {'  '}<span className="text-primary font-semibold">pub fn</span> <span className="text-foreground">transfer</span>(ctx, amt: <span className="text-accent">u64</span>) {'{\n'}
                      {'    '}<span className="text-primary">require!</span>(amt {'>'} <span className="text-accent">0</span>, <span className="text-destructive/80">Err</span>::Zero);{'\n'}
                      {'    '}system_program::transfer({'\n'}
                      {'      '}ctx.accounts.into(), amt{'\n'}
                      {'    '})?;{'\n'}
                      {'    '}<span className="text-primary">msg!</span>(<span className="text-accent/60">"Sent {'{}' } lamports"</span>, amt);{'\n'}
                      {'    '}Ok(())  {'\n'}
                      {'  }\n'}
                      {'}'}
                    </code>
                  </pre>
                </div>

                {/* Terminal output */}
                <div className="px-4 py-2.5 border-t border-border/30 bg-secondary/15 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[11px] font-mono text-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" /> 3/3 tests passed
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] font-mono text-primary font-bold">
                    <Sparkles className="w-3 h-3" /> +75 XP
                  </span>
                </div>
              </div>

              {/* Floating streak badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-6 z-10"
              >
                <div className="p-3 rounded-xl bg-card border border-border/30 flex items-center gap-3 shadow-xl backdrop-blur-sm">
                  <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center text-base">🔥</div>
                  <div>
                    <p className="text-xs font-bold text-foreground">12-Day Streak</p>
                    <p className="text-[10px] text-muted-foreground">Keep it going!</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating NFT badge */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute -top-3 -right-4 z-10"
              >
                <div className="p-2.5 rounded-xl bg-card border border-border/30 flex items-center gap-2 shadow-xl backdrop-blur-sm">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Award className="w-3.5 h-3.5 text-accent" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-foreground block">NFT Minted</span>
                    <span className="text-[8px] text-muted-foreground">Anchor Dev ✓</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════ ECOSYSTEM BAR ═══════════ */}
      <section className="border-y border-border/15 bg-card/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-8 overflow-x-auto scrollbar-none">
            <span className="text-[10px] text-muted-foreground/50 uppercase tracking-[0.25em] font-semibold whitespace-nowrap shrink-0">Ecosystem</span>
            <div className="w-px h-3.5 bg-border/30 shrink-0" />
            {ecosystemPartners.map((name) => (
              <span key={name} className="text-xs font-medium text-muted-foreground/40 whitespace-nowrap shrink-0 hover:text-muted-foreground transition-colors">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHY SOLANA ═══════════ */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,hsl(var(--accent)/0.04),transparent_70%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4 inline-flex items-center gap-3">
              <span className="w-8 h-px bg-accent/40" /> Why Solana <span className="w-8 h-px bg-accent/40" />
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-5xl font-bold text-foreground leading-[1.08] mb-4 tracking-[-0.02em]">
              The Fastest Growing<br />L1 Ecosystem
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-sm max-w-xl leading-relaxed">
              Solana processes more transactions than all other chains combined. The demand for skilled developers has never been higher.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {whySolana.map((item, i) => (
              <motion.div key={item.label} initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }} className="group">
                <div className="relative p-6 sm:p-7 rounded-2xl bg-card/40 border border-border/20 text-center transition-all duration-500 group-hover:border-accent/25 group-hover:bg-card/70 h-full">
                  <item.icon className="w-5 h-5 text-accent/70 mx-auto mb-3 group-hover:text-accent transition-colors" />
                  <div className="text-2xl sm:text-3xl font-display font-extrabold text-foreground mb-1 tracking-tight">{item.stat}</div>
                  <p className="text-[11px] text-muted-foreground/70 font-medium">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Value prop callout */}
          <motion.div initial="hidden" whileInView="visible" variants={fadeUp} custom={0} viewport={{ once: true }}>
            <div className="p-6 sm:p-8 rounded-2xl bg-card/50 border border-border/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-accent/40 via-primary/30 to-accent/40" />
              <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-center">
                <div>
                  <h3 className="font-display font-bold text-foreground text-lg mb-2">Solana developers are in high demand</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    With a $77B ecosystem, companies like Jupiter, Marinade, Tensor, and Jito are actively hiring. 
                    Our curriculum is designed by Superteam Brazil to get you job-ready in 8 weeks.
                  </p>
                </div>
                <Link to="/courses">
                  <Button className="bg-solana-gradient text-background hover:opacity-90 gap-2 rounded-xl shadow-lg shadow-primary/15 whitespace-nowrap">
                    Start Learning <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,hsl(var(--primary)/0.04),transparent_70%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4 inline-flex items-center gap-3 mx-auto">
              <span className="w-8 h-px bg-accent/40" /> How It Works <span className="w-8 h-px bg-accent/40" />
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-5xl font-bold text-foreground leading-[1.08] mb-4 tracking-[-0.02em]">
              From Zero to On-Chain<br />in 4 Steps
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-sm max-w-lg mx-auto">
              No local setup needed. Open your browser, pick a course, and start writing Solana programs.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {howItWorks.map((item, i) => (
              <motion.div key={item.step} initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }} className="relative group">
                {i < 3 && <div className="hidden lg:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-border/30 to-transparent z-0 -translate-x-2" />}
                <div className="relative p-6 rounded-2xl bg-card/40 border border-border/20 transition-all duration-500 group-hover:border-primary/20 group-hover:bg-card/70 h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-3xl font-display font-black text-primary/10 leading-none select-none">{item.step}</span>
                    <div className="w-10 h-10 rounded-xl bg-primary/5 border border-border/30 flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-primary/10">
                      <item.icon className={`w-5 h-5 ${i % 2 === 0 ? 'text-primary' : 'text-accent'}`} />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-2 text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PLATFORM FEATURES — Bento Grid ═══════════ */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,hsl(var(--primary)/0.04),transparent_70%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-16 max-w-xl">
            <motion.p variants={fadeUp} custom={0} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-primary/40" /> Platform Features
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-5xl font-bold text-foreground leading-[1.08] mb-4 tracking-[-0.02em]">
              Everything You Need to Ship on Solana
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-sm leading-relaxed">
              A purpose-built learning environment for Solana — not a generic course platform.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {platformFeatures.map((feat, i) => (
              <motion.div key={feat.title} initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }} className={`group ${feat.span}`}>
                <div className="relative rounded-2xl bg-card/40 border border-border/20 overflow-hidden transition-all duration-500 group-hover:border-primary/20 group-hover:bg-card/70 h-full p-6 sm:p-7">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-11 h-11 rounded-xl bg-primary/5 border border-border/30 flex items-center justify-center mb-5 transition-all group-hover:scale-110 group-hover:bg-primary/10">
                    <feat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-2 text-base">{feat.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feat.desc}</p>

                  {/* IDE preview for the big card */}
                  {feat.span && (
                    <div className="relative mt-6 rounded-xl overflow-hidden border border-border/30 bg-background/80">
                      <div className="flex items-center px-3 py-2 border-b border-border/20 bg-secondary/15">
                        <div className="flex gap-1.5 mr-4">
                          <div className="w-2 h-2 rounded-full bg-destructive/40" />
                          <div className="w-2 h-2 rounded-full bg-accent/30" />
                          <div className="w-2 h-2 rounded-full bg-accent/50" />
                        </div>
                        <div className="flex gap-1">
                          <div className="px-2.5 py-0.5 rounded bg-card text-[10px] text-foreground/80 font-mono border border-border/20">counter.rs</div>
                          <div className="px-2.5 py-0.5 text-[10px] text-muted-foreground/30 font-mono">test.ts</div>
                        </div>
                      </div>
                      <pre className="px-4 py-3 text-[11px] font-mono leading-[1.7] text-muted-foreground/80">
                        <code>
                          <span className="text-primary">use</span> <span className="text-accent">anchor_lang</span>::prelude::*;{'\n'}
                          <span className="text-muted-foreground/30">#[program]</span>{'\n'}
                          <span className="text-primary">pub mod</span> <span className="text-accent">counter</span> {'{\n'}
                          {'  '}<span className="text-primary">pub fn</span> increment(ctx) {'{\n'}
                          {'    '}ctx.accounts.counter.count <span className="text-primary">+=</span> <span className="text-accent">1</span>;{'\n'}
                          {'    '}Ok(())  {'\n'}
                          {'  }'}{'\n'}
                          {'}'}
                        </code>
                      </pre>
                      <div className="border-t border-border/20 bg-secondary/10 px-3 py-1.5 text-[10px] font-mono flex items-center justify-between">
                        <span className="text-accent flex items-center gap-1"><CheckCircle className="w-3 h-3" /> All tests passed</span>
                        <span className="text-primary font-bold">+50 XP</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CURRICULUM ═══════════ */}
      <section className="py-24 sm:py-32 relative overflow-hidden border-y border-border/10">
        <div className="absolute inset-0 bg-gradient-to-b from-card/20 via-transparent to-card/20 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4 inline-flex items-center gap-3 mx-auto">
              <span className="w-8 h-px bg-primary/40" /> Curriculum <span className="w-8 h-px bg-primary/40" />
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-5xl font-bold text-foreground leading-[1.08] mb-4 tracking-[-0.02em]">
              8-Week Learning Path
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-sm max-w-xl mx-auto">
              A battle-tested curriculum designed by Superteam Brazil — from Rust basics to deploying production Anchor programs.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {curriculum.map((phase, i) => (
              <motion.div key={phase.phase} initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }} className="group">
                <div className="h-full rounded-2xl bg-card/40 border border-border/20 overflow-hidden transition-all duration-500 group-hover:border-primary/20 group-hover:bg-card/70">
                  <div className="h-1 bg-solana-gradient opacity-30 group-hover:opacity-60 transition-opacity" />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-9 h-9 rounded-lg bg-primary/5 border border-border/30 flex items-center justify-center">
                        <phase.icon className="w-4 h-4 text-primary/70" />
                      </div>
                      <span className="text-[10px] text-muted-foreground/50 font-mono">Weeks {phase.weeks}</span>
                    </div>
                    <h3 className="font-display font-bold text-foreground text-base mb-4">{phase.phase}</h3>
                    <ul className="space-y-2.5">
                      {phase.topics.map((topic, j) => (
                        <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground/70">
                          <ChevronRight className="w-3 h-3 text-primary/50 shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TECH STACK ═══════════ */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.p variants={fadeUp} custom={0} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4 inline-flex items-center gap-3 mx-auto">
              <span className="w-8 h-px bg-primary/40" /> Tech You'll Master <span className="w-8 h-px bg-primary/40" />
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-5xl font-bold text-foreground leading-[1.08] mb-4 tracking-[-0.02em]">
              The Full Solana Stack
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-sm max-w-lg mx-auto">
              Learn the exact tools used by top Solana teams to build production-grade dApps.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {techStack.map((tech, i) => (
              <motion.div key={tech.name} initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }} className="group">
                <div className="relative p-5 rounded-2xl bg-card/40 border border-border/20 text-center transition-all duration-500 group-hover:border-primary/20 group-hover:bg-card/70 group-hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-primary/5 border border-border/30 flex items-center justify-center mx-auto mb-3 transition-all group-hover:bg-primary/10 group-hover:scale-110">
                    <tech.icon className="w-5 h-5 text-primary/70 group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-display font-bold text-foreground text-sm mb-0.5">{tech.name}</h3>
                  <p className="text-[10px] text-muted-foreground/60">{tech.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ LEARNING PATHS ═══════════ */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/15 to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.p variants={fadeUp} custom={0} className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4 flex items-center gap-3">
                <span className="w-8 h-px bg-accent/40" /> Structured Learning
              </motion.p>
              <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-5xl font-bold text-foreground leading-[1.08] mb-3 tracking-[-0.02em]">Curated Paths</motion.h2>
              <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-sm max-w-md">Follow step-by-step tracks designed by Solana experts.</motion.p>
            </motion.div>
            <Link to="/courses" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1.5 font-medium transition-colors group shrink-0">
              View all paths <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {MOCK_LEARNING_PATHS.map((lp, i) => (
              <motion.div key={lp.id} initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }} className="group">
                <Link to="/courses" className="block h-full">
                  <div className="rounded-2xl bg-card/40 border border-border/20 overflow-hidden p-6 sm:p-7 h-full transition-all duration-500 group-hover:border-primary/20 group-hover:bg-card/70 relative">
                    <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${lp.color} opacity-30 group-hover:opacity-70 transition-opacity`} />
                    <div className="text-3xl mb-5">{lp.icon}</div>
                    <h3 className="font-display font-bold text-foreground mb-2.5 text-base group-hover:text-primary transition-colors">{lp.name}</h3>
                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed line-clamp-2">{lp.description}</p>
                    <div className="flex items-center gap-1.5 text-xs text-primary font-semibold">
                      {lp.courseIds.length} courses <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ COURSES FROM DB ═══════════ */}
      {dbCourses.length > 0 && (
        <section className="py-24 sm:py-32 relative overflow-hidden">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4 flex items-center gap-3">
                  <span className="w-8 h-px bg-primary/40" /> Start Building
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground leading-[1.08] mb-3 tracking-[-0.02em]">{t('courses.title')}</h2>
                <p className="text-muted-foreground text-sm max-w-md">Hands-on courses with real-world projects, coding challenges, and quizzes.</p>
              </div>
              <Link to="/courses" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1.5 font-medium transition-colors group shrink-0">
                All courses <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {dbCourses.slice(0, 4).map((course, i) => (
                <motion.div key={course.id} initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }}>
                  <CourseCard course={course} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/15 via-transparent to-card/15 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4 inline-flex items-center gap-3 mx-auto">
              <span className="w-8 h-px bg-accent/40" /> Community <span className="w-8 h-px bg-accent/40" />
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-5xl font-bold text-foreground leading-[1.08] mb-4 tracking-[-0.02em]">
              What Builders Say
            </motion.h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4">
            {MOCK_TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }} className="group">
                <div className="relative p-6 sm:p-7 rounded-2xl bg-card/40 border border-border/20 transition-all duration-500 group-hover:border-primary/15 group-hover:bg-card/60 h-full">
                  <div className="absolute top-0 left-6 w-8 h-px bg-solana-gradient opacity-30" />
                  <div className="flex gap-0.5 mb-5 mt-2">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="w-3 h-3 text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="w-8 h-8 rounded-full bg-solana-gradient flex items-center justify-center text-background font-bold text-[11px] shrink-0">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-[11px] text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FINAL CTA ═══════════ */}
      <section className="py-24 sm:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[2rem] overflow-hidden">
            <div className="absolute inset-0 bg-card/60" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,hsl(var(--primary)/0.08),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_100%_100%,hsl(var(--accent)/0.04),transparent_50%)]" />
            <div className="absolute inset-0 dot-grid opacity-[0.02]" />
            <div className="absolute inset-0 rounded-[2rem] border border-border/20" />

            <div className="relative text-center py-20 sm:py-24 px-6 sm:px-12">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <motion.div variants={fadeUp} custom={0} className="mb-8">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/20 bg-secondary/20 text-[11px] text-muted-foreground font-medium">
                    <Sparkles className="w-3 h-3 text-primary" /> Free to start — no credit card required
                  </span>
                </motion.div>
                <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-5 leading-[1.05] tracking-[-0.03em]">
                  Ready to build on<br /><span className="text-gradient">Solana</span>?
                </motion.h2>
                <motion.p variants={fadeUp} custom={2} className="text-muted-foreground max-w-md mx-auto mb-10 text-sm sm:text-base">
                  Join thousands of developers earning on-chain credentials and shipping real dApps.
                </motion.p>
                <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/courses">
                    <Button size="lg" className="relative bg-solana-gradient text-background hover:opacity-90 px-10 gap-2.5 font-bold rounded-xl h-13 text-sm overflow-hidden group shadow-lg shadow-primary/25">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                      <span className="relative">{t('hero.cta_start')}</span>
                      <ArrowRight className="w-4 h-4 relative" />
                    </Button>
                  </Link>
                  <Link to="/leaderboard">
                    <Button variant="outline" size="lg" className="border-border/30 text-muted-foreground hover:text-foreground px-6 gap-2 font-medium text-sm h-13 rounded-xl bg-card/20 hover:bg-card/50">
                      <Trophy className="w-4 h-4" /> View Leaderboard
                    </Button>
                  </Link>
                </motion.div>

                {/* Newsletter */}
                <motion.div variants={fadeUp} custom={4} className="max-w-sm mx-auto mt-12">
                  <p className="text-xs text-muted-foreground/40 mb-3">Weekly Solana dev tips & ecosystem updates</p>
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
                        className="bg-secondary/20 border-border/20 flex-1 rounded-xl text-sm"
                        required
                      />
                      <Button type="submit" variant="outline" className="gap-2 border-border/20 text-foreground rounded-xl hover:bg-primary/5 px-4">
                        <Mail className="w-4 h-4" />
                      </Button>
                    </form>
                  )}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Index;

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Award, Flame, Users, BookOpen, Zap, Shield } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { CourseCard } from '@/components/CourseCard';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { useTranslation } from '@/i18n/LanguageContext';
import { MOCK_COURSES } from '@/services/mock-data';
import { Button } from '@/components/ui/button';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const stats = [
  { key: 'stats.courses', value: 12, suffix: '+', icon: BookOpen },
  { key: 'stats.learners', value: 5000, suffix: '+', icon: Users, format: 'compact' as const },
  { key: 'stats.xp_earned', value: 1200000, suffix: '', icon: Zap, format: 'compact' as const },
  { key: 'stats.credentials', value: 890, suffix: '+', icon: Award },
];

const features = [
  { key: 'features.interactive', descKey: 'features.interactive_desc', icon: Code, color: 'text-primary' },
  { key: 'features.credentials', descKey: 'features.credentials_desc', icon: Award, color: 'text-accent' },
  { key: 'features.gamification', descKey: 'features.gamification_desc', icon: Flame, color: 'text-solana-purple' },
  { key: 'features.community', descKey: 'features.community_desc', icon: Shield, color: 'text-solana-green' },
];

const Index = () => {
  const { t } = useTranslation();

  return (
    <MainLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-32 sm:pb-32">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-sm text-primary">
                <Zap className="w-3.5 h-3.5" /> Powered by Solana
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              <span className="text-foreground">{t('hero.title').split(' ').slice(0, -1).join(' ')} </span>
              <span className="text-gradient">{t('hero.title').split(' ').pop()}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/courses">
                <Button size="lg" className="bg-solana-gradient text-background hover:opacity-90 px-8 gap-2 font-semibold text-base h-12">
                  {t('hero.cta_start')}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary px-8 font-semibold text-base h-12">
                  {t('hero.cta_explore')}
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Code preview floating element */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-16 max-w-3xl mx-auto"
          >
            <div className="rounded-xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden shadow-2xl shadow-primary/5">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/30">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-accent/40" />
                  <div className="w-3 h-3 rounded-full bg-accent/60" />
                </div>
                <span className="text-xs text-muted-foreground font-mono ml-2">counter.rs</span>
              </div>
              <pre className="p-4 text-sm font-mono overflow-x-auto">
                <code>
                  <span className="text-primary">use</span> <span className="text-accent">anchor_lang</span>::prelude::*;{'\n\n'}
                  <span className="text-muted-foreground">#[program]</span>{'\n'}
                  <span className="text-primary">pub mod</span> <span className="text-accent">counter</span> {'{\n'}
                  {'  '}<span className="text-primary">pub fn</span> <span className="text-foreground">increment</span>(ctx: Context&lt;Increment&gt;) -&gt; Result&lt;()&gt; {'{\n'}
                  {'    '}ctx.accounts.counter.count += <span className="text-accent">1</span>;{'\n'}
                  {'    '}Ok(()){'\n'}
                  {'  }\n}'}
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-3xl font-display font-bold text-foreground">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} format={stat.format || 'number'} duration={2} />
                </div>
                <div className="text-sm text-muted-foreground">{t(stat.key)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              {t('features.title')}
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl border border-border bg-card hover:border-primary/20 transition-all group"
              >
                <feature.icon className={`w-8 h-8 ${feature.color} mb-4`} />
                <h3 className="font-semibold text-foreground mb-2">{t(feature.key)}</h3>
                <p className="text-sm text-muted-foreground">{t(feature.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Preview */}
      <section className="py-20 border-t border-border bg-card/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              {t('courses.title')}
            </h2>
            <Link to="/courses" className="text-sm text-primary hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_COURSES.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-solana-gradient opacity-10" />
            <div className="absolute inset-0 bg-card/80" />
            <div className="relative text-center py-16 sm:py-20 px-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Ready to build on Solana?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Join thousands of developers learning to build the future of decentralized applications.
              </p>
              <Link to="/courses">
                <Button size="lg" className="bg-solana-gradient text-background hover:opacity-90 px-8 gap-2 font-semibold">
                  {t('hero.cta_start')}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Index;

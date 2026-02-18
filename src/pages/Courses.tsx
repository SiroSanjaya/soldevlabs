import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, BookOpen, Sparkles, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { CourseCard } from '@/components/course/CourseCard';
import { EmptyState } from '@/components/ui/empty-state';
import { useTranslation } from '@/i18n/LanguageContext';
import { useCourses, useLearningPaths } from '@/cms/useCMSContent';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';

const filters = ['all', 'beginner', 'intermediate', 'advanced'] as const;

const Courses = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { data: learningPaths = [], isLoading: pathsLoading } = useLearningPaths();

  const filtered = useMemo(() => {
    return courses.filter(c => {
      const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
      const matchesFilter = filter === 'all' || c.difficulty === filter;
      return matchesSearch && matchesFilter;
    });
  }, [courses, search, filter]);

  const featuredCourse = filtered[0];
  const restCourses = filtered.slice(1);

  return (
    <MainLayout>
      <SEO title="Course Catalog" description="Browse interactive Solana development courses. Filter by difficulty, topic, and duration. Start learning today." path="/courses" />

      {/* Hero header */}
      <div className="relative overflow-hidden">
        {/* Animated orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ x: [0, 25, 0], y: [0, -15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-10 right-[20%] w-64 h-64 rounded-full bg-primary/10 blur-[100px]"
          />
          <motion.div
            animate={{ x: [0, -20, 0], y: [0, 10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute top-10 left-[10%] w-72 h-72 rounded-full bg-accent/6 blur-[100px]"
          />
        </div>

        <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-2 flex items-center gap-2">
              <span className="w-6 h-px bg-primary" /> Course Catalog
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">{t('courses.title')}</h1>
            <p className="text-muted-foreground max-w-lg">Explore learning paths from fundamentals to advanced DeFi.</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Learning Paths */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-10">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-[0.15em] mb-4 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-primary" /> Learning Paths
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {pathsLoading ? Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 rounded-xl" />
            )) : learningPaths.map((path, i) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                whileHover={{ y: -3, scale: 1.01 }}
                className="relative group"
              >
                <div className="absolute -inset-px rounded-xl bg-primary/5 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500" />
                <div className="relative p-4 rounded-xl border border-border/50 bg-card hover:border-primary/20 transition-all cursor-pointer overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${path.color} flex items-center justify-center text-lg flex-shrink-0`}>
                      {path.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{path.name}</h3>
                      <p className="text-xs text-muted-foreground truncate">{path.courseIds.length} courses</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Search & Filters */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              placeholder={t('courses.search')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 bg-card border-border/50 focus:border-primary/30 rounded-xl"
            />
          </div>
          <div className="flex gap-2">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  filter === f
                    ? 'bg-primary/10 text-primary border border-primary/20 shadow-sm shadow-primary/5'
                    : 'text-muted-foreground hover:text-foreground hover:bg-card border border-transparent hover:border-border/50'
                }`}
              >
                {t(`courses.${f}`)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Course Grid — editorial layout with featured */}
        {coursesLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-56 rounded-2xl" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-64 rounded-2xl" />
              ))}
            </div>
          </div>
        ) : filtered.length > 0 ? (
          <div className="space-y-8">
            {/* Featured course — large card */}
            {featuredCourse && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-3.5 h-3.5 text-accent" />
                  <span className="text-xs font-semibold text-accent uppercase tracking-[0.15em]">Featured</span>
                </div>
                <CourseCard course={featuredCourse} featured />
              </motion.div>
            )}

            {/* Rest of courses */}
            {restCourses.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {restCourses.map((course, i) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <CourseCard course={course} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <EmptyState type="search" message="No courses found matching your criteria. Try adjusting your search or filters." />
        )}
      </div>
    </MainLayout>
  );
};

export default Courses;

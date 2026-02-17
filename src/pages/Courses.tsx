import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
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

  return (
    <MainLayout>
      <SEO title="Course Catalog" description="Browse interactive Solana development courses. Filter by difficulty, topic, and duration. Start learning today." path="/courses" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">{t('courses.title')}</h1>
          <p className="text-muted-foreground mb-8">Explore learning paths from fundamentals to advanced DeFi.</p>
        </motion.div>

        {/* Learning Paths */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-10">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Learning Paths</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {pathsLoading ? Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 rounded-xl" />
            )) : learningPaths.map((path, i) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                whileHover={{ y: -2 }}
                className="p-4 rounded-xl border border-border bg-card hover:border-primary/20 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${path.color} flex items-center justify-center text-lg flex-shrink-0`}>
                    {path.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{path.name}</h3>
                    <p className="text-xs text-muted-foreground truncate">{path.courseIds.length} courses</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t('courses.search')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 bg-card border-border"
            />
          </div>
          <div className="flex gap-2">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === f
                    ? 'bg-primary/10 text-primary border border-primary/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary border border-transparent'
                }`}
              >
                {t(`courses.${f}`)}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        {coursesLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((course, i) => (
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
        ) : (
          <EmptyState type="search" message="No courses found matching your criteria. Try adjusting your search or filters." />
        )}
      </div>
    </MainLayout>
  );
};

export default Courses;

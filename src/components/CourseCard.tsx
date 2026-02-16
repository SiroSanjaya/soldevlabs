import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Clock, BookOpen } from 'lucide-react';
import { Course } from '@/services/types';
import { useTranslation } from '@/i18n/LanguageContext';
import { Badge } from '@/components/ui/badge';

interface CourseCardProps {
  course: Course;
  progress?: number;
}

const difficultyColors = {
  beginner: 'bg-accent/15 text-accent border-accent/20',
  intermediate: 'bg-primary/15 text-primary border-primary/20',
  advanced: 'bg-destructive/15 text-destructive border-destructive/20',
};

export function CourseCard({ course, progress }: CourseCardProps) {
  const { t } = useTranslation();
  const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group"
    >
      <Link to={`/courses/${course.slug}`}>
        <div className="h-full rounded-xl border border-border bg-card overflow-hidden transition-all group-hover:border-primary/30 group-hover:shadow-lg group-hover:shadow-primary/5">
          {/* Thumbnail */}
          <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
            <div className="absolute top-3 left-3">
              <Badge className={`text-xs ${difficultyColors[course.difficulty]}`}>
                {t(`courses.${course.difficulty}`)}
              </Badge>
            </div>
            <div className="absolute bottom-3 right-3 text-xs font-mono text-muted-foreground bg-card/80 px-2 py-1 rounded">
              +{course.xpReward} XP
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            <div>
              <p className="text-xs text-primary font-medium mb-1">{course.track}</p>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {course.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{course.shortDescription}</p>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{totalLessons} {t('courses.lessons')}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.enrolledCount.toLocaleString()}</span>
            </div>

            {/* Progress bar */}
            {progress !== undefined && progress > 0 && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-primary font-medium">{Math.round(progress)}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full bg-solana-gradient"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

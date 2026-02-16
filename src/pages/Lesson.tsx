import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, CheckCircle2, Lightbulb, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useTranslation } from '@/i18n/LanguageContext';
import { MOCK_COURSES } from '@/services/mock-data';
import { Button } from '@/components/ui/button';

const Lesson = () => {
  const { slug, lessonId } = useParams();
  const { t } = useTranslation();
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [showModules, setShowModules] = useState(false);

  const course = useMemo(() => MOCK_COURSES.find(c => c.slug === slug), [slug]);
  const allLessons = useMemo(() => course?.modules.flatMap(m => m.lessons) || [], [course]);
  const lessonIndex = useMemo(() => allLessons.findIndex(l => l.id === lessonId), [allLessons, lessonId]);
  const lesson = allLessons[lessonIndex];
  const prevLesson = allLessons[lessonIndex - 1];
  const nextLesson = allLessons[lessonIndex + 1];

  useState(() => {
    if (lesson?.challenge?.starterCode) setCode(lesson.challenge.starterCode);
  });

  if (!course || !lesson) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground">Lesson not found.</p>
        </div>
      </MainLayout>
    );
  }

  const handleRun = () => {
    setRunning(true);
    setOutput('');
    setTimeout(() => {
      setOutput('✓ All test cases passed!\n\nOutput:\n' + (lesson.challenge?.expectedOutput || 'Success'));
      setRunning(false);
      setCompleted(true);
    }, 1500);
  };

  const isChallenge = lesson.type === 'challenge';

  return (
    <MainLayout hideFooter>
      <div className="h-[calc(100vh-4rem)] flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-card/50">
          <div className="flex items-center gap-3">
            <Link to={`/courses/${slug}`} className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="text-sm font-medium text-foreground">{lesson.title}</span>
            <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">+{lesson.xpReward} XP</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowModules(!showModules)} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
              {lessonIndex + 1}/{allLessons.length} {showModules ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {/* Module dropdown */}
        {showModules && (
          <div className="absolute top-28 right-4 z-40 w-72 bg-card border border-border rounded-xl shadow-lg max-h-80 overflow-y-auto">
            {course.modules.map(mod => (
              <div key={mod.id}>
                <div className="px-3 py-2 text-xs font-semibold text-muted-foreground bg-secondary/30">{mod.title}</div>
                {mod.lessons.map(l => (
                  <Link
                    key={l.id}
                    to={`/courses/${slug}/lessons/${l.id}`}
                    onClick={() => setShowModules(false)}
                    className={`block px-3 py-2 text-sm hover:bg-secondary/50 ${l.id === lessonId ? 'text-primary bg-primary/5' : 'text-foreground'}`}
                  >
                    {l.title}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Main content */}
        <div className={`flex-1 flex ${isChallenge ? 'flex-col lg:flex-row' : ''} overflow-hidden`}>
          {/* Content panel */}
          <div className={`${isChallenge ? 'lg:w-1/2' : 'max-w-4xl mx-auto w-full'} overflow-y-auto p-6`}>
            <div className="prose prose-invert max-w-none">
              {lesson.content.split('\n').map((line, i) => {
                if (line.startsWith('# ')) return <h1 key={i} className="font-display text-2xl font-bold text-foreground mb-4">{line.slice(2)}</h1>;
                if (line.startsWith('## ')) return <h2 key={i} className="font-display text-xl font-bold text-foreground mt-6 mb-3">{line.slice(3)}</h2>;
                if (line.startsWith('```')) return null;
                if (line.startsWith('- **')) {
                  const parts = line.slice(2).split('**');
                  return <li key={i} className="text-muted-foreground mb-1"><strong className="text-foreground">{parts[1]}</strong>{parts[2]}</li>;
                }
                if (line.trim() === '') return <br key={i} />;
                return <p key={i} className="text-muted-foreground mb-2">{line}</p>;
              })}
            </div>

            {isChallenge && (
              <div className="mt-6 space-y-3">
                <button onClick={() => setShowHint(!showHint)} className="flex items-center gap-2 text-sm text-accent hover:underline">
                  <Lightbulb className="w-4 h-4" /> {t('lesson.hint')}
                </button>
                {showHint && <div className="p-3 rounded-lg bg-accent/5 border border-accent/20 text-sm text-muted-foreground">Think about how the instruction data is structured and what accounts you need to pass.</div>}
                <button onClick={() => setShowSolution(!showSolution)} className="flex items-center gap-2 text-sm text-primary hover:underline">
                  <Eye className="w-4 h-4" /> {t('lesson.solution')}
                </button>
                {showSolution && <pre className="p-3 rounded-lg bg-secondary text-xs font-mono text-foreground overflow-x-auto">{lesson.challenge?.starterCode}</pre>}
              </div>
            )}

            {!isChallenge && (
              <div className="mt-8">
                <Button onClick={() => setCompleted(true)} className={`gap-2 ${completed ? 'bg-accent text-accent-foreground' : 'bg-solana-gradient text-background'}`}>
                  {completed ? <><CheckCircle2 className="w-4 h-4" /> Completed</> : t('lesson.complete')}
                </Button>
              </div>
            )}
          </div>

          {/* Code editor panel */}
          {isChallenge && (
            <div className="lg:w-1/2 flex flex-col border-l border-border">
              {/* Editor */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-secondary/20">
                  <span className="text-xs font-mono text-muted-foreground">
                    {lesson.challenge?.language === 'rust' ? 'main.rs' : 'solution.ts'}
                  </span>
                  <Button size="sm" onClick={handleRun} disabled={running} className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                    <Play className="w-3 h-3" /> {running ? 'Running...' : t('lesson.run')}
                  </Button>
                </div>
                <textarea
                  value={code}
                  onChange={e => setCode(e.target.value)}
                  className="flex-1 w-full bg-background p-4 font-mono text-sm text-foreground resize-none focus:outline-none"
                  spellCheck={false}
                  placeholder="Write your code here..."
                />
              </div>

              {/* Output */}
              <div className="h-48 border-t border-border">
                <div className="px-4 py-2 border-b border-border bg-secondary/20">
                  <span className="text-xs font-mono text-muted-foreground">{t('lesson.output')}</span>
                </div>
                <div className="p-4 font-mono text-sm overflow-y-auto h-full">
                  {output ? (
                    <pre className={completed ? 'text-accent' : 'text-destructive'}>{output}</pre>
                  ) : (
                    <span className="text-muted-foreground/50">Run your code to see output...</span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom nav */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-card/50">
          {prevLesson ? (
            <Link to={`/courses/${slug}/lessons/${prevLesson.id}`}>
              <Button variant="outline" size="sm" className="gap-2 border-border text-foreground">
                <ArrowLeft className="w-3 h-3" /> {t('lesson.previous')}
              </Button>
            </Link>
          ) : <div />}
          {nextLesson ? (
            <Link to={`/courses/${slug}/lessons/${nextLesson.id}`}>
              <Button size="sm" className="gap-2 bg-solana-gradient text-background">
                {t('lesson.next')} <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          ) : (
            <Link to={`/courses/${slug}`}>
              <Button size="sm" className="gap-2 bg-accent text-accent-foreground">
                <CheckCircle2 className="w-3 h-3" /> Complete Course
              </Button>
            </Link>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default Lesson;

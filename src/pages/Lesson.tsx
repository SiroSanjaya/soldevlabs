import { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, CheckCircle2, Lightbulb, Eye, ChevronDown, ChevronUp, Terminal, FileCode, Zap } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { CodeEditor } from '@/components/editor/CodeEditor';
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
  const [activeTab, setActiveTab] = useState<'output' | 'tests'>('output');

  const course = useMemo(() => MOCK_COURSES.find(c => c.slug === slug), [slug]);
  const allLessons = useMemo(() => course?.modules.flatMap(m => m.lessons) || [], [course]);
  const lessonIndex = useMemo(() => allLessons.findIndex(l => l.id === lessonId), [allLessons, lessonId]);
  const lesson = allLessons[lessonIndex];
  const prevLesson = allLessons[lessonIndex - 1];
  const nextLesson = allLessons[lessonIndex + 1];

  useEffect(() => {
    if (lesson?.challenge?.starterCode) {
      setCode(lesson.challenge.starterCode);
    }
    setOutput('');
    setCompleted(false);
    setShowHint(false);
    setShowSolution(false);
  }, [lessonId, lesson]);

  if (!course || !lesson) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground">Lesson not found.</p>
          <Link to="/courses" className="text-primary hover:underline mt-4 inline-block">Back to courses</Link>
        </div>
      </MainLayout>
    );
  }

  const handleRun = () => {
    setRunning(true);
    setOutput('');
    setTimeout(() => {
      const success = Math.random() > 0.2; // 80% success for demo
      if (success) {
        setOutput(`✅ All test cases passed!\n\n📋 Output:\n${lesson.challenge?.expectedOutput || 'Success'}\n\n⚡ +${lesson.xpReward} XP earned!`);
        setCompleted(true);
      } else {
        setOutput(`❌ Test case failed:\n\n  Expected: ${lesson.challenge?.expectedOutput}\n  Received: undefined\n\n💡 Hint: Check your function return value.`);
      }
      setRunning(false);
    }, 2000);
  };

  const isChallenge = lesson.type === 'challenge';

  return (
    <MainLayout hideFooter>
      <div className="h-[calc(100vh-4rem)] flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-card/80 backdrop-blur-sm">
          <div className="flex items-center gap-3 min-w-0">
            <Link to={`/courses/${slug}`} className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2 min-w-0">
              {isChallenge ? <FileCode className="w-4 h-4 text-primary flex-shrink-0" /> : null}
              <span className="text-sm font-medium text-foreground truncate">{lesson.title}</span>
            </div>
            <span className="flex items-center gap-1 text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full flex-shrink-0">
              <Zap className="w-3 h-3" /> +{lesson.xpReward} XP
            </span>
          </div>
          <button
            onClick={() => setShowModules(!showModules)}
            className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-secondary transition-all"
          >
            {lessonIndex + 1}/{allLessons.length}
            {showModules ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>

        {/* Module dropdown */}
        {showModules && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-[7.5rem] right-4 z-40 w-80 bg-card border border-border rounded-xl shadow-xl max-h-80 overflow-y-auto"
          >
            {course.modules.map(mod => (
              <div key={mod.id}>
                <div className="px-4 py-2 text-xs font-semibold text-muted-foreground bg-secondary/30 sticky top-0">{mod.title}</div>
                {mod.lessons.map(l => (
                  <Link
                    key={l.id}
                    to={`/courses/${slug}/lessons/${l.id}`}
                    onClick={() => setShowModules(false)}
                    className={`flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-secondary/50 transition-colors ${
                      l.id === lessonId ? 'text-primary bg-primary/5' : 'text-foreground'
                    }`}
                  >
                    {l.type === 'challenge' ? <FileCode className="w-3.5 h-3.5 text-primary flex-shrink-0" /> : <div className="w-3.5" />}
                    <span className="truncate">{l.title}</span>
                    <span className="text-[10px] text-muted-foreground ml-auto">+{l.xpReward}</span>
                  </Link>
                ))}
              </div>
            ))}
          </motion.div>
        )}

        {/* Main content */}
        <div className={`flex-1 flex ${isChallenge ? 'flex-col lg:flex-row' : ''} overflow-hidden`}>
          {/* Content panel */}
          <div className={`${isChallenge ? 'lg:w-[45%]' : 'max-w-4xl mx-auto w-full'} overflow-y-auto`}>
            <div className="p-6">
              <div className="prose prose-invert max-w-none">
                {lesson.content.split('\n').map((line, i) => {
                  if (line.startsWith('# ')) return <h1 key={i} className="font-display text-2xl font-bold text-foreground mb-4">{line.slice(2)}</h1>;
                  if (line.startsWith('## ')) return <h2 key={i} className="font-display text-xl font-semibold text-foreground mt-6 mb-3">{line.slice(3)}</h2>;
                  if (line.startsWith('```')) return null;
                  if (line.startsWith('- **')) {
                    const parts = line.slice(2).split('**');
                    return <li key={i} className="text-muted-foreground mb-1.5"><strong className="text-foreground">{parts[1]}</strong>{parts[2]}</li>;
                  }
                  if (line.trim() === '') return <br key={i} />;
                  return <p key={i} className="text-muted-foreground mb-2 leading-relaxed">{line}</p>;
                })}
              </div>

              {isChallenge && lesson.challenge && (
                <div className="mt-6 space-y-3 border-t border-border pt-4">
                  <h3 className="text-sm font-semibold text-foreground">Challenge</h3>
                  <p className="text-sm text-muted-foreground">{lesson.challenge.instructions}</p>

                  {/* Test cases */}
                  {lesson.challenge.testCases.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-muted-foreground">{t('lesson.tests')}:</p>
                      {lesson.challenge.testCases.map((tc, i) => (
                        <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/30 text-xs">
                          {completed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                          ) : (
                            <div className="w-3.5 h-3.5 rounded-full border border-muted-foreground/30 flex-shrink-0" />
                          )}
                          <span className="text-foreground">{tc.name}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button onClick={() => setShowHint(!showHint)} className="flex items-center gap-1.5 text-xs text-accent hover:underline">
                      <Lightbulb className="w-3.5 h-3.5" /> {t('lesson.hint')}
                    </button>
                    <button onClick={() => setShowSolution(!showSolution)} className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                      <Eye className="w-3.5 h-3.5" /> {t('lesson.solution')}
                    </button>
                  </div>
                  {showHint && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="p-3 rounded-lg bg-accent/5 border border-accent/20 text-sm text-muted-foreground">
                      Think about how the instruction data is structured and what accounts you need to pass.
                    </motion.div>
                  )}
                  {showSolution && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                      <pre className="p-3 rounded-lg bg-secondary text-xs font-mono text-foreground overflow-x-auto">{lesson.challenge.starterCode}</pre>
                    </motion.div>
                  )}
                </div>
              )}

              {!isChallenge && (
                <div className="mt-8">
                  <Button
                    onClick={() => setCompleted(true)}
                    className={`gap-2 ${completed ? 'bg-accent text-accent-foreground' : 'bg-solana-gradient text-background hover:opacity-90'}`}
                  >
                    {completed ? <><CheckCircle2 className="w-4 h-4" /> Completed +{lesson.xpReward} XP</> : t('lesson.complete')}
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Code editor panel */}
          {isChallenge && (
            <div className="lg:w-[55%] flex flex-col border-l border-border">
              {/* Editor header */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-card/50">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-destructive/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-accent/30" />
                    <div className="w-2.5 h-2.5 rounded-full bg-accent/50" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground ml-1">
                    {lesson.challenge?.language === 'rust' ? 'solution.rs' : 'solution.ts'}
                  </span>
                </div>
                <Button
                  size="sm"
                  onClick={handleRun}
                  disabled={running}
                  className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90 font-medium"
                >
                  {running ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-3.5 h-3.5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  {running ? 'Running...' : t('lesson.run')}
                </Button>
              </div>

              {/* Monaco Editor */}
              <div className="flex-1 min-h-0">
                <CodeEditor
                  value={code}
                  onChange={setCode}
                  language={lesson.challenge?.language || 'typescript'}
                />
              </div>

              {/* Output panel */}
              <div className="h-44 border-t border-border flex flex-col">
                <div className="flex items-center gap-1 px-2 border-b border-border bg-card/30">
                  {(['output', 'tests'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-2 text-xs font-medium transition-colors border-b-2 -mb-px ${
                        activeTab === tab
                          ? 'text-foreground border-primary'
                          : 'text-muted-foreground border-transparent hover:text-foreground'
                      }`}
                    >
                      {tab === 'output' ? <span className="flex items-center gap-1"><Terminal className="w-3 h-3" /> Output</span> : t('lesson.tests')}
                    </button>
                  ))}
                </div>
                <div className="flex-1 p-3 font-mono text-sm overflow-y-auto bg-background">
                  {output ? (
                    <pre className={`whitespace-pre-wrap ${completed ? 'text-accent' : 'text-destructive'}`}>{output}</pre>
                  ) : (
                    <span className="text-muted-foreground/40 text-xs">Run your code to see output...</span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom nav */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-card/80 backdrop-blur-sm">
          {prevLesson ? (
            <Link to={`/courses/${slug}/lessons/${prevLesson.id}`}>
              <Button variant="outline" size="sm" className="gap-2 border-border text-foreground">
                <ArrowLeft className="w-3 h-3" /> {t('lesson.previous')}
              </Button>
            </Link>
          ) : <div />}

          {completed && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2 text-sm text-accent">
              <CheckCircle2 className="w-4 h-4" /> +{lesson.xpReward} XP
            </motion.div>
          )}

          {nextLesson ? (
            <Link to={`/courses/${slug}/lessons/${nextLesson.id}`}>
              <Button size="sm" className="gap-2 bg-solana-gradient text-background hover:opacity-90">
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

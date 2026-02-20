import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, TrendingUp, BarChart3, Settings2, Plus, Eye, Edit, Trash2, Search, Globe, Lock, RefreshCw } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { CourseForm } from '@/components/admin/CourseForm';
import { MOCK_LEADERBOARD } from '@/services/mock-data';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const PremiumCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className="relative group/card">
    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-primary/20 via-border/30 to-border/10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
    <div className={`relative rounded-2xl card-premium noise ${className}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      {children}
    </div>
  </div>
);

const statCards = [
  { label: 'Total Users', value: '5,247', change: '+12%', icon: Users, color: 'text-primary' },
  { label: 'Active Courses', value: '12', change: '+3', icon: BookOpen, color: 'text-accent' },
  { label: 'Completion Rate', value: '68%', change: '+5%', icon: TrendingUp, color: 'text-solana-purple' },
  { label: 'XP Distributed', value: '1.2M', change: '+18%', icon: BarChart3, color: 'text-accent' },
];

const recentActivity = [
  { user: 'CryptoMaster', action: 'completed', target: 'Solana Fundamentals', time: '2m ago' },
  { user: 'RustLord', action: 'enrolled in', target: 'Anchor Framework Mastery', time: '5m ago' },
  { user: 'Web3Noob', action: 'earned badge', target: 'First Steps', time: '12m ago' },
  { user: 'DeFiBuilder', action: 'completed', target: 'DeFi on Solana', time: '18m ago' },
  { user: 'SolanaQueen', action: 'reached level', target: '8', time: '25m ago' },
];

interface DBCourse {
  id: string;
  slug: string;
  title: string;
  description: string;
  short_description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  xp_reward: number;
  thumbnail: string;
  track: string;
  tags: string[];
  enrolled_count: number;
  instructor_name: string;
  instructor_avatar: string;
  instructor_bio: string;
  published: boolean;
  created_at: string;
}

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'users'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any | null>(null);
  const [courses, setCourses] = useState<DBCourse[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(false);

  const tabs = [
    { id: 'overview' as const, label: 'Overview', icon: BarChart3 },
    { id: 'courses' as const, label: 'Courses', icon: BookOpen },
    { id: 'users' as const, label: 'Users', icon: Users },
  ];

  const fetchCourses = useCallback(async () => {
    setLoadingCourses(true);
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      toast.error('Failed to fetch courses');
    } else {
      setCourses((data as DBCourse[]) || []);
    }
    setLoadingCourses(false);
  }, []);

  useEffect(() => {
    if (activeTab === 'courses') fetchCourses();
  }, [activeTab, fetchCourses]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this course and all its modules/lessons?')) return;
    const { error } = await supabase.from('courses').delete().eq('id', id);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Course deleted');
      fetchCourses();
    }
  };

  const handleTogglePublish = async (course: DBCourse) => {
    const { error } = await supabase
      .from('courses')
      .update({ published: !course.published })
      .eq('id', course.id);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success(course.published ? 'Course unpublished' : 'Course published!');
      fetchCourses();
    }
  };

  const handleEdit = async (course: DBCourse) => {
    // Fetch modules + lessons for this course
    const { data: mods } = await supabase
      .from('course_modules')
      .select('*, lessons(*, lesson_test_cases(*))')
      .eq('course_id', course.id)
      .order('sort_order');

    const modules = (mods || []).map((m: any) => ({
      id: m.id,
      title: m.title,
      expanded: true,
      lessons: (m.lessons || []).sort((a: any, b: any) => a.sort_order - b.sort_order).map((l: any) => ({
        id: l.id,
        title: l.title,
        type: l.type,
        content: l.content,
        xp_reward: l.xp_reward,
        challenge_instructions: l.challenge_instructions || '',
        challenge_starter_code: l.challenge_starter_code || '',
        challenge_expected_output: l.challenge_expected_output || '',
        challenge_language: l.challenge_language || 'typescript',
        test_cases: (l.lesson_test_cases || []).sort((a: any, b: any) => a.sort_order - b.sort_order).map((tc: any) => ({
          name: tc.name, input: tc.input, expected: tc.expected,
        })),
      })),
    }));

    setEditingCourse({
      id: course.id,
      slug: course.slug,
      title: course.title,
      description: course.description,
      short_description: course.short_description,
      difficulty: course.difficulty,
      duration: course.duration,
      xp_reward: course.xp_reward,
      thumbnail: course.thumbnail,
      track: course.track,
      tags: course.tags.join(', '),
      instructor_name: course.instructor_name,
      instructor_bio: course.instructor_bio,
      published: course.published,
      modules: modules.length > 0 ? modules : [{ title: '', lessons: [], expanded: true }],
    });
    setShowForm(true);
  };

  const filteredCourses = courses.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.track.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {showForm && (
        <CourseForm
          initial={editingCourse}
          onClose={() => { setShowForm(false); setEditingCourse(null); }}
          onSaved={() => { setShowForm(false); setEditingCourse(null); fetchCourses(); }}
        />
      )}

      <MainLayout>
        <SEO title="Admin Dashboard" description="Manage courses, users, and analytics for SolDev Labs." path="/admin" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-px w-8 bg-gradient-to-r from-primary to-transparent" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">Admin</span>
                </div>
                <h1 className="font-display text-3xl font-bold text-foreground">Dashboard</h1>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-xl border-border/50 gap-2">
                  <Settings2 className="w-4 h-4" /> Settings
                </Button>
                <Button
                  onClick={() => { setEditingCourse(null); setShowForm(true); setActiveTab('courses'); }}
                  className="bg-solana-gradient text-background hover:opacity-90 rounded-xl gap-2"
                >
                  <Plus className="w-4 h-4" /> New Course
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-1 rounded-xl bg-secondary/30 border border-border/20 mb-8 w-fit">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div layoutId="admin-tab" className="absolute inset-0 bg-card rounded-lg border border-border/50 shadow-sm" />
                  )}
                  <tab.icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {statCards.map((stat, i) => (
                    <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <PremiumCard className="p-5">
                        <div className="flex items-center justify-between mb-3">
                          <stat.icon className={`w-5 h-5 ${stat.color}`} />
                          <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">{stat.change}</span>
                        </div>
                        <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                        <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                      </PremiumCard>
                    </motion.div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  <PremiumCard className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Enrollment Trends</h3>
                    <div className="h-48 flex items-end gap-2">
                      {[35, 50, 45, 70, 60, 80, 75, 90, 85, 95, 88, 100].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: i * 0.05, duration: 0.5 }}
                          className="flex-1 rounded-t-md bg-gradient-to-t from-primary/60 to-primary/20"
                        />
                      ))}
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
                      <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                      <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                    </div>
                  </PremiumCard>

                  <PremiumCard className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                      {recentActivity.map((a, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm">
                          <div className="w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center text-xs font-bold text-foreground">
                            {a.user[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="font-medium text-foreground">{a.user}</span>
                            <span className="text-muted-foreground"> {a.action} </span>
                            <span className="font-medium text-primary">{a.target}</span>
                          </div>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">{a.time}</span>
                        </div>
                      ))}
                    </div>
                  </PremiumCard>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="pl-10 bg-background/50 border-border/50 rounded-xl"
                    />
                  </div>
                  <button
                    onClick={fetchCourses}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    title="Refresh"
                  >
                    <RefreshCw className={`w-4 h-4 ${loadingCourses ? 'animate-spin' : ''}`} />
                  </button>
                  <Button
                    onClick={() => { setEditingCourse(null); setShowForm(true); }}
                    className="bg-solana-gradient text-background hover:opacity-90 rounded-xl gap-2"
                  >
                    <Plus className="w-4 h-4" /> New Course
                  </Button>
                </div>

                <PremiumCard className="overflow-hidden">
                  {loadingCourses ? (
                    <div className="flex items-center justify-center py-16">
                      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    </div>
                  ) : filteredCourses.length === 0 ? (
                    <div className="text-center py-16">
                      <BookOpen className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
                      <p className="text-muted-foreground text-sm">No courses yet.</p>
                      <button
                        onClick={() => setShowForm(true)}
                        className="text-primary text-sm hover:underline mt-2"
                      >
                        Create your first course →
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border/30">
                            <th className="text-left text-xs font-medium text-muted-foreground p-4">Course</th>
                            <th className="text-left text-xs font-medium text-muted-foreground p-4">Difficulty</th>
                            <th className="text-left text-xs font-medium text-muted-foreground p-4">XP</th>
                            <th className="text-left text-xs font-medium text-muted-foreground p-4">Status</th>
                            <th className="text-right text-xs font-medium text-muted-foreground p-4">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCourses.map(course => (
                            <tr key={course.id} className="border-b border-border/10 hover:bg-secondary/5 transition-colors">
                              <td className="p-4">
                                <div>
                                  <p className="text-sm font-medium text-foreground">{course.title}</p>
                                  <p className="text-xs text-muted-foreground">{course.track || '—'}</p>
                                </div>
                              </td>
                              <td className="p-4">
                                <Badge variant="secondary" className="text-xs capitalize">{course.difficulty}</Badge>
                              </td>
                              <td className="p-4 text-sm text-accent font-medium">+{course.xp_reward}</td>
                              <td className="p-4">
                                <button
                                  onClick={() => handleTogglePublish(course)}
                                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full transition-colors ${
                                    course.published
                                      ? 'bg-accent/10 text-accent hover:bg-accent/20'
                                      : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                                  }`}
                                >
                                  {course.published
                                    ? <><Globe className="w-3 h-3" /> Published</>
                                    : <><Lock className="w-3 h-3" /> Draft</>
                                  }
                                </button>
                              </td>
                              <td className="p-4">
                                <div className="flex justify-end gap-1">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => window.open(`/courses/${course.slug}`, '_blank')}
                                    title="Preview"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => handleEdit(course)}
                                    title="Edit"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive"
                                    onClick={() => handleDelete(course.id)}
                                    title="Delete"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </PremiumCard>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="space-y-6">
                <div className="relative max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="pl-10 bg-background/50 border-border/50 rounded-xl"
                  />
                </div>

                <PremiumCard className="overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border/30">
                          <th className="text-left text-xs font-medium text-muted-foreground p-4">User</th>
                          <th className="text-left text-xs font-medium text-muted-foreground p-4">Level</th>
                          <th className="text-left text-xs font-medium text-muted-foreground p-4">XP</th>
                          <th className="text-left text-xs font-medium text-muted-foreground p-4">Streak</th>
                          <th className="text-right text-xs font-medium text-muted-foreground p-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MOCK_LEADERBOARD.filter(u => u.user.displayName.toLowerCase().includes(searchQuery.toLowerCase())).map(entry => (
                          <tr key={entry.user.id} className="border-b border-border/10 hover:bg-secondary/5 transition-colors">
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center text-xs font-bold text-foreground">
                                  {entry.user.displayName[0]}
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-foreground">{entry.user.displayName}</p>
                                  <p className="text-xs text-muted-foreground">@{entry.user.username}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-4 text-sm text-foreground">{entry.level}</td>
                            <td className="p-4 text-sm text-accent font-medium">{entry.xp.toLocaleString()}</td>
                            <td className="p-4 text-sm text-foreground">🔥 {entry.streak}</td>
                            <td className="p-4">
                              <div className="flex justify-end gap-1">
                                <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="w-4 h-4" /></Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="w-4 h-4" /></Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </PremiumCard>
              </div>
            )}
          </motion.div>
        </div>
      </MainLayout>
    </>
  );
};

export default AdminDashboard;

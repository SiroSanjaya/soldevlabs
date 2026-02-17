import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Search, ThumbsUp, MessageCircle, Eye, Pin, CheckCircle, Clock, Filter, Plus, TrendingUp, HelpCircle, Lightbulb, Bug, ChevronUp, ChevronDown, User, Award } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

type Category = 'all' | 'general' | 'help' | 'showcase' | 'bugs';
type SortBy = 'latest' | 'popular' | 'unanswered';

interface Thread {
  id: string;
  title: string;
  body: string;
  author: { name: string; avatar?: string; level: number; xp: number };
  category: Exclude<Category, 'all'>;
  tags: string[];
  votes: number;
  replies: number;
  views: number;
  pinned?: boolean;
  solved?: boolean;
  createdAt: string;
  lastActivity: string;
}

const CATEGORIES: { key: Category; label: string; icon: typeof MessageSquare; color: string }[] = [
  { key: 'all', label: 'All Topics', icon: MessageSquare, color: 'text-foreground' },
  { key: 'general', label: 'General', icon: MessageCircle, color: 'text-primary' },
  { key: 'help', label: 'Q&A / Help', icon: HelpCircle, color: 'text-accent' },
  { key: 'showcase', label: 'Showcase', icon: Lightbulb, color: 'text-solana-purple' },
  { key: 'bugs', label: 'Bug Reports', icon: Bug, color: 'text-destructive' },
];

const MOCK_THREADS: Thread[] = [
  {
    id: '1', title: 'How to implement CPI in Anchor?', body: 'I\'m trying to make a cross-program invocation from my Anchor program to the Token program. What\'s the best pattern for this?',
    author: { name: 'solanaDev42', level: 8, xp: 6400 }, category: 'help', tags: ['Anchor', 'CPI', 'Rust'],
    votes: 24, replies: 12, views: 342, solved: true, createdAt: '2h ago', lastActivity: '30m ago',
  },
  {
    id: '2', title: '📢 Welcome to SolDev Labs Community!', body: 'This is the official community forum. Share your projects, ask questions, and help fellow developers.',
    author: { name: 'SolDev Team', level: 50, xp: 99999 }, category: 'general', tags: ['Announcement'],
    votes: 89, replies: 34, views: 1205, pinned: true, createdAt: '3d ago', lastActivity: '1h ago',
  },
  {
    id: '3', title: 'Built a DEX aggregator — feedback welcome!', body: 'Just finished my capstone project: a DEX aggregator that finds the best swap routes across Raydium, Orca, and Jupiter.',
    author: { name: 'rustLover', level: 12, xp: 14400 }, category: 'showcase', tags: ['DeFi', 'Project', 'TypeScript'],
    votes: 45, replies: 18, views: 567, createdAt: '1d ago', lastActivity: '4h ago',
  },
  {
    id: '4', title: 'Token-2022 NonTransferable mint not working', body: 'Getting an error when trying to create a NonTransferable token mint. The instruction seems correct but the transaction fails.',
    author: { name: 'web3noob', level: 3, xp: 900 }, category: 'bugs', tags: ['Token-2022', 'SPL'],
    votes: 7, replies: 3, views: 89, createdAt: '5h ago', lastActivity: '2h ago',
  },
  {
    id: '5', title: 'Best practices for PDA derivation?', body: 'What seeds should I use for PDA derivation in a marketplace program? Looking for patterns that scale well.',
    author: { name: 'anchorPro', level: 15, xp: 22500 }, category: 'help', tags: ['PDA', 'Architecture', 'Anchor'],
    votes: 31, replies: 9, views: 423, solved: true, createdAt: '12h ago', lastActivity: '1h ago',
  },
  {
    id: '6', title: 'Metaplex Core vs Token Metadata — which to use?', body: 'Starting a new NFT project and wondering whether to use Metaplex Core or the legacy Token Metadata standard.',
    author: { name: 'nftBuilder', level: 6, xp: 3600 }, category: 'general', tags: ['Metaplex', 'NFT'],
    votes: 19, replies: 14, views: 298, createdAt: '1d ago', lastActivity: '6h ago',
  },
  {
    id: '7', title: 'My on-chain game — Solana Battleships', body: 'Check out my fully on-chain battleship game built with Anchor. All game state lives on-chain with commit-reveal pattern.',
    author: { name: 'gameDevSol', level: 10, xp: 10000 }, category: 'showcase', tags: ['Gaming', 'Anchor', 'On-chain'],
    votes: 62, replies: 27, views: 891, createdAt: '2d ago', lastActivity: '3h ago',
  },
  {
    id: '8', title: 'How do I read account data in frontend?', body: 'New to Solana development. How do I deserialize account data from an Anchor program in my React frontend?',
    author: { name: 'newbie_dev', level: 1, xp: 100 }, category: 'help', tags: ['Frontend', 'React', 'Beginner'],
    votes: 5, replies: 0, views: 34, createdAt: '1h ago', lastActivity: '1h ago',
  },
];

const PremiumCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className="relative group/card">
    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-primary/20 via-border/30 to-border/10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
    <div className={`relative rounded-2xl card-premium noise ${className}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      {children}
    </div>
  </div>
);

const LevelBadgeInline = ({ level }: { level: number }) => {
  const color = level >= 20 ? 'from-yellow-500 to-amber-400' : level >= 10 ? 'from-solana-purple to-pink-500' : level >= 5 ? 'from-primary to-accent' : 'from-muted-foreground to-muted-foreground';
  return (
    <span className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-gradient-to-r ${color} text-white`}>
      <Award className="w-2.5 h-2.5" /> {level}
    </span>
  );
};

const Community = () => {
  const [category, setCategory] = useState<Category>('all');
  const [sortBy, setSortBy] = useState<SortBy>('latest');
  const [search, setSearch] = useState('');

  const filtered = MOCK_THREADS
    .filter(t => category === 'all' || t.category === category)
    .filter(t => !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      if (sortBy === 'popular') return b.votes - a.votes;
      if (sortBy === 'unanswered') return a.replies - b.replies;
      return 0;
    });

  const stats = { threads: 1247, members: 3891, answers: 5632, online: 142 };

  return (
    <MainLayout>
      <SEO title="Community — SolDev Labs" description="Join the SolDev Labs community. Ask questions, share projects, and connect with Solana developers." path="/community" />

      <div className="relative min-h-screen">
        {/* BG */}
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <h1 className="font-display text-4xl font-bold text-foreground mb-2">
                  Community <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Forum</span>
                </h1>
                <p className="text-muted-foreground">Ask questions, share knowledge, and connect with Solana builders.</p>
              </div>
              <Button className="gap-2 bg-solana-gradient text-background hover:opacity-90 font-semibold self-start sm:self-auto">
                <Plus className="w-4 h-4" /> New Thread
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[
              { label: 'Threads', value: stats.threads.toLocaleString(), icon: MessageSquare },
              { label: 'Members', value: stats.members.toLocaleString(), icon: User },
              { label: 'Answers', value: stats.answers.toLocaleString(), icon: CheckCircle },
              { label: 'Online Now', value: stats.online.toString(), icon: TrendingUp },
            ].map(s => (
              <PremiumCard key={s.label} className="p-4 text-center">
                <s.icon className="w-4 h-4 text-primary mx-auto mb-1" />
                <p className="text-xl font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </PremiumCard>
            ))}
          </motion.div>

          {/* Filters */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col md:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search threads, tags..."
                className="pl-10 bg-background/50 border-border/50 rounded-xl"
              />
            </div>
            <Tabs value={sortBy} onValueChange={v => setSortBy(v as SortBy)}>
              <TabsList className="bg-secondary/30 border border-border/20 rounded-xl">
                <TabsTrigger value="latest" className="text-xs rounded-lg">Latest</TabsTrigger>
                <TabsTrigger value="popular" className="text-xs rounded-lg">Popular</TabsTrigger>
                <TabsTrigger value="unanswered" className="text-xs rounded-lg">Unanswered</TabsTrigger>
              </TabsList>
            </Tabs>
          </motion.div>

          <div className="grid lg:grid-cols-[200px_1fr] gap-6">
            {/* Sidebar categories */}
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} className="hidden lg:block space-y-1">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setCategory(cat.key)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    category === cat.key ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                  }`}
                >
                  <cat.icon className={`w-4 h-4 ${category === cat.key ? 'text-primary' : cat.color}`} />
                  {cat.label}
                </button>
              ))}

              {/* Popular tags */}
              <div className="pt-6">
                <p className="text-xs font-semibold text-muted-foreground mb-3 px-3">POPULAR TAGS</p>
                <div className="flex flex-wrap gap-1.5 px-3">
                  {['Anchor', 'Rust', 'Token-2022', 'DeFi', 'NFT', 'CPI', 'PDA', 'Frontend'].map(tag => (
                    <Badge key={tag} variant="secondary" className="text-[10px] cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Mobile categories */}
            <div className="lg:hidden flex gap-1.5 overflow-x-auto pb-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setCategory(cat.key)}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    category === cat.key ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground bg-secondary/30 border border-border/20'
                  }`}
                >
                  <cat.icon className="w-3 h-3" />
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Thread list */}
            <div className="space-y-2">
              <AnimatePresence mode="popLayout">
                {filtered.map((thread, i) => (
                  <motion.div
                    key={thread.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <PremiumCard className="p-4 sm:p-5 cursor-pointer hover:border-primary/20 transition-all">
                      <div className="flex gap-3 sm:gap-4">
                        {/* Votes */}
                        <div className="hidden sm:flex flex-col items-center gap-0.5 min-w-[40px]">
                          <button className="p-0.5 text-muted-foreground hover:text-primary transition-colors">
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-bold text-foreground">{thread.votes}</span>
                          <button className="p-0.5 text-muted-foreground hover:text-destructive transition-colors">
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start gap-2 mb-1.5">
                            {thread.pinned && <Pin className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />}
                            {thread.solved && <CheckCircle className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />}
                            <h3 className="font-semibold text-foreground text-sm leading-snug hover:text-primary transition-colors line-clamp-1">
                              {thread.title}
                            </h3>
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-1 mb-2">{thread.body}</p>

                          <div className="flex flex-wrap items-center gap-2">
                            <div className="flex items-center gap-1.5">
                              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                                <User className="w-3 h-3 text-foreground" />
                              </div>
                              <span className="text-xs text-muted-foreground">{thread.author.name}</span>
                              <LevelBadgeInline level={thread.author.level} />
                            </div>

                            <span className="text-border">·</span>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {thread.createdAt}
                            </span>

                            <div className="hidden sm:flex items-center gap-3 ml-auto text-xs text-muted-foreground">
                              <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {thread.replies}</span>
                              <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {thread.views}</span>
                              <span className="sm:hidden flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {thread.votes}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 mt-2">
                            {thread.tags.map(tag => (
                              <Badge key={tag} variant="secondary" className="text-[10px]">{tag}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </PremiumCard>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filtered.length === 0 && (
                <div className="text-center py-16">
                  <MessageSquare className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="text-muted-foreground">No threads found. Try a different filter or start a new discussion!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Community;

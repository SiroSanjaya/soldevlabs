import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import logoImg from '@/assets/logo.png';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative border-t border-border/50 overflow-hidden" role="contentinfo">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-background to-background pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-primary/[0.03] blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top section — brand + newsletter */}
        <div className="grid md:grid-cols-2 gap-12 mb-14">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img src={logoImg} alt="SolDev Labs" className="w-8 h-8 rounded-lg" />
              <span className="font-display font-bold text-foreground text-base">SolDev Labs</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mb-6">
              The ultimate learning platform for Solana developers. Built by Superteam Brazil.
            </p>
            <div className="flex gap-2">
              <a href="https://github.com/solana-labs" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all border border-transparent hover:border-border/50">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com/SuperteamBR" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all border border-transparent hover:border-border/50">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Newsletter — more prominent */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold text-foreground mb-1">Stay in the loop</p>
            <p className="text-xs text-muted-foreground mb-4">Weekly Solana dev tips, course releases & ecosystem news.</p>
            {subscribed ? (
              <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-sm text-accent font-bold">
                ✓ You're subscribed!
              </motion.p>
            ) : (
              <form onSubmit={e => { e.preventDefault(); if (email) setSubscribed(true); }} className="flex gap-2">
                <Input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} className="bg-card border-border/50 text-sm h-10 rounded-xl flex-1 max-w-xs" required />
                <Button type="submit" className="bg-solana-gradient text-background hover:opacity-90 h-10 px-5 rounded-xl font-semibold gap-1.5">
                  Subscribe <Mail className="w-3.5 h-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mb-14">
          <div>
            <h4 className="text-xs font-semibold text-foreground mb-4">Platform</h4>
            <div className="space-y-2.5">
              <Link to="/courses" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                Courses <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link to="/leaderboard" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                Leaderboard <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link to="/dashboard" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                Dashboard <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-foreground mb-4">Resources</h4>
            <div className="space-y-2.5">
              <a href="https://solana.com/docs" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                Solana Docs <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="https://www.anchor-lang.com/" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                Anchor <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="https://solanacookbook.com/" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                Cookbook <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-foreground mb-4">Community</h4>
            <div className="space-y-2.5">
              <a href="https://discord.gg/solana" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                Discord <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="https://twitter.com/SuperteamBR" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                Twitter <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="https://github.com/solana-labs" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                GitHub <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/60">© 2026 SolDev Labs by Superteam Brazil. Open source under MIT License.</p>
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-muted-foreground/40">Built on</span>
            <span className="text-xs font-bold text-gradient">Solana</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-solana-gradient flex items-center justify-center">
                <span className="text-sm font-bold text-background">S</span>
              </div>
              <span className="font-display font-bold text-foreground">Solana Academy</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              The ultimate learning platform for Solana developers. Built by Superteam Brazil.
            </p>
            <div className="flex gap-3 mb-6">
              <a href="#" className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-xs font-medium text-foreground mb-2">Subscribe to updates</p>
              {subscribed ? (
                <p className="text-xs text-accent">✓ Subscribed!</p>
              ) : (
                <form onSubmit={e => { e.preventDefault(); if (email) setSubscribed(true); }} className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="dev@solana.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="bg-background border-border text-sm h-9 max-w-[200px]"
                    required
                  />
                  <Button type="submit" size="sm" variant="outline" className="border-border text-foreground h-9">
                    <Mail className="w-3.5 h-3.5" />
                  </Button>
                </form>
              )}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">Platform</h4>
            <div className="space-y-2">
              <Link to="/courses" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Courses</Link>
              <Link to="/leaderboard" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
              <Link to="/dashboard" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">Resources</h4>
            <div className="space-y-2">
              <a href="https://solana.com/docs" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Solana Docs</a>
              <a href="https://www.anchor-lang.com/" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Anchor</a>
              <a href="https://solanacookbook.com/" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Cookbook</a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">Community</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Discord</a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Twitter</a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">GitHub</a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">© 2025 Solana Academy by Superteam Brazil. Open source under MIT License.</p>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { Github, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-solana-gradient flex items-center justify-center">
                <span className="text-sm font-bold text-background">S</span>
              </div>
              <span className="font-display font-bold text-foreground">Solana Academy</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              The ultimate learning platform for Solana developers. Built by Superteam Brazil.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                <Twitter className="w-4 h-4" />
              </a>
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

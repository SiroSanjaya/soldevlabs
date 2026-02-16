import { motion } from 'framer-motion';
import { ExternalLink, Shield, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Credential } from '@/services/types';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';

interface NFTCredentialGalleryProps {
  credentials: Credential[];
}

const trackGradients: Record<string, string> = {
  'Solana Core': 'from-primary via-primary/80 to-accent',
  'DeFi': 'from-accent via-accent/80 to-primary',
  'NFT & Gaming': 'from-destructive via-primary to-accent',
};

export function NFTCredentialGallery({ credentials }: NFTCredentialGalleryProps) {
  if (credentials.length === 0) {
    return <EmptyState type="credentials" />;
  }

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {credentials.map((cred, i) => {
        const gradient = trackGradients[cred.track] || 'from-primary to-accent';
        return (
          <motion.div
            key={cred.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group relative rounded-xl border border-border bg-card overflow-hidden"
          >
            {/* Gradient header with NFT visual */}
            <div className={`h-28 bg-gradient-to-br ${gradient} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-card/40" />
              {/* Animated pattern overlay */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, hsl(var(--accent) / 0.3) 0%, transparent 50%)',
                }} />
              </div>
              {/* NFT Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 flex items-center justify-center shadow-xl"
                  animate={{ rotate: [0, 3, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                >
                  <Sparkles className="w-7 h-7 text-primary" />
                </motion.div>
              </div>
              {/* Level badge */}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-card/80 backdrop-blur-sm text-xs font-bold text-foreground border border-border/30">
                Level {cred.level}
              </div>
              {/* Verified badge */}
              {cred.verified && (
                <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-accent/20 backdrop-blur-sm text-xs text-accent font-medium">
                  <Shield className="w-3 h-3" /> Verified
                </div>
              )}
              {/* Evolving indicator */}
              <div className="absolute bottom-3 left-3 right-3">
                <div className="h-1 rounded-full bg-card/30 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-accent/60"
                    initial={{ width: '0%' }}
                    animate={{ width: `${Math.min(cred.level * 33, 100)}%` }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                  />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              <div>
                <h4 className="font-semibold text-foreground text-sm">{cred.courseName}</h4>
                <p className="text-xs text-primary font-medium">{cred.track}</p>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  {new Date(cred.issuedAt).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="font-mono text-muted-foreground bg-secondary px-1.5 py-0.5 rounded text-[10px]">
                  {cred.mintAddress}
                </span>
              </div>

              <div className="flex gap-2">
                <Link to={`/certificates/${cred.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs border-border text-foreground hover:border-primary/30">
                    View Certificate <ExternalLink className="w-3 h-3" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

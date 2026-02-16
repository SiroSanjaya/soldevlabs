import { motion } from 'framer-motion';
import { ExternalLink, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Credential } from '@/services/types';
import { Button } from '@/components/ui/button';

interface NFTCredentialGalleryProps {
  credentials: Credential[];
}

export function NFTCredentialGallery({ credentials }: NFTCredentialGalleryProps) {
  if (credentials.length === 0) {
    return (
      <div className="p-8 rounded-xl border border-dashed border-border text-center">
        <div className="text-3xl mb-3">🎓</div>
        <p className="text-sm text-muted-foreground">No credentials earned yet.</p>
        <p className="text-xs text-muted-foreground mt-1">Complete courses to earn evolving NFT credentials.</p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {credentials.map((cred, i) => (
        <motion.div
          key={cred.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -4 }}
          className="group relative rounded-xl border border-border bg-card overflow-hidden"
        >
          {/* Gradient header */}
          <div className="h-24 bg-solana-gradient relative">
            <div className="absolute inset-0 bg-card/60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-5xl"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              >
                🎓
              </motion.div>
            </div>
            {/* Level badge */}
            <div className="absolute top-3 right-3 px-2 py-1 rounded bg-card/80 backdrop-blur-sm text-xs font-semibold text-foreground">
              Level {cred.level}
            </div>
            {/* Verified badge */}
            {cred.verified && (
              <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded bg-accent/20 backdrop-blur-sm text-xs text-accent">
                <Shield className="w-3 h-3" /> Verified
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            <div>
              <h4 className="font-semibold text-foreground text-sm">{cred.courseName}</h4>
              <p className="text-xs text-muted-foreground">{cred.track}</p>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                Issued {new Date(cred.issuedAt).toLocaleDateString()}
              </span>
              <span className="font-mono text-muted-foreground">{cred.mintAddress}</span>
            </div>

            <div className="flex gap-2">
              <Link to={`/certificates/${cred.id}`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full gap-1 text-xs border-border text-foreground">
                  View <ExternalLink className="w-3 h-3" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

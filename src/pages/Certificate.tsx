import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Download, Share2, CheckCircle2 } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useTranslation } from '@/i18n/LanguageContext';
import { MOCK_CREDENTIALS } from '@/services/mock-data';
import { Button } from '@/components/ui/button';

const Certificate = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const credential = MOCK_CREDENTIALS.find(c => c.id === id) || MOCK_CREDENTIALS[0];

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/profile" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" /> {t('common.back')}
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Certificate Visual */}
          <div className="relative rounded-2xl overflow-hidden border border-border">
            <div className="absolute inset-0 bg-solana-gradient opacity-5" />
            <div className="absolute inset-0 bg-card/95" />
            <div className="relative p-8 sm:p-12 text-center">
              <div className="mb-6">
                <div className="w-16 h-16 rounded-2xl bg-solana-gradient mx-auto flex items-center justify-center text-3xl mb-4">🎓</div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  <span className="text-sm text-accent font-medium">Verified On-Chain</span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-2">Certificate of Completion</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">{credential.courseName}</h1>
              <p className="text-muted-foreground mb-1">Track: {credential.track} • Level {credential.level}</p>
              <p className="text-sm text-muted-foreground mb-8">{t('certificate.issued')}: {new Date(credential.issuedAt).toLocaleDateString()}</p>

              <div className="inline-block px-4 py-2 rounded-lg border border-border bg-secondary/30">
                <p className="text-xs text-muted-foreground mb-1">Mint Address</p>
                <p className="text-sm font-mono text-foreground">{credential.mintAddress}</p>
              </div>

              {/* Decorative borders */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-primary/30 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-accent/30 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-accent/30 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-primary/30 rounded-br-lg" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 mt-6 justify-center">
            <Button className="gap-2 bg-solana-gradient text-background hover:opacity-90">
              <ExternalLink className="w-4 h-4" /> {t('certificate.verify')}
            </Button>
            <Button variant="outline" className="gap-2 border-border text-foreground">
              <Share2 className="w-4 h-4" /> {t('certificate.share')}
            </Button>
            <Button variant="outline" className="gap-2 border-border text-foreground">
              <Download className="w-4 h-4" /> {t('certificate.download')}
            </Button>
          </div>

          {/* NFT Details */}
          <div className="mt-8 p-6 rounded-xl border border-border bg-card">
            <h3 className="font-semibold text-foreground mb-4">NFT Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type</span>
                <span className="text-foreground">Compressed NFT (Bubblegum)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network</span>
                <span className="text-foreground">Solana Devnet</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mint Address</span>
                <span className="text-foreground font-mono">{credential.mintAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Standard</span>
                <span className="text-foreground">Metaplex Bubblegum v0.7</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transferable</span>
                <span className="text-foreground">No (Soulbound)</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default Certificate;

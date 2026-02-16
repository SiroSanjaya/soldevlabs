import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, X, ExternalLink, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/i18n/LanguageContext';

const WALLETS = [
  { name: 'Phantom', icon: '👻', popular: true, installed: true },
  { name: 'Solflare', icon: '🔆', popular: true, installed: false },
  { name: 'Backpack', icon: '🎒', popular: true, installed: false },
  { name: 'Ledger', icon: '🔐', popular: false, installed: false },
  { name: 'Torus', icon: '🔷', popular: false, installed: false },
  { name: 'Glow', icon: '✨', popular: false, installed: false },
];

interface WalletConnectModalProps {
  onConnect?: (wallet: string) => void;
  connected?: boolean;
  address?: string;
}

export function WalletConnectModal({ onConnect, connected = false, address }: WalletConnectModalProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [connecting, setConnecting] = useState<string | null>(null);

  const handleConnect = (walletName: string) => {
    setConnecting(walletName);
    setTimeout(() => {
      setConnecting(null);
      setOpen(false);
      onConnect?.(walletName);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {connected ? (
          <Button variant="outline" size="sm" className="gap-2 border-accent/30 text-accent hover:bg-accent/10">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-xs">{address || '7xKX...9pBm'}</span>
          </Button>
        ) : (
          <Button variant="outline" size="sm" className="gap-2 border-border text-foreground hover:bg-secondary hover:border-primary/30">
            <Wallet className="w-4 h-4" />
            {t('nav.connect_wallet')}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-foreground">Connect Wallet</DialogTitle>
        </DialogHeader>

        <div className="space-y-2 mt-2">
          {/* Popular wallets */}
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Popular</p>
          {WALLETS.filter(w => w.popular).map((wallet, i) => (
            <motion.button
              key={wallet.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleConnect(wallet.name)}
              disabled={!!connecting}
              className="w-full flex items-center gap-3 p-3 rounded-xl border border-border bg-secondary/20 hover:bg-secondary/50 hover:border-primary/20 transition-all group disabled:opacity-50"
            >
              <span className="text-2xl">{wallet.icon}</span>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground text-sm">{wallet.name}</span>
                  {wallet.installed && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent/10 text-accent">Detected</span>
                  )}
                </div>
              </div>
              {connecting === wallet.name ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full"
                />
              ) : (
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              )}
            </motion.button>
          ))}

          {/* Other wallets */}
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider pt-2">More wallets</p>
          <div className="grid grid-cols-3 gap-2">
            {WALLETS.filter(w => !w.popular).map((wallet, i) => (
              <motion.button
                key={wallet.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                onClick={() => handleConnect(wallet.name)}
                disabled={!!connecting}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-border hover:bg-secondary/30 hover:border-primary/20 transition-all disabled:opacity-50"
              >
                <span className="text-xl">{wallet.icon}</span>
                <span className="text-xs text-muted-foreground">{wallet.name}</span>
              </motion.button>
            ))}
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              New to Solana?{' '}
              <a href="https://solana.com/wallets" target="_blank" rel="noreferrer" className="text-primary hover:underline inline-flex items-center gap-0.5">
                Get a wallet <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

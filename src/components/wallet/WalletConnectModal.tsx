import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, ExternalLink, ChevronRight, Check } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/i18n/LanguageContext';

const WALLETS = [
  { 
    name: 'Phantom', 
    icon: '/placeholder.svg',
    color: 'from-[hsl(270,80%,60%)] to-[hsl(270,60%,40%)]',
    popular: true, 
    installed: true,
    iconElement: (
      <svg viewBox="0 0 128 128" className="w-8 h-8" fill="none">
        <rect width="128" height="128" rx="26" fill="hsl(270 80% 55%)"/>
        <path d="M110.584 64.914H99.142C99.142 41.418 80.044 22.32 56.548 22.32C33.533 22.32 14.738 40.64 14.018 63.45C13.282 86.826 32.342 107.48 55.722 107.68H60.548C81.006 107.68 99.142 95.068 106.404 76.594L110.584 64.914Z" fill="white"/>
        <circle cx="46" cy="58" r="7" fill="hsl(270 80% 55%)"/>
        <circle cx="70" cy="58" r="7" fill="hsl(270 80% 55%)"/>
      </svg>
    ),
  },
  { 
    name: 'Solflare', 
    color: 'from-[hsl(25,95%,55%)] to-[hsl(35,95%,50%)]',
    popular: true, 
    installed: false,
    iconElement: (
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(25,95%,55%)] to-[hsl(35,95%,50%)] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      </div>
    ),
  },
  { 
    name: 'Backpack', 
    color: 'from-[hsl(210,90%,50%)] to-[hsl(220,80%,40%)]',
    popular: true, 
    installed: false,
    iconElement: (
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(210,90%,50%)] to-[hsl(220,80%,40%)] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
          <path d="M20 8H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2z"/>
          <path d="M8 8V6a4 4 0 0 1 8 0v2" stroke="white" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>
    ),
  },
  { 
    name: 'Ledger', 
    color: 'from-[hsl(0,0%,15%)] to-[hsl(0,0%,25%)]',
    popular: false, 
    installed: false,
    iconElement: (
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(0,0%,15%)] to-[hsl(0,0%,25%)] flex items-center justify-center border border-border">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="white" strokeWidth="1.5" fill="none"/>
          <rect x="7" y="13" width="10" height="4" rx="1" fill="white"/>
        </svg>
      </div>
    ),
  },
  { 
    name: 'Torus', 
    color: 'from-[hsl(220,90%,55%)] to-[hsl(230,85%,45%)]',
    popular: false, 
    installed: false,
    iconElement: (
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(220,90%,55%)] to-[hsl(230,85%,45%)] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
          <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="2" fill="none"/>
          <circle cx="12" cy="12" r="3" fill="white"/>
        </svg>
      </div>
    ),
  },
  { 
    name: 'Glow', 
    color: 'from-[hsl(155,80%,45%)] to-[hsl(165,70%,35%)]',
    popular: false, 
    installed: false,
    iconElement: (
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(155,80%,45%)] to-[hsl(165,70%,35%)] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
          <circle cx="12" cy="12" r="4" fill="white"/>
        </svg>
      </div>
    ),
  },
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
  const [justConnected, setJustConnected] = useState(false);

  const handleConnect = (walletName: string) => {
    setConnecting(walletName);
    setTimeout(() => {
      setConnecting(null);
      setJustConnected(true);
      setTimeout(() => {
        setJustConnected(false);
        setOpen(false);
        onConnect?.(walletName);
      }, 800);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {connected ? (
          <Button variant="outline" size="sm" className="gap-2 border-accent/30 text-accent hover:bg-accent/10 group">
            <motion.div 
              className="w-2 h-2 rounded-full bg-accent"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
            <span className="font-mono text-xs">{address || '7xKX...9pBm'}</span>
          </Button>
        ) : (
          <Button size="sm" className="gap-2 bg-solana-gradient text-background hover:opacity-90 font-semibold">
            <Wallet className="w-4 h-4" />
            {t('nav.connect_wallet')}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-foreground">
            {justConnected ? 'Connected!' : 'Connect Wallet'}
          </DialogTitle>
          {!justConnected && (
            <p className="text-sm text-muted-foreground">
              Choose your preferred Solana wallet to continue
            </p>
          )}
        </DialogHeader>

        {justConnected ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex flex-col items-center py-8 gap-3"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center"
            >
              <Check className="w-8 h-8 text-accent" />
            </motion.div>
            <p className="text-sm text-foreground font-medium">Wallet connected successfully</p>
            <p className="text-xs font-mono text-muted-foreground">7xKX...9pBm</p>
          </motion.div>
        ) : (
          <div className="space-y-2 mt-2">
            {/* Popular wallets */}
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Recommended</p>
            {WALLETS.filter(w => w.popular).map((wallet, i) => (
              <motion.button
                key={wallet.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleConnect(wallet.name)}
                disabled={!!connecting}
                className="w-full flex items-center gap-3 p-3.5 rounded-xl border border-border bg-secondary/20 hover:bg-secondary/50 hover:border-primary/20 transition-all group disabled:opacity-50"
              >
                {wallet.iconElement}
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground text-sm">{wallet.name}</span>
                    {wallet.installed && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/10 text-accent font-medium">Detected</span>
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
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                )}
              </motion.button>
            ))}

            {/* Other wallets */}
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider pt-3">More wallets</p>
            <div className="grid grid-cols-3 gap-2">
              {WALLETS.filter(w => !w.popular).map((wallet, i) => (
                <motion.button
                  key={wallet.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  onClick={() => handleConnect(wallet.name)}
                  disabled={!!connecting}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl border border-border hover:bg-secondary/30 hover:border-primary/20 transition-all disabled:opacity-50"
                >
                  {wallet.iconElement}
                  <span className="text-xs text-muted-foreground font-medium">{wallet.name}</span>
                </motion.button>
              ))}
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                New to Solana?{' '}
                <a href="https://solana.com/wallets" target="_blank" rel="noreferrer" className="text-primary hover:underline inline-flex items-center gap-0.5">
                  Get a wallet <ExternalLink className="w-3 h-3" />
                </a>
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

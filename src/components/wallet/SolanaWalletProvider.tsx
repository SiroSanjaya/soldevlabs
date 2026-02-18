import { type ReactNode } from 'react';

// Solana wallet provider disabled to prevent duplicate React instance errors.
// The @solana/wallet-adapter-react package bundles its own React copy which
// conflicts with the project's React, causing "Cannot read properties of null 
// (reading 'useEffect')" errors.
// 
// To re-enable: dynamically import the wallet adapter packages only on pages
// that need wallet functionality.

export function SolanaWalletProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

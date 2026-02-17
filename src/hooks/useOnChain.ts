import { useEffect, useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useConnection } from '@solana/wallet-adapter-react';

/**
 * Hook to read XP soulbound token (Token-2022) balance from the user's wallet.
 * Currently returns mock data — will be connected to devnet Token-2022 mint.
 */
export function useOnChainXP() {
  const { publicKey, connected } = useWallet();
  const { connection } = useConnection();
  const [xp, setXp] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!connected || !publicKey) {
      setXp(null);
      return;
    }

    const fetchXP = async () => {
      setLoading(true);
      try {
        // TODO: Replace with actual Token-2022 balance read
        // const XP_MINT = new PublicKey('YOUR_XP_MINT_ADDRESS');
        // const tokenAccounts = await connection.getParsedTokenAccountsByOwner(
        //   publicKey,
        //   { mint: XP_MINT }
        // );
        // const balance = tokenAccounts.value[0]?.account.data.parsed.info.tokenAmount.uiAmount ?? 0;
        // setXp(balance);

        // Stub: return profile XP for now
        console.log(`[STUB] useOnChainXP: would read Token-2022 balance for ${publicKey.toBase58()}`);
        setXp(null); // null = use profile XP fallback
      } catch (err) {
        console.error('Failed to fetch on-chain XP:', err);
        setXp(null);
      } finally {
        setLoading(false);
      }
    };

    fetchXP();
  }, [connected, publicKey, connection]);

  return { xp, loading, isOnChain: xp !== null };
}

/**
 * Hook to fetch cNFT credentials from the user's wallet via Helius DAS API.
 * Currently returns empty — will query getAssetsByOwner on devnet.
 */
export function useOnChainCredentials() {
  const { publicKey, connected } = useWallet();
  const [credentials, setCredentials] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!connected || !publicKey) {
      setCredentials([]);
      return;
    }

    const fetchCredentials = async () => {
      setLoading(true);
      try {
        // TODO: Replace with actual Helius DAS API call
        // const response = await fetch('https://devnet.helius-rpc.com/?api-key=YOUR_KEY', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({
        //     jsonrpc: '2.0',
        //     id: 'credentials',
        //     method: 'getAssetsByOwner',
        //     params: {
        //       ownerAddress: publicKey.toBase58(),
        //       page: 1,
        //       limit: 100,
        //       displayOptions: { showCollectionMetadata: true }
        //     }
        //   })
        // });
        // const data = await response.json();
        // const creds = data.result.items.filter(item =>
        //   item.compression?.compressed && item.grouping?.some(g => g.group_key === 'collection')
        // );
        // setCredentials(creds);

        console.log(`[STUB] useOnChainCredentials: would query Helius DAS for ${publicKey.toBase58()}`);
        setCredentials([]);
      } catch (err) {
        console.error('Failed to fetch credentials:', err);
        setCredentials([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCredentials();
  }, [connected, publicKey]);

  return { credentials, loading };
}

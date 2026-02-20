import { useState, useCallback } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useConnection } from '@solana/wallet-adapter-react';
import {
  Transaction,
  TransactionInstruction,
  PublicKey,
} from '@solana/web3.js';
import { useAuth } from '@/hooks/useAuth';
import { useLearningService } from '@/services/ServiceProvider';
import { analytics } from '@/services/analytics';
import { supabase } from '@/integrations/supabase/client';

/**
 * Memo Program ID on Solana — used to log enrollment intent on-chain.
 * When the actual Anchor program is connected, this will be replaced
 * with the real program's enroll instruction.
 */
const MEMO_PROGRAM_ID = new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr');

/**
 * Derives the enrollment PDA seeds (for documentation / future use).
 * Actual PDA: [b"enrollment", course_pda, learner_pubkey]
 */
export function deriveEnrollmentPDA(coursePDA: PublicKey, learner: PublicKey, programId: PublicKey) {
  return PublicKey.findProgramAddressSync(
    [Buffer.from('enrollment'), coursePDA.toBytes(), learner.toBytes()],
    programId
  );
}

export type EnrollmentStatus = 'idle' | 'signing' | 'confirming' | 'success' | 'error';

interface UseEnrollCourseReturn {
  enroll: (courseId: string, courseTitle: string) => Promise<boolean>;
  status: EnrollmentStatus;
  txSignature: string | null;
  error: string | null;
  reset: () => void;
}

/**
 * Hook for course enrollment via wallet-signed transaction on Devnet.
 * 
 * Currently uses the Memo program to record enrollment intent on-chain.
 * When the Anchor program is deployed, replace the memo instruction with:
 *   program.methods.enroll().accounts({ ... }).instruction()
 * 
 * The learner signs the transaction directly — no backend needed.
 */
export function useEnrollCourse(): UseEnrollCourseReturn {
  const { publicKey, sendTransaction, connected } = useWallet();
  const { connection } = useConnection();
  const { user } = useAuth();
  const learningService = useLearningService();

  const [status, setStatus] = useState<EnrollmentStatus>('idle');
  const [txSignature, setTxSignature] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setStatus('idle');
    setTxSignature(null);
    setError(null);
  }, []);

  // Helper: persist enrollment to database
  const persistEnrollment = useCallback(async (courseId: string) => {
    if (!user?.id) return;
    await supabase.from('enrollments').upsert(
      { user_id: user.id, course_id: courseId },
      { onConflict: 'user_id,course_id' }
    );
    // Also call local service for streak etc.
    await learningService.enrollCourse(user.id, courseId);
  }, [user?.id, learningService]);

  const enroll = useCallback(async (courseId: string, courseTitle: string): Promise<boolean> => {
    // If no wallet connected, fall back to off-chain enrollment
    if (!connected || !publicKey) {
      if (user?.id) {
        await persistEnrollment(courseId);
        analytics.track({ name: 'course_enrolled', params: { courseId, method: 'off-chain' } });
        setStatus('success');
        return true;
      }
      setError('Please sign in to enroll');
      setStatus('error');
      return false;
    }

    try {
      setStatus('signing');
      setError(null);

      // Build a Memo transaction to record enrollment on-chain
      // This proves the learner explicitly signed intent to enroll
      const memoData = JSON.stringify({
        action: 'enroll',
        course: courseId,
        learner: publicKey.toBase58(),
        timestamp: Date.now(),
      });

      const memoInstruction = new TransactionInstruction({
        keys: [{ pubkey: publicKey, isSigner: true, isWritable: true }],
        programId: MEMO_PROGRAM_ID,
        data: Buffer.from(memoData),
      });

      // TODO: When Anchor program is live, replace with:
      // const enrollIx = await program.methods
      //   .enroll()
      //   .accounts({
      //     course: coursePDA,
      //     enrollment: enrollmentPDA,
      //     learner: publicKey,
      //     systemProgram: SystemProgram.programId,
      //   })
      //   .instruction();

      const transaction = new Transaction().add(memoInstruction);

      // Get latest blockhash
      const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash('confirmed');
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = publicKey;

      setStatus('confirming');

      // Send and confirm — the user signs in their wallet
      const signature = await sendTransaction(transaction, connection);

      // Wait for confirmation
      await connection.confirmTransaction(
        { signature, blockhash, lastValidBlockHeight },
        'confirmed'
      );

      setTxSignature(signature);

      // Persist to database
      await persistEnrollment(courseId);

      // Track analytics
      analytics.track({
        name: 'course_enrolled',
        params: {
          courseId,
          method: 'on-chain',
          txSignature: signature,
          wallet: publicKey.toBase58(),
        },
      });

      console.log(`[ON-CHAIN] Enrollment tx confirmed: ${signature}`);
      setStatus('success');
      return true;
    } catch (err: any) {
      console.error('Enrollment transaction failed:', err);

      // User rejected the transaction
      if (err?.message?.includes('User rejected') || err?.code === 4001) {
        setError('Transaction cancelled by user');
      } else {
        setError(err?.message || 'Transaction failed');
      }

      setStatus('error');
      return false;
    }
  }, [connected, publicKey, connection, sendTransaction, user, learningService]);

  return { enroll, status, txSignature, error, reset };
}

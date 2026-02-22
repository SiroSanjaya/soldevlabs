import { useState, useCallback } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useConnection } from '@solana/wallet-adapter-react';
import {
  Transaction,
  TransactionInstruction,
  PublicKey,
  SystemProgram,
} from '@solana/web3.js';
import { useAuth } from '@/hooks/useAuth';
import { useLearningService } from '@/services/ServiceProvider';
import { analytics } from '@/services/analytics';
import { supabase } from '@/integrations/supabase/client';
import {
  PROGRAM_ID,
  deriveCoursePDA,
  deriveEnrollmentPDA,
  parseOnChainError,
} from '@/services/onchain-constants';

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
 * Uses the real Anchor program's `enroll` instruction.
 * The learner signs the transaction directly — no backend needed.
 *
 * Program: ACADBRCB3zGvo1KSCbkztS33ZNzeBv2d7bqGceti3ucf
 * Instruction: enroll(course_id: String)
 * Seeds: ["enrollment", course_id.as_bytes(), learner.key()]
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

      let onChainSuccess = false;
      let signature: string | null = null;

      try {
        // Derive PDAs per INTEGRATION.md
        const [coursePda] = deriveCoursePDA(courseId);
        const [enrollmentPda] = deriveEnrollmentPDA(courseId, publicKey);

        // Build the Anchor enroll instruction
        const enrollDiscriminator = Buffer.from([
          0x6a, 0x26, 0xd6, 0x8b, 0x59, 0xd1, 0x0a, 0x4f,
        ]);

        const courseIdBytes = Buffer.from(courseId, 'utf-8');
        const courseIdLen = Buffer.alloc(4);
        courseIdLen.writeUInt32LE(courseIdBytes.length, 0);

        const instructionData = Buffer.concat([
          enrollDiscriminator,
          courseIdLen,
          courseIdBytes,
        ]);

        const enrollInstruction = new TransactionInstruction({
          keys: [
            { pubkey: coursePda, isSigner: false, isWritable: false },
            { pubkey: enrollmentPda, isSigner: false, isWritable: true },
            { pubkey: publicKey, isSigner: true, isWritable: true },
            { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
          ],
          programId: PROGRAM_ID,
          data: instructionData,
        });

        const transaction = new Transaction().add(enrollInstruction);

        const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash('confirmed');
        transaction.recentBlockhash = blockhash;
        transaction.feePayer = publicKey;

        setStatus('confirming');

        signature = await sendTransaction(transaction, connection);

        await connection.confirmTransaction(
          { signature, blockhash, lastValidBlockHeight },
          'confirmed'
        );

        onChainSuccess = true;
        setTxSignature(signature);
        console.log(`[ON-CHAIN] Enrollment tx confirmed: ${signature}`);
      } catch (onChainErr: any) {
        console.warn('[ON-CHAIN] Enrollment failed, falling back to off-chain:', onChainErr?.message);
        // If user rejected the transaction, don't fall back
        if (onChainErr?.message?.includes('User rejected')) {
          setError('Transaction cancelled by user');
          setStatus('error');
          return false;
        }
        // Otherwise fall back to off-chain silently
      }

      // Always persist to database (off-chain enrollment)
      await persistEnrollment(courseId);

      // Track analytics
      analytics.track({
        name: 'course_enrolled',
        params: {
          courseId,
          method: onChainSuccess ? 'on-chain' : 'off-chain-fallback',
          txSignature: signature,
          wallet: publicKey.toBase58(),
        },
      });

      setStatus('success');
      return true;
    } catch (err: any) {
      console.error('Enrollment failed:', err);
      setError(parseOnChainError(err));
      setStatus('error');
      return false;
    }
  }, [connected, publicKey, connection, sendTransaction, user, learningService, persistEnrollment]);

  return { enroll, status, txSignature, error, reset };
}

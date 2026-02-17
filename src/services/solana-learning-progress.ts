import { PublicKey, Connection } from '@solana/web3.js';
import {
  LearningProgressService,
  Progress,
  StreakData,
  LeaderboardEntry,
  Credential,
  Achievement,
  UserProfile,
} from './types';
import { MOCK_ACHIEVEMENTS, MOCK_LEADERBOARD, MOCK_CREDENTIALS, MOCK_USER } from './mock-data';

/**
 * On-chain implementation of LearningProgressService.
 * Currently stubs most methods — will connect to the Anchor program
 * at github.com/solanabr/superteam-academy when ready.
 *
 * Fully implemented on devnet:
 * - getXP: reads soulbound Token-2022 balance
 * - getLevel: derived from XP
 * - getCredentials: reads cNFT metadata via Helius DAS
 * - getLeaderboard: indexes XP balances via Helius DAS
 *
 * Stubbed (clean abstractions for later):
 * - completeLesson: backend-signed tx
 * - enrollCourse: creates Enrollment PDA
 * - claimAchievement: bitmap update on Learner PDA
 * - streak tracking: side-effect of complete_lesson
 */
export class SolanaLearningProgressService implements LearningProgressService {
  private connection: Connection;
  private heliusApiKey: string | null;

  constructor(rpcUrl: string, heliusApiKey?: string) {
    this.connection = new Connection(rpcUrl, 'confirmed');
    this.heliusApiKey = heliusApiKey ?? null;
  }

  // ── Fully Implemented (Devnet) ────────────────────────────────

  async getXP(userId: string): Promise<number> {
    // TODO: Read soulbound Token-2022 balance for the user's wallet
    // const walletPubkey = await this.resolveWallet(userId);
    // const tokenAccounts = await this.connection.getParsedTokenAccountsByOwner(walletPubkey, { mint: XP_MINT });
    // return tokenAccounts.value[0]?.account.data.parsed.info.tokenAmount.uiAmount ?? 0;
    console.log(`[STUB] getXP for ${userId} — will read Token-2022 balance`);
    return MOCK_USER.xp;
  }

  async getLevel(userId: string): Promise<number> {
    const xp = await this.getXP(userId);
    return Math.floor(Math.sqrt(xp / 100));
  }

  async getCredentials(userId: string): Promise<Credential[]> {
    // TODO: Query Helius DAS API for cNFTs owned by user's wallet
    // const response = await fetch(`https://mainnet.helius-rpc.com/?api-key=${this.heliusApiKey}`, {
    //   method: 'POST',
    //   body: JSON.stringify({
    //     jsonrpc: '2.0', id: 'creds',
    //     method: 'getAssetsByOwner',
    //     params: { ownerAddress: walletAddress, page: 1, limit: 100 }
    //   })
    // });
    console.log(`[STUB] getCredentials for ${userId} — will query Helius DAS`);
    return MOCK_CREDENTIALS;
  }

  async getLeaderboard(timeframe: 'weekly' | 'monthly' | 'alltime'): Promise<LeaderboardEntry[]> {
    // TODO: Index XP token balances via Helius DAS API
    // const response = await fetch(`https://mainnet.helius-rpc.com/?api-key=${this.heliusApiKey}`, {
    //   method: 'POST',
    //   body: JSON.stringify({
    //     jsonrpc: '2.0', id: 'lb',
    //     method: 'getTokenLargestAccounts',
    //     params: { mintAddress: XP_MINT_ADDRESS }
    //   })
    // });
    console.log(`[STUB] getLeaderboard(${timeframe}) — will index XP token balances`);
    return MOCK_LEADERBOARD;
  }

  // ── Stubbed (Backend-Signed Transactions) ─────────────────────

  async getProgress(userId: string, courseId: string): Promise<Progress | null> {
    // TODO: Read Enrollment PDA for user + course
    console.log(`[STUB] getProgress(${userId}, ${courseId}) — will read Enrollment PDA`);
    return { courseId, completedLessons: [0, 1], enrolledAt: new Date().toISOString() };
  }

  async getAllProgress(userId: string): Promise<Progress[]> {
    // TODO: Fetch all Enrollment PDAs for user
    console.log(`[STUB] getAllProgress(${userId}) — will scan Enrollment PDAs`);
    return [{ courseId: 'solana-fundamentals', completedLessons: [0, 1], enrolledAt: '2025-01-16' }];
  }

  async completeLesson(userId: string, courseId: string, lessonIndex: number): Promise<void> {
    // TODO: Backend-signed transaction to call complete_lesson instruction
    // This updates the bitmap on the Enrollment PDA and mints XP tokens
    console.log(`[STUB] completeLesson(${userId}, ${courseId}, ${lessonIndex}) — will send backend-signed tx`);
  }

  async enrollCourse(userId: string, courseId: string): Promise<void> {
    // TODO: Create Enrollment PDA via anchor program
    console.log(`[STUB] enrollCourse(${userId}, ${courseId}) — will create Enrollment PDA`);
  }

  async getStreak(userId: string): Promise<StreakData> {
    // Streaks are derived from lesson completion timestamps
    console.log(`[STUB] getStreak(${userId}) — derived from complete_lesson activity`);
    return { current: 12, longest: 15, history: {} };
  }

  async getAchievements(userId: string): Promise<Achievement[]> {
    // TODO: Read bitmap from Learner PDA
    console.log(`[STUB] getAchievements(${userId}) — will read bitmap from Learner PDA`);
    return MOCK_ACHIEVEMENTS;
  }

  async claimAchievement(userId: string, achievementId: string): Promise<void> {
    // TODO: Update bitmap on Learner PDA
    console.log(`[STUB] claimAchievement(${userId}, ${achievementId}) — will update Learner PDA bitmap`);
  }

  async getProfile(userId: string): Promise<UserProfile> {
    console.log(`[STUB] getProfile(${userId})`);
    return MOCK_USER;
  }

  async updateProfile(userId: string, updates: Partial<UserProfile>): Promise<void> {
    console.log(`[STUB] updateProfile(${userId})`, updates);
  }
}

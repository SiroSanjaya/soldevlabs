import { getSanityClient, isSanityConfigured } from './sanity-client';
import { QUERIES } from './sanity-queries';
import { MOCK_COURSES, MOCK_LEARNING_PATHS } from '@/services/mock-data';
import type { Course } from '@/services/types';

/**
 * CMS Content Service
 * 
 * Fetches course content from Sanity CMS when configured,
 * falls back to mock data for development / offline mode.
 */

interface LearningPath {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  courseIds: string[];
}

// Transform Sanity response to app Course type
function transformSanityCourse(raw: any): Course {
  return {
    id: raw._id,
    slug: raw.slug,
    title: raw.title,
    description: raw.description || '',
    shortDescription: raw.shortDescription || '',
    difficulty: raw.difficulty || 'beginner',
    duration: raw.duration || '',
    xpReward: raw.xpReward || 0,
    thumbnail: raw.thumbnail || '',
    track: raw.track || '',
    tags: raw.tags || [],
    enrolledCount: raw.enrolledCount || 0,
    instructor: {
      name: raw.instructor?.name || 'Unknown',
      avatar: raw.instructor?.avatar || '',
      bio: raw.instructor?.bio || '',
    },
    modules: (raw.modules || []).map((mod: any) => ({
      id: mod._id,
      title: mod.title,
      lessons: (mod.lessons || []).map((lesson: any) => ({
        id: lesson._id,
        title: lesson.title,
        type: lesson.type || 'content',
        content: lesson.content || '',
        xpReward: lesson.xpReward || 20,
        challenge: lesson.challenge ? {
          instructions: lesson.challenge.instructions || '',
          starterCode: lesson.challenge.starterCode || '',
          expectedOutput: lesson.challenge.expectedOutput || '',
          language: lesson.challenge.language || 'typescript',
          testCases: (lesson.challenge.testCases || []).map((tc: any) => ({
            name: tc.name,
            input: tc.input || '',
            expected: tc.expected || '',
          })),
        } : undefined,
      })),
    })),
  };
}

function transformLearningPath(raw: any): LearningPath {
  return {
    id: raw._id,
    name: raw.name,
    description: raw.description || '',
    icon: raw.icon || '📚',
    color: raw.color || 'from-primary to-primary/60',
    courseIds: raw.courseIds || [],
  };
}

export const contentService = {
  async getCourses(): Promise<Course[]> {
    if (!isSanityConfigured()) {
      console.info('[CMS] Sanity not configured — using mock data');
      return MOCK_COURSES;
    }
    try {
      const client = await getSanityClient();
      const raw = await client.fetch(QUERIES.allCourses);
      return raw.map(transformSanityCourse);
    } catch (err) {
      console.warn('[CMS] Sanity fetch failed, falling back to mock data:', err);
      return MOCK_COURSES;
    }
  },

  async getCourseBySlug(slug: string): Promise<Course | undefined> {
    if (!isSanityConfigured()) {
      return MOCK_COURSES.find(c => c.slug === slug);
    }
    try {
      const client = await getSanityClient();
      const raw = await client.fetch(QUERIES.courseBySlug, { slug });
      return raw ? transformSanityCourse(raw) : undefined;
    } catch (err) {
      console.warn('[CMS] Sanity fetch failed:', err);
      return MOCK_COURSES.find(c => c.slug === slug);
    }
  },

  async getLearningPaths(): Promise<LearningPath[]> {
    if (!isSanityConfigured()) {
      return MOCK_LEARNING_PATHS;
    }
    try {
      const client = await getSanityClient();
      const raw = await client.fetch(QUERIES.learningPaths);
      return raw.map(transformLearningPath);
    } catch (err) {
      console.warn('[CMS] Sanity fetch failed:', err);
      return MOCK_LEARNING_PATHS;
    }
  },
};

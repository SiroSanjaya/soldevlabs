import { createClient } from '@sanity/client';

// Sanity project config — replace with your actual project values
// or set via environment variables
const SANITY_PROJECT_ID = import.meta.env.VITE_SANITY_PROJECT_ID || '';
const SANITY_DATASET = import.meta.env.VITE_SANITY_DATASET || 'production';
const SANITY_API_VERSION = '2024-01-01';

export const sanityClient = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: SANITY_API_VERSION,
  useCdn: true, // CDN for read-heavy, public content
});

export const isSanityConfigured = (): boolean => {
  return !!SANITY_PROJECT_ID && SANITY_PROJECT_ID.length > 0;
};

export const FEATURES = {
  /** Toggle visibility of Grants & Fellowships on the Research page */
  showGrantsSection: false,
  /** Toggle visibility of the Group / Advising page in primary navigation */
  showLabGroupPage: false,
  /** Toggle visibility of the Teaching page in primary navigation */
  showTeachingPage: true,
  /** Toggle visibility of planned 2027 hackathons (Hacklytics, HackMIT, HackGT) */
  showUpcomingHackathons: false,
} as const;

export type FeatureFlag = keyof typeof FEATURES;

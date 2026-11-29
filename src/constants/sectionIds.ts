/**
 * Single source of truth for section anchor IDs.
 * Used both for the <Section id="..."> targets and for NAV_ITEMS hrefs,
 * so a section's id and its nav link can never drift apart.
 */
export const SECTION_IDS = {
  hero: "hero",
  about: "about",
  activities: "activities",
  works: "works",
  blog: "blog",
  access: "access",
} as const;

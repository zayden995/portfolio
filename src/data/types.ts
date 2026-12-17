import type { ImageMetadata } from 'astro';

/**
 * One card in a horizontal track.
 *
 * Projects renders this shape through TrackSection. `specs` is a free-form list
 * rather than fixed fields, so a card can carry role / stack / year / outcome
 * or whatever rows suit it.
 *
 * Rows render in the order given. Four is the number the card is designed for;
 * more will fit but the card grows taller, and the track is height-capped.
 */
export type TrackItem = {
  name: string;
  blurb: string;
  image: ImageMetadata;
  imageAlt: string;
  /** The live site. The picture links here, in a new tab. */
  href: string;
  specs: { label: string; value: string }[];
};

/**
 * One project in the Projects wheel: a track card plus what the wheel adds.
 *
 * `blurb` describes the project only. What Zayden did on it goes in
 * `contribution`, shown on the project's tile under "What I did"; leave it out
 * for solo work, where the role row already says it. `accent` colours the
 * tile — take it from the project's own screenshot.
 */
export type Project = TrackItem & {
  contribution?: string;
  accent: string;
};

/**
 * The Involvements section — three commitments (organisations) and what
 * happened in each. Each entry is one commitment, so the list and its type are
 * named `commitments` and `Commitment`.
 *
 * Each commitment opens on its group photo, then plays its events through a
 * held photo frame: one event at a time, its details open beside the list and
 * its photos stepped through in order. Below 861px wide, on short screens and
 * with reduced motion, the same content simply stacks.
 *
 * Adding an event is one entry in `events`. Adding a photo is one entry in its
 * `photos` — the scroll length grows with the photo count, so nothing else
 * needs changing. On desktop, an event with no photos shows a marked [PHOTO]
 * frame of its own until it has one.
 *
 * Anything in square brackets is a placeholder.
 */

import type { ImageMetadata } from 'astro';

import soccMcGroup from '../assets/photos/socc-mc-group.jpg';
import soccHeartsAndHomies from '../assets/photos/socc-hearts-and-homies.jpg';
import soccFocGroup from '../assets/photos/socc-foc-group.jpg';
import soccFocFlagMaking from '../assets/photos/socc-foc-flag-making.jpg';
import soccFocFlagWaving from '../assets/photos/socc-foc-flag-waving.jpg';

import soccMovieNight2025 from '../assets/photos/socc-movie-night-2025-banner.jpg';
import soccMovieNight2026 from '../assets/photos/socc-movie-night-2026-banner.jpg';
import soccShirtSales from '../assets/photos/socc-shirt-sales-banner.jpg';
import soccScreamfest from '../assets/photos/socc-screamfest-group.jpg';

import socaMcGroup from '../assets/photos/soca-mc-group.jpg';
import socaOpenHouseGroup from '../assets/photos/soca-open-house-group.jpg';
import socaOpenHouseSelfie from '../assets/photos/soca-open-house-selfie.jpg';
import socaSpxhpGroup from '../assets/photos/soca-spxhp-workshop-group.jpg';
import socaSpxhpOcGroup from '../assets/photos/soca-spxhp-workshop-oc-group.jpg';
import socaIndustryConnectGroup from '../assets/photos/soca-industry-connect-group.jpg';
import socaIndustryConnectEmcees from '../assets/photos/soca-industry-connect-emcees.jpg';

import templeGroup from '../assets/photos/temple-group.jpg';
import templeAcampGroup from '../assets/photos/temple-acamp-group.jpg';
import templeFtjdyGroup from '../assets/photos/temple-ftjdy-group.jpg';
import templePta12Apr from '../assets/photos/temple-pta-12-apr.jpg';
import templePta20Sep from '../assets/photos/temple-pta-20-sep.jpg';
import templeTaiwanAirport from '../assets/photos/temple-taiwan-airport.jpg';
import templeTaiwanGroup from '../assets/photos/temple-taiwan-group.jpg';

export type Photo = {
  src: ImageMetadata;
  alt: string;
  /**
   * Which part of the photo stays in view when a frame crops it — a CSS
   * object-position, e.g. '50% 20%' (across, down). Omit for the centre.
   * Set with tools/crop-tool.html.
   */
  focus?: string;
};

export type CommitmentEvent = {
  name: string;
  /** The left-hand label: usually a year, but any short mark works — "01", "Annual". */
  year: string;
  /** About thirty words. Shown under the event's name when it is in the frame. */
  blurb: string;
  /** Free-form rows, in the order given. Three is what the list is sized for. */
  specs: { label: string; value: string }[];
  /** Shown in the frame one after another, in this order. */
  photos: Photo[];
  /** Not held yet: its empty frame and photo count say "Coming soon". */
  comingSoon?: boolean;
};

export type Commitment = {
  name: string;
  /** Used in the frame's caption and the meta lines — SOCC, SOCA, Temple. */
  short: string;
  since: string;
  /** Shown in order, joined with arrows. */
  roles: string[];
  /** Opens the chapter. Leave null until you have one; a marked field shows instead. */
  group: Photo | null;
  /**
   * Replaces the "N events" count in the list's heading — for a commitment that
   * is better told as what it does than as a list of dated events. The entries
   * in `events` still work the same; their `year` is just a short label.
   */
  listLabel?: string;
  events: CommitmentEvent[];
};

export const involvementsSection = {
  heading: 'Involvements.',
} as const;

export const commitments: Commitment[] = [
  {
    name: 'School of Computing Club',
    short: 'SOCC',
    since: '2025',
    roles: ['Admin Subcommittee', 'Project Head'],
    group: { src: soccMcGroup, alt: 'The SOCC committee outdoors', focus: '50% 35%' },
    events: [
      {
        name: 'Movie Night',
        year: '2025',
        blurb: 'I took the meeting minutes and created the sign-up and feedback forms.',
        specs: [{ label: 'Role', value: 'Admin OC' }],
        photos: [{ src: soccMovieNight2025, alt: 'The 2025 movie night banner, listing three films' }],
      },
      {
        name: 'Shirt Sales',
        year: '2025',
        blurb: 'I created the sales and feedback forms.',
        specs: [{ label: 'Role', value: 'Admin OC' }],
        photos: [{ src: soccShirtSales, alt: 'The SOC Merch shirt sales banner, with four shirt colours' }],
      },
      {
        name: 'Hearts & Homies',
        year: '2026',
        blurb: 'I took the meeting minutes and created the sign-up and feedback forms.',
        specs: [{ label: 'Role', value: 'Admin OC' }],
        photos: [{ src: soccHeartsAndHomies, alt: 'A club social' }],
      },
      {
        name: 'Freshman Orientation Camp',
        year: '2026',
        blurb: 'I planned the event timeline and activities, trained the game masters and group leaders, and worked on the risk assessment.',
        specs: [{ label: 'Role', value: 'Socials' }],
        photos: [
          { src: soccFocGroup, alt: 'Orientation participants and facilitators in a lecture theatre', focus: '32% 50%' },
          { src: soccFocFlagMaking, alt: 'Two students drawing on a group flag' },
          { src: soccFocFlagWaving, alt: 'A team waving its flag outdoors during an orientation game' },
        ],
      },
      {
        name: 'Movie Night',
        year: '2026',
        blurb: 'I planned the event, and led and guided its organising committee.',
        specs: [{ label: 'Role', value: 'Vice-Camp Chief' }],
        photos: [{ src: soccMovieNight2026, alt: 'The Beyond the Horizon movie night banner' }],
      },
      {
        name: 'SP ScreamFest',
        year: '2026',
        blurb: 'I planned the event timeline and activities.',
        specs: [{ label: 'Role', value: 'Event OC' }],
        photos: [{ src: soccScreamfest, alt: 'The SP ScreamFest team posing together', focus: '50% 64%' }],
      },
    ],
  },
  {
    name: 'School of Computing Ambassadors',
    short: 'SOCA',
    since: '2026',
    roles: ['Publicity Subcommittee', 'Vice-Head of Publicity'],
    group: { src: socaMcGroup, alt: 'The SOCA committee' },
    events: [
      {
        name: 'SP Open House',
        year: '2026',
        blurb: 'I publicised the event.',
        specs: [{ label: 'Role', value: 'Publicity OC' }],
        photos: [
          { src: socaOpenHouseGroup, alt: 'The School of Computing Open House team in the atrium', focus: '38% 50%' },
          { src: socaOpenHouseSelfie, alt: 'Four Open House helpers in SOC shirts', focus: '33% 50%' },
        ],
      },
      {
        name: 'SPxHP Workshop',
        year: '2026',
        blurb: 'I publicised the event.',
        specs: [{ label: 'Role', value: 'Publicity OC' }],
        photos: [
          { src: socaSpxhpGroup, alt: 'Workshop attendees and organisers in a lecture hall', focus: '0% 50%' },
          { src: socaSpxhpOcGroup, alt: 'The workshop organising committee in a function room', focus: '50% 37%' },
        ],
      },
      {
        name: 'Industry Connect',
        year: '2026',
        blurb: 'I emceed the event.',
        specs: [{ label: 'Role', value: 'Emcee' }],
        photos: [
          { src: socaIndustryConnectGroup, alt: 'The Industry Connect team on stage', focus: '44% 50%' },
          { src: socaIndustryConnectEmcees, alt: 'Two emcees at the podium at Industry Connect', focus: '50% 37%' },
        ],
      },
      {
        name: 'SP Open House',
        year: '2027',
        blurb: 'Making sure the event runs, and guiding the lead facilitators as they lead the volunteers and speakers.',
        specs: [{ label: 'Role', value: 'Deputy Coordinator' }],
        photos: [],
        comingSoon: true,
      },
    ],
  },
  {
    name: 'Chong Hua Tong Tou Teck Hwee',
    short: 'Temple',
    since: '2012',
    roles: ['Member & volunteer'],
    group: { src: templeGroup, alt: 'Temple volunteers and children posing together in a hall', focus: '50% 45%' },
    listLabel: 'What we do',
    events: [
      {
        name: 'Giving back to the community',
        year: '01',
        blurb: 'Every Sunday, I volunteer to teach kids academics and morals.',
        specs: [
          { label: 'Role', value: 'Volunteer' },
          { label: 'Who it serves', value: 'Kids aged 10–16' },
          { label: 'How often', value: 'Every Sunday' },
        ],
        photos: [
          { src: templeFtjdyGroup, alt: 'A group of temple volunteers in white polos in front of the shrine' },
          { src: templePta12Apr, alt: 'Presenting a slide on the four key habits', focus: '29% 50%' },
          { src: templePta20Sep, alt: 'Presenting a slide on values in everyday life', focus: '0% 50%' },
        ],
      },
      {
        name: 'Annual events',
        year: '02',
        blurb: 'I help at the food stalls during the food fairs, and have been a facilitator at A camp.',
        specs: [{ label: 'Role', value: 'Food stall helper, facilitator' }, { label: 'Camps', value: 'A camp · B camp · C camp' }],
        photos: [{ src: templeAcampGroup, alt: 'Facilitators and children holding painted badges at a camp', focus: '45% 50%' }],
      },
      {
        name: 'Overseas trips',
        year: '03',
        blurb: 'I joined the Taiwan trip, visiting temples to learn more about culture and morals. The temple also runs trips to other countries.',
        specs: [
          { label: 'Joined', value: 'Taiwan (2024)' },
          { label: 'Other trips', value: 'UK · India · Australia' },
          { label: 'How often', value: 'Annually' },
        ],
        photos: [
          { src: templeTaiwanAirport, alt: 'Four travellers at the airport before the Taiwan trip', focus: '85% 50%' },
          { src: templeTaiwanGroup, alt: 'Four people by a lily pond and autumn trees in Taiwan', focus: '50% 70%' },
        ],
      },
    ],
  },
];

/**
 * The Projects section — the wheel of technical work.
 *
 * One Project per entry, rendered by Projects.astro and turned by
 * src/lib/projectWheel.ts. Screenshots live in src/assets/photos/ as
 * project-<name>.jpg — each site's home screen at 16:10, the shape of the
 * wheel's pictures. `href` is the live site the picture and button open.
 */

import type { Project } from './types';

import smartCampus from '../assets/photos/project-smart-campus.jpg';
import lckTech from '../assets/photos/project-lck-tech.jpg';
import beastAscent from '../assets/photos/project-beast-ascent.jpg';
import ocbcTree from '../assets/photos/project-ocbc-tree.jpg';

export const projectsTrack = {
  heading: 'Projects.',
  lede: 'Four projects, from coursework and a hackathon to a game and a client website.',
} as const;

export const projects: Project[] = [
  {
    name: 'Smart Campus',
    blurb:
      'A campus booking system by a team of five. Bookings, campus updates and usage analytics sit in one place: a notification centre for news, and a dashboard showing the busiest hours and most-used spaces.',
    contribution:
      'I owned the booking engine, built the first CI/CD pipeline, and delivered the weekly calendar, verified reviews and Stripe payments end to end.',
    accent: '#9447ee',
    image: smartCampus,
    imageAlt: 'The Smart Campus home screen',
    href: 'https://smart-campus-cicd.onrender.com/html/index.html',
    specs: [
      { label: 'Role', value: 'Booking engine and CI/CD, team of 5' },
      { label: 'Stack', value: 'Node.js, Express, PostgreSQL, GitHub Actions' },
      { label: 'Year', value: '2026' },
      { label: 'Outcome', value: 'A for the module' },
    ],
  },
  {
    name: 'LCK Tech',
    blurb:
      'A one-page site for a business selling 3D-printed PayNow QR stands. The stand is shown in 3D and comes apart as you scroll; orders go through WhatsApp.',
    image: lckTech,
    imageAlt: 'The LCK Tech home screen, with a 3D model of its QR stand',
    accent: '#ff5114',
    href: 'https://scanlah.lck.com.sg',
    specs: [
      { label: 'Role', value: 'Web developer, for a client' },
      { label: 'Stack', value: 'Astro, Three.js, anime.js' },
      { label: 'Year', value: '2026' },
      { label: 'Outcome', value: 'Live at scanlah.lck.com.sg' },
    ],
  },
  {
    name: 'Beast Ascent',
    blurb:
      'A 3D open-world browser game. Choose an animal, start as a juvenile, and grow by hunting, eating and fighting until you rule the forest, jungle, plains and winter.',
    image: beastAscent,
    imageAlt: 'The Beast Ascent title screen, with animals around a forest pond',
    accent: '#fbba33',
    href: 'https://beast-ascent.vercel.app',
    specs: [
      { label: 'Role', value: 'Solo developer' },
      { label: 'Stack', value: 'TypeScript, Three.js, Vite' },
      { label: 'Year', value: '2026' },
      { label: 'Outcome', value: 'In development' },
    ],
  },
  {
    name: 'OCBC TREE',
    blurb:
      'An OCBC Ignite hackathon prototype that checks whether an AI answer can be trusted. It looks for evidence against the answer, then shows the result as a Proof Tree.',
    image: ocbcTree,
    imageAlt: 'The OCBC TREE home screen, with a question box beside a tree',
    contribution:
      'I built the FastAPI backend and its evidence-and-challenge checks, the Gemini integration, the employee chat with the Proof Tree, the admin page, and the Vercel deployment.',
    accent: '#43a35a',
    href: 'https://ocbcignite-confirmgetroi.vercel.app',
    specs: [
      { label: 'Role', value: 'Participant, team Confirm Get ROI' },
      { label: 'Stack', value: 'React, FastAPI, Gemini' },
      { label: 'Year', value: '2026' },
      { label: 'Programme', value: 'OCBC Ignite 2026' },
    ],
  },
];

/**
 * The About and Skills sections.
 */

/**
 * Bio and the value blocks.
 */
export const about = {
  heading: 'About me.',
  bio: [
    'I am a second-year Diploma in Information Technology student at Singapore Polytechnic, specialising in Applied AI and Data Analytics.',
    'Outside class, I plan and publicise events with the School of Computing Club and School of Computing Ambassadors, and volunteer at Chong Hua Tong Tou Teck Hwee.',
  ],
  pillars: [
    {
      title: 'Planning',
      body: 'Event timelines, activities and risk assessments.',
    },
    {
      title: 'Publicity',
      body: 'Campaigns that fill the room.',
    },
    {
      title: 'Administration',
      body: 'Meeting minutes, sign-up forms and feedback forms.',
    },
    {
      title: 'Volunteering',
      body: 'Teaching kids academics and morals every Sunday.',
    },
  ],
} as const;

export type SkillCard = {
  title: string;
  /** Matches a key in the image map at the top of Skills.astro. */
  image: 'flagMaking' | 'campCrowd' | 'onStage' | 'flagWaving' | 'socaCommittee';
  imageAlt: string;
};

/**
 * The Skills section: a table of skills and where each was used, then the
 * soft-skill photo cards. Both lists can grow.
 */
export const skills = {
  heading: 'Skills.',
  lede: 'What I can do, and where I have used it.',
  technicalHeading: 'Technical skills',
  technical: [
    { skill: 'Full-stack web development', usedIn: 'Smart Campus, LCK Tech, OCBC TREE' },
    { skill: 'Project management', usedIn: 'CI/CD module' },
    { skill: 'JavaScript', usedIn: 'Smart Campus, LCK Tech' },
    { skill: 'Python', usedIn: 'OCBC TREE, data and machine learning coursework' },
  ],
  teamHeading: 'With a team',
  /* These move past in a loop. Five is the fewest that fills a wide screen. */
  cards: [
    {
      title: 'Event planning and coordination',
      image: 'flagMaking',
      imageAlt: 'Two students drawing on a group flag',
    },
    {
      title: 'Publicity',
      image: 'campCrowd',
      imageAlt: 'Orientation camp participants filling a lecture theatre',
    },
    {
      title: 'Communication',
      image: 'onStage',
      imageAlt: 'The Industry Connect team on stage',
    },
    {
      title: 'Adaptability',
      image: 'flagWaving',
      imageAlt: 'A team waving its flag outdoors during an orientation game',
    },
    {
      title: 'Leadership',
      image: 'socaCommittee',
      imageAlt: 'The SOCA committee',
    },
  ] satisfies SkillCard[],
} as const;

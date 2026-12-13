/* The few choices you are likely to change. */

/** Projects that take turns in the hero, in order. `clips` play over the image. */
export const FEATURED: {id: string; image: string; clips?: string[]; focus?: string; logo?: string}[] = [
  {
    id: 'bet-shop-simulator',
    image: '/assets/images/betshop/ss1.jpg',
    clips: [1, 2, 3, 4].map(n => `/assets/images/betshop/clip${n}.mp4`),
  },
  {id: 'tidy-paws', image: '/assets/images/tidypaws/hero.png', focus: '62% 50%', logo: '/assets/images/tidypaws/logo.png'},
];

/** How long each hero project stays, in milliseconds. */
export const FEATURE_MS = 10000;

/** Carousel order; ids from data.ts. */
export const SHOWCASE = [
  'karting-center-simulator',
  'bet-shop-simulator',
  'tidy-paws',
  'desk-hamlet',
  'visagerer',
  'cross-the-line',
  'buzzed-busted',
  'wish-cassette',
  'son-karar',
  'meshly',
  'lupiego',
  '2048-blast',
  'tileup',
];

export const SOCIAL = {
  email: 'bghrndvc@gmail.com',
  steam: 'https://store.steampowered.com/developer/fourkland',
  linkedin: 'https://www.linkedin.com/in/bghrndvc/',
  github: 'https://github.com/bugrahnd',
  itch: 'https://xjerbugra.itch.io',
};

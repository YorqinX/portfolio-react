const CODE = 'https://github.com/YorqinX';
const SITE = 'https://yorqinx.github.io';

export const skills = {
  'Accounting & finance': ['ACCA F1 and F2', 'Financial accounting (studying F3)', 'Corporate finance coursework'],
  Web: ['HTML', 'CSS', 'JavaScript', 'React', 'GitHub'],
  Languages: ['English (IELTS 7)', 'Uzbek'],
};

export const projects = [
  { id: 'weather-dashboard', title: 'Weather Dashboard', tech: ['React', 'API'],
    description: 'Current weather by city, coordinates or your location, using the Open-Meteo API, with loading and error states.',
    github: `${CODE}/weather-dashboard`, demo: `${SITE}/weather-dashboard/` },
  { id: 'profile-editor', title: 'Student Profile Editor', tech: ['React', 'Forms'],
    description: 'A validated form with photo preview, bio counter and skill tags, plus a 3-step registration wizard.',
    github: `${CODE}/student-profile-editor` },
  { id: 'shopping-cart', title: 'Shopping Cart', tech: ['React'],
    description: 'Add and remove products, change quantities and see a total computed from state.',
    github: `${CODE}/shopping-cart` },
  { id: 'portfolio-gallery', title: 'Portfolio Gallery', tech: ['React'],
    description: 'Project cards that can be filtered by technology.',
    github: `${CODE}/portfolio-gallery` },
  { id: 'joke-fetcher', title: 'Joke Fetcher', tech: ['JavaScript', 'API'],
    description: 'Loads jokes from an online API and keeps your favourites.',
    github: `${CODE}/WebPro/tree/main/week6homework`, demo: `${SITE}/WebPro/week6homework/index.html` },
];

// All the words on the site live here. Edit this file to update the content.

// ─── Site ───
export const SITE_URL = 'https://shashwatsingh.dev';
export const SITE_NAME = 'Shashwat Singh: combat robots and backend software';
export const SITE_DESCRIPTION =
  'Shashwat Singh builds combat robots and backend software in Lucknow. Winner of the 30 kg RoboWar at Prometeo 2026 and the 8 kg RoboWar at Technex 2026.';

export const IDENTITY = {
  name: 'Shashwat Singh',
  roles: ['Software Engineer', 'AI Systems Developer', 'Competitive Robotics Engineer'],
  headline: 'I build combat robots and backend software. Only one of them is supposed to break things.',
  intro:
    'Computer science undergraduate in Lucknow. Winner of the 30 kg RoboWar at Prometeo 2026, IIT Jodhpur.',
};

export const CONTACT = {
  github: 'https://github.com/ISHASHWAT-SINGHI',
  linkedin: 'https://www.linkedin.com/in/shashwat-singh-a36666262',
  email: 'shashwatsingh.dev.in@gmail.com',
  phone: '+91 9415176555',
  resume: '/resume/Shashwat_Singh_Resume.pdf',
};

// ─── Tale of the tape ───
export const TAPE = [
  { label: 'Fights out of', value: 'Lucknow, India' },
  { label: 'Weight classes', value: '30 kg and 8 kg' },
  { label: 'Stable', value: 'GROBOTS, the SRMCEM robotics club. I coordinate it.' },
  { label: 'Training', value: 'B.Tech in Computer Science, SRMCEM, since 2023' },
  { label: 'Writes', value: 'Python, TypeScript, JavaScript, C, C++ and SQL' },
  { label: 'Speaks', value: 'English and Hindi' },
];

// ─── Fight record ───
export const FIGHTS = [
  { result: 'Won', bout: '30 kg RoboWar', event: 'Prometeo, IIT Jodhpur', year: '2026' },
  { result: 'Won', bout: '8 kg RoboWar', event: 'Technex, IIT BHU', year: '2026' },
  { result: 'Gold', bout: 'Combat robotics', event: 'AKTU State', year: '2024' },
  { result: 'Gold', bout: 'Combat robotics and drone race', event: 'AKTU Zonal', year: '2024' },
];

// ─── Builds ───
export interface Build {
  title: string;
  summary: string;
  damage: string; // what went wrong or got hard, and what was done about it
  tech: string;
  github: string;
  live?: string;
}

export const BUILDS: Build[] = [
  {
    title: 'PiVault',
    summary:
      'A private cloud for the house, running on a Raspberry Pi 5 and a USB hard drive. Each user gets a quota, folders upload whole, and it mounts as a normal drive in Windows. Tailscale handles access from outside.',
    damage:
      'After a power cut, the Pi could boot without its drive, write everything to the SD card and crash. The fix is to lock the empty mount folder, so a missing drive now gives an error instead of a dead system.',
    tech: 'TypeScript, React, Node, Express, Nginx, Samba, Raspberry Pi',
    github: 'https://github.com/ISHASHWAT-SINGHI/PiVault',
  },
  {
    title: 'StockPro',
    summary:
      'Inventory and billing for a shop: purchases, sales, returns, credit notes, and a ledger for every customer and supplier.',
    damage:
      'Returns are harder than sales. A damaged item has to settle the customer’s account without going back on the shelf, so sellable and unsellable stock are counted separately. Purchases carry an idempotency key, so a retry never books the same invoice twice.',
    tech: 'Python, FastAPI, PostgreSQL, SQLAlchemy, React',
    github: 'https://github.com/ISHASHWAT-SINGHI/Stockmanagement_online',
    live: 'https://stockmanagement-online.vercel.app',
  },
  {
    title: 'Patent Intelligence Engine',
    summary:
      'Give it a PDF and it finds related research. It splits the document into chunks, turns them into embeddings, crawls new AI papers on arXiv and searches them by meaning instead of keywords.',
    damage:
      'Titles say too little about a paper, so it also reads the page behind each link and ranks it on its best-matching passage.',
    tech: 'Python, sentence-transformers, FAISS, PyMuPDF, Beautiful Soup',
    github: 'https://github.com/ISHASHWAT-SINGHI/patent-crawler',
  },
  {
    title: 'AI Contract Review',
    summary:
      'Splits a contract into clauses, labels each one, scores its risk and swaps the legalese for plain English. Every warning names the phrase that set it off.',
    damage:
      'LegalBERT is loaded, but it isn’t trained on these clause types yet. Until there is labelled data, keyword rules make the call.',
    tech: 'Python, Transformers, LegalBERT, PyPDF2',
    github: 'https://github.com/ISHASHWAT-SINGHI/legal-doc-analyzer',
  },
  {
    title: 'Flipzon Tracker',
    summary:
      '“A caffeine-fueled scraper that tirelessly sniffs out price drops across Amazon and Flipkart like a bloodhound on a budget. It doesn’t sleep. It doesn’t shop. It just scrapes. Relentlessly.”',
    damage:
      'It runs every morning on GitHub Actions, and won’t predict the best time to buy until it has at least 15 prices to go on.',
    tech: 'Python, Selenium, SQLite, scikit-learn',
    github: 'https://github.com/ISHASHWAT-SINGHI/flipzon-tracker',
  },
];

// ─── Outside the arena ───
export const OUTSIDE = [
  {
    title: '10+ workshops, 100+ students',
    detail: 'Run and mentored as Technical Lead of GeeksforGeeks SRMCEM, since 2023.',
  },
  { title: 'Drone instructor', detail: 'Taught the drone workshop at the Regional Science City.' },
  { title: 'Runner-up', detail: 'Code of Law Challenge 2026.' },
  { title: 'GATE 2026', detail: 'Qualified.' },
];

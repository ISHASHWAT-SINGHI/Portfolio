// All the words on the site live here. Edit this file to update the content.

// ─── Site ───
export const SITE_URL = 'https://shashwatsingh.dev';
export const SITE_NAME = 'Shashwat Singh: backend developer';
export const SITE_DESCRIPTION =
  'Shashwat Singh is a backend developer in Lucknow, working with Python, FastAPI, PostgreSQL and Node. Also builds combat robots, and won the 30 kg RoboWar at Prometeo 2026.';

export const IDENTITY = {
  name: 'Shashwat Singh',
  roles: ['Backend Developer', 'AI Systems Developer', 'Robotics Engineer'],
  headline: 'I’m a backend developer who also builds combat robots. I design both to take a hit.',
  intro: 'APIs, databases and self-hosted systems, in Python, FastAPI, PostgreSQL and Node.',
};

export const CONTACT = {
  github: 'https://github.com/ISHASHWAT-SINGHI',
  linkedin: 'https://www.linkedin.com/in/shashwat-singh-a36666262',
  email: 'shashwatsingh.dev.in@gmail.com',
  resume: '/resume/Shashwat_Singh_Resume.pdf',
};

// ─── One request, traced through StockPro (backend/routers/sales.py) ───
export const TRACE = {
  title: 'What happens when a shop makes one sale',
  request: 'POST /api/v1/sales',
  steps: [
    {
      name: 'Number the bill',
      detail: 'Lock this financial year’s counter, so two tills can’t print the same bill number.',
    },
    {
      name: 'Take the stock',
      detail: 'Use the oldest batches first. If there isn’t enough, refuse the whole sale.',
    },
    {
      name: 'Write the ledger',
      detail: 'Log every item that left the shelf, against the bill that took it.',
    },
    {
      name: 'Settle the money',
      detail: 'Record the payment and work out again what the customer still owes.',
    },
    {
      name: 'Commit, or undo it all',
      detail: 'It’s one transaction. If any step fails, the database never saw the sale.',
    },
  ],
  size: 'From StockPro: 64 endpoints and 26 tables on FastAPI and PostgreSQL.',
};

// ─── Stack ───
export const STACK = [
  { label: 'Languages', value: 'Python, TypeScript, JavaScript, SQL, C and C++' },
  { label: 'APIs', value: 'FastAPI, Express, Flask' },
  { label: 'Data', value: 'PostgreSQL, SQLAlchemy, Alembic, SQLite, FAISS' },
  { label: 'Servers', value: 'Linux, Nginx, PM2, Tailscale, GitHub Actions' },
  { label: 'AI', value: 'Transformers, sentence-transformers, scikit-learn, spaCy' },
  { label: 'Studying', value: 'B.Tech in Computer Science, SRMCEM Lucknow. GATE 2026 qualified.' },
];

// ─── Builds ───
export interface Build {
  title: string;
  summary: string;
  hardPart: string; // what went wrong or got hard, and what was done about it
  tech: string;
  github: string;
  live?: string;
}

export const BUILDS: Build[] = [
  {
    title: 'StockPro',
    summary:
      'Inventory and billing for a shop: purchases, sales, returns, credit notes, and a ledger for every customer and supplier.',
    hardPart:
      'Returns are harder than sales. A damaged item has to settle the customer’s account without going back on the shelf, so sellable and unsellable stock are counted separately. Purchases carry an idempotency key, so a retry never books the same invoice twice.',
    tech: 'Python, FastAPI, PostgreSQL, SQLAlchemy, React',
    github: 'https://github.com/ISHASHWAT-SINGHI/Stockmanagement_online',
    live: 'https://stockmanagement-online.vercel.app',
  },
  {
    title: 'PiVault',
    summary:
      'A private cloud for the house, running on a Raspberry Pi 5 and a USB hard drive. Each user gets a quota, folders upload whole, and it mounts as a normal drive in Windows. Tailscale handles access from outside.',
    hardPart:
      'After a power cut, the Pi could boot without its drive, write everything to the SD card and crash. The fix is to lock the empty mount folder, so a missing drive now gives an error instead of a dead system.',
    tech: 'TypeScript, React, Node, Express, Nginx, Samba, Raspberry Pi',
    github: 'https://github.com/ISHASHWAT-SINGHI/PiVault',
  },
  {
    title: 'Patent Intelligence Engine',
    summary:
      'Give it a PDF and it finds related research. It splits the document into chunks, turns them into embeddings, crawls new AI papers on arXiv and searches them by meaning instead of keywords.',
    hardPart:
      'Titles say too little about a paper, so it also reads the page behind each link and ranks it on its best-matching passage.',
    tech: 'Python, sentence-transformers, FAISS, PyMuPDF, Beautiful Soup',
    github: 'https://github.com/ISHASHWAT-SINGHI/patent-crawler',
  },
  {
    title: 'AI Contract Review',
    summary:
      'Splits a contract into clauses, labels each one, scores its risk and swaps the legalese for plain English. Every warning names the phrase that set it off.',
    hardPart:
      'LegalBERT is loaded, but it isn’t trained on these clause types yet. Until there is labelled data, keyword rules make the call.',
    tech: 'Python, Transformers, LegalBERT, PyPDF2',
    github: 'https://github.com/ISHASHWAT-SINGHI/legal-doc-analyzer',
  },
  {
    title: 'Flipzon Tracker',
    summary:
      '“A caffeine-fueled scraper that tirelessly sniffs out price drops across Amazon and Flipkart like a bloodhound on a budget. It doesn’t sleep. It doesn’t shop. It just scrapes. Relentlessly.”',
    hardPart:
      'It runs every morning on GitHub Actions, and won’t predict the best time to buy until it has at least 15 prices to go on.',
    tech: 'Python, Selenium, SQLite, scikit-learn',
    github: 'https://github.com/ISHASHWAT-SINGHI/flipzon-tracker',
  },
];

// ─── Away from the keyboard ───
export const FIGHTS = [
  { result: 'Won', bout: '30 kg RoboWar', event: 'Prometeo 2026, IIT Jodhpur' },
  { result: 'Won', bout: '8 kg RoboWar', event: 'Technex 2026, IIT BHU' },
  { result: 'Gold', bout: 'Combat robotics', event: 'AKTU State 2024' },
  { result: 'Gold', bout: 'Combat robotics and drone race', event: 'AKTU Zonal 2024' },
];

export const COMMUNITY = [
  'Technical Lead at GeeksforGeeks SRMCEM since 2023: 10+ workshops, 100+ students mentored.',
  'Coordinator of GROBOTS, the SRMCEM robotics club.',
  'Drone workshop instructor at the Regional Science City.',
  'Runner-up, Code of Law Challenge 2026.',
];

import { BatteryCharging, DraftingCompass, FileSearch, FileSpreadsheet, GraduationCap, Hammer, Landmark, LayoutDashboard, MailWarning, Map, MessageSquareText, MessagesSquare, Rocket, ScanLine, Search, ShieldCheck, ShoppingBag, SlidersHorizontal, Undo2, Users, UsersRound, WifiOff, Workflow, Banknote } from 'lucide-react'
import { RiOpenaiFill } from 'react-icons/ri'
import { SiClaude, SiDjango, SiDocker, SiFastapi, SiGithubactions, SiJavascript, SiJest, SiLaravel, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs, SiPhp, SiPostgresql, SiPython, SiReact, SiRedis, SiTailwindcss, SiTypeorm, SiTypescript, SiVite, SiVitest } from 'react-icons/si'

export const EMAIL = 'efeemmanuel2030@gmail.com'
export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('A role at our company')}`
export const GITHUB = 'https://github.com/efeemmanuel'
export const LINKEDIN = 'https://www.linkedin.com/in/efeemmanuel'
export const RESUME = '/Efe_Emmanuel_Obaro_Resume.pdf'

export const STATEMENT =
  'I find out what is really going wrong, who it affects and what it costs. Then I design the simplest system that fixes it, build it, and look after it in production.'

export const ATLAS_STEPS = [
  { image: '/images/atlas-map.webp', alt: 'Atlas live map of Lagos with riders marked on it', icon: Map, title: 'See every rider on one map', text: 'The office sees who is out, where they are and which phone has gone quiet, without a round of phone calls.' },
  { image: '/images/atlas-deliveries.webp', alt: 'Atlas list of the day’s deliveries with riders and cash to collect', icon: MessageSquareText, title: 'Turn a WhatsApp message into deliveries', text: 'AI reads the order, in English or Pidgin, and fills in the name, address, items and cash to collect. A person checks it before it is saved.' },
  { image: '/images/atlas-dashboard.webp', alt: 'Atlas dashboard with today’s numbers and the Ask Atlas box', icon: LayoutDashboard, title: 'Ask the business a question', text: 'An owner types “Who still has cash?” and gets an answer from their own records. Atlas checks every figure the AI writes against the database.' },
]

export const PROJECTS = [
  { name: 'ReferChain', kind: 'Healthcare', image: '/images/referchain.webp', size: [1600, 771], text: 'Replaces paper hospital referrals in Nigeria with one patient record that follows the patient to every facility.', tags: ['Django', 'React', 'PostgreSQL'], to: '/projects/referchain', live: 'https://referchain-frontend.vercel.app/' },
  { name: 'SyncFlow', kind: 'Team operations', image: '/images/syncflow.webp', size: [1600, 805], text: 'Gives a growing company one place for its teams, projects and tasks, with each role seeing only what it should.', tags: ['FastAPI', 'React', 'Redis'], to: '/projects/syncflow', live: 'https://syncflow-frontend-iota.vercel.app/' },
  { name: 'Olorimarket', kind: 'E-commerce', image: '/images/olorimarket.webp', size: [1400, 713], text: 'An online store for Adire and Ankara, from product listing to Paystack checkout. Built at Grapevine Innovate.', tags: ['Laravel', 'Paystack'], live: 'https://olorimarket.com/' },
  { name: 'Greencrest', kind: 'Real estate', image: '/images/greencrest.webp', size: [1400, 723], text: 'A property developer’s website, built to present its homes in Abuja to buyers.', tags: ['React', 'Tailwind CSS'], live: 'https://greencrestproperty.com/' },
]

export const EXPERIENCE = [
  {
    company: 'Dewinsight', role: 'Fullstack Software Engineer', dates: 'Nov 2026 – Present',
    products: [
      {
        icon: Landmark, name: 'Cernel CRM', about: 'A multi-tenant platform banks use to log, route and resolve customer complaints within agreed time limits.',
        points: [
          'Delivered case governance from a bank’s written requirements: corrections, review, overdue alerts and an exportable report for leadership.',
          'Helped roll the platform out to nearly 4,000+ users, and supported it once they were live.',
          'Built performance reports on response times and workload, per team and per person.',
          'Review teammates’ code and write a QA report for every fix I release.',
        ],
      },
    ],
  },
  {
    company: 'Grapevine Innovate', role: 'Fullstack Software Engineer, remote', dates: 'Nov 2022 – Oct 2026',
    products: [
      {
        icon: BatteryCharging, name: 'Fleevigo', about: 'A battery swap system for electric bikes, used by riders and swap partners.',
        points: [
          'Built QR scanning for batteries and bikes in the rider and partner apps.',
          'Built the bike hire-purchase loan feature, with payment schedules and M-Pesa callbacks.',
          'Worked on email and SMS notifications, and on CI/CD with Docker and GitHub Actions.',
        ],
      },
      { icon: ShoppingBag, name: 'Olorimarket', about: 'An e-commerce store. I built accounts, product listing, checkout and orders, integrated Paystack and made pages load faster.', link: 'https://olorimarket.com/' },
      { icon: GraduationCap, name: 'Above the Line', about: 'A Laravel study platform where lecturers set assignments and tests, with separate access for students.', link: 'https://study.abovetheline.net/' },
    ],
  },
]

export const PROBLEMS = [
  [
    { at: 'Cernel CRM', icon: UsersRound, title: 'Nearly 4,000+ users to move onto one system', text: 'Onboarded nearly 4,000+ users, optimised the code to cope with the volume, and fixed live issues as people came on.' },
    { at: 'Fleevigo', icon: ScanLine, title: 'QR scans failed on iPhones, with no error', text: 'I traced it to a browser security policy in Safari that blocked a script the scanner depended on.' },
    { at: 'Cernel CRM', icon: SlidersHorizontal, title: 'Every bank wanted different rules', text: 'I designed settings for rules, limits and approvers, so a bank changes its own process without waiting for a code release.' },
  ],
  [
    { at: 'Cernel CRM', icon: Undo2, title: 'A wrongly categorised case had no way back', text: 'Staff can now return it to whoever logged it. Each mistake is numbered and reviewed, and managers are alerted when one is overdue.' },
    { at: 'Fleevigo', icon: BatteryCharging, title: 'Battery swaps stopped when the hardware check was down', text: 'I added a manual confirmation: a new endpoint and a guided form in the partner app, so the rider could still leave with a battery.' },
    { at: 'ReferChain', icon: ShieldCheck, title: 'One hospital must never see another’s patients', text: 'Access is enforced in the database query itself, so it holds no matter which screen or endpoint asks.' },
  ],
  [
    { at: 'Fleevigo', icon: MailWarning, title: 'The cloud host blocked our email ports', text: 'I moved sending from SMTP to the SendGrid API, so it no longer depends on those ports.' },
    { at: 'Cernel CRM', icon: Users, title: 'Two people acted on the same case at once', text: 'I made sure the record stays correct whoever gets there first.' },
    { at: 'Cernel CRM', icon: FileSpreadsheet, title: 'A bank’s exports had the wrong numbers', text: 'The bank reported it. I followed the data back to where it went wrong and corrected the export.' },
    { at: 'Atlas', icon: WifiOff, title: 'Riders lose signal in the middle of a delivery', text: 'The rider’s page works offline, keeps what they did and sends it when the network returns. An action sent twice counts once.' },
  ],
]

export const PROCESS = [
  { icon: Search, title: 'Understand the problem', text: 'I talk to the people who have it and look at the records. What goes wrong, how often, and what does it cost?' },
  { icon: UsersRound, title: 'Know the users', text: 'Who touches this, on what device and what network? What does each of them need, and what should they never see?' },
  { icon: DraftingCompass, title: 'Break it down and design it', text: 'I map the data and the flow before the screens, then choose the simplest design that covers the whole problem.' },
  { icon: Hammer, title: 'Build and test', text: 'Database, backend and frontend, in small changes that are easy to review. I test each one the way a real user would break it.' },
  { icon: Rocket, title: 'Ship and support', text: 'I release it, watch it with real users, and trace every issue to its cause so it stays fixed.' },
]

export const BENEFITS = [
  { icon: Workflow, title: 'A feature owned from start to finish', text: 'I can take a request from the first conversation with a client to live support, across frontend, backend and database.' },
  { icon: FileSearch, title: 'Fixes that last', text: 'I work from logs, records and a reproduced bug. When I tell you the cause, I can show you the evidence.' },
  { icon: MessagesSquare, title: 'No chasing for updates', text: 'I spent nearly four years on a remote team. I write clear reports, raise problems early and explain them without jargon.' },
]

export const SKILLS = [
  ['Languages', [['TypeScript', SiTypescript], ['JavaScript', SiJavascript], ['Python', SiPython], ['PHP', SiPhp]]],
  ['Backend', [['Node.js', SiNodedotjs], ['NestJS', SiNestjs], ['TypeORM', SiTypeorm], ['Django', SiDjango], ['FastAPI', SiFastapi], ['Laravel', SiLaravel]]],
  ['Frontend', [['React', SiReact], ['Next.js', SiNextdotjs], ['Vite', SiVite], ['Tailwind CSS', SiTailwindcss]]],
  ['Data', [['PostgreSQL', SiPostgresql], ['MySQL', SiMysql], ['MongoDB', SiMongodb], ['Redis', SiRedis]]],
  ['Testing and delivery', [['Jest', SiJest], ['Vitest', SiVitest], ['Docker', SiDocker], ['GitHub Actions', SiGithubactions]]],
  ['AI tools', [['Claude', SiClaude], ['ChatGPT', RiOpenaiFill]]],
]

/** Problems that float in the opening. */
export const FLOATERS = [
  { icon: ScanLine, title: 'QR scans fail on iPhones', state: 'Solved', at: 'Fleevigo' },
  { icon: SlidersHorizontal, title: 'Every bank has its own rules', state: 'Solved', at: 'Cernel CRM' },
  { icon: Banknote, title: 'Who is holding the cash?', state: 'Solving now', at: 'Atlas' },
]

// All site content lives here. Edit this file to update the site.
export type Tone = 'a' | 'b' | 'c' | 'd';
export type Art = 'onboarding' | 'customer360' | 'bricks' | 'news' | 'subproducts' | 'table';

export interface Tech { name: string; icon: string }
export interface TimelineEntry { label: string; note: string; from: string; to?: string; kind: Tone }
export interface Certification { label: string; at: string }
export interface Job { company: string; when: string; role: string; points: string[] }
export interface Impact { label: string; where: string; value: number; min?: number }
export interface Project { art: Art; field: string; name: string; kind: string; text: string; note?: string; links?: [label: string, url: string][] }

interface Portfolio {
  email: string;
  tech: Tech[];
  timeline: TimelineEntry[];
  certs: Certification[];
  jobs: Job[];
  used: Record<string, string[]>;
  impact: Impact[];
  projects: Project[];
}

export const portfolio: Portfolio = {
  email: 'vishrut.vats.developer@gmail.com',
  tech: [
    { name: 'React', icon: 'react/react-original' },
    { name: 'Next.js', icon: 'nextjs/nextjs-original' },
    { name: 'TypeScript', icon: 'typescript/typescript-original' },
    { name: 'Python', icon: 'python/python-original' },
    { name: 'FastAPI', icon: 'fastapi/fastapi-original' },
    { name: 'Node.js', icon: 'nodejs/nodejs-original' },
    { name: 'Swift', icon: 'swift/swift-original' },
    { name: 'AWS', icon: 'amazonwebservices/amazonwebservices-plain-wordmark' },
    { name: 'MongoDB', icon: 'mongodb/mongodb-original' },
    { name: 'Azure DevOps', icon: 'azuredevops/azuredevops-original' },
  ],

  // Dates are 'YYYY-MM'. Leave `to` out for the current role.
  timeline: [
    { label: 'Razorpay', note: 'Software Engineer Intern', from: '2020-01', to: '2020-04', kind: 'b' },
    { label: 'PwC', note: 'Associate Software Engineer', from: '2020-09', to: '2024-06', kind: 'a' },
    { label: 'PwC', note: 'Senior Associate', from: '2024-07', to: '2024-10', kind: 'a' },
    { label: 'Publicis Sapient', note: 'Senior Associate Software Engineer', from: '2024-12', kind: 'c' },
  ],
  certs: [
    { label: 'Cloud Practitioner', at: '2021-05' },
    { label: 'Architect, Associate', at: '2024-04' },
    { label: 'Architect, Professional', at: '2025-07' },
  ],

  jobs: [
    { company: 'Publicis Sapient', when: 'Dec 2024 to present', role: 'Senior Associate Software Engineer, consulting on-site for Kotak Mahindra Bank', points: [
      'Leads engineering on Kotak FYN, the bank\u2019s corporate banking platform.',
      'Replaced legacy services with Python and FastAPI microservices for high-throughput B2B transactions.',
      'Set up Azure CI/CD pipelines that ship containerised services to production.',
    ] },
    { company: 'PwC', when: 'Sept 2020 to Oct 2024', role: 'Associate to Senior Associate Software Engineer, Fortune 500 clients', points: [
      'Delivered web and mobile products in React, React Native and Swift for banking, retail, healthcare and insurance.',
      'Built REST APIs and middleware in Python, FastAPI and Node.js.',
      'Appreciated by Kaiser Permanente and The Coca-Cola Company for clean code and architecture.',
    ] },
    { company: 'Razorpay', when: 'Jan to Apr 2020', role: 'Software Engineer Intern', points: [
      'Automated Virtual Private Address (VPA) verification and customer onboarding with Python.',
    ] },
  ],

  // Which technology was used where, from the resume and LinkedIn.
  used: {
    'Publicis Sapient': ['React', 'Next.js', 'Module Federation', 'Python', 'FastAPI', 'Azure CI/CD'],
    PwC: ['React', 'React Native', 'Swift', 'Python', 'FastAPI', 'Node.js', 'Reactflow and Recharts', 'Auth0', 'Jest'],
    Razorpay: ['Python'],
    'Side projects': ['React', 'React Native', 'JavaScript'],
  },

  // Percentages from the resume. `min` draws a range.
  impact: [
    { label: 'Legacy Objective-C code migrated to Swift', where: 'PwC', value: 67 },
    { label: 'Faster transaction processing', where: 'PwC', min: 15, value: 50 },
    { label: 'Faster detection of fraudulent transactions', where: 'Razorpay', value: 25 },
    { label: 'Faster screen loads on Customer 360', where: 'Publicis Sapient', value: 10 },
    { label: 'Growth in VPA creation', where: 'Razorpay', value: 10 },
  ],

  projects: [
    { art: 'onboarding', field: '#3454d1', name: 'Corporate onboarding', kind: 'Micro-frontend platform', text: 'Two products built from scratch for Kotak FYN and joined with React Module Federation. One onboarding flow now serves 500+ corporate accounts across 40+ corporate profiles.', note: 'Client work. The picture is an illustration, not the real screen.' },
    { art: 'customer360', field: '#0f8f86', name: 'Customer 360', kind: 'Banking web app', text: 'A server-rendered Next.js application that gives a 360-degree view of affluent customers, built with custom hooks and API routes.', note: 'Client work. The picture is an illustration, not the real screen.' },
    { art: 'bricks', field: '#e4572e', name: 'Red Brick White Brick', kind: 'Grid game, playable here', text: 'Tap a cell and it turns red; the last red one turns white again. Built in both React and React Native.', links: [['React code', 'https://github.com/vishrutvats-dev/red-brick-white-brick'], ['React Native code', 'https://github.com/vishrutvats-dev/react-native-red-brick-white-brick']] },
    { art: 'news', field: '#7a3fb0', name: 'News Communique', kind: 'Machine learning classifier', text: 'A three-person university project that reads news snippets and sorts them into categories such as sport, business, and science and technology.' },
    { art: 'subproducts', field: '#b8336a', name: 'Expand Sub Products', kind: 'Nested product list, playable here', text: 'Open a product to see its sub-products, down to any depth. One React component handles every level.', links: [['Product list code', 'https://github.com/vishrutvats-dev/react-next-machine-coding/tree/main/expand-sub-products']] },
    { art: 'table', field: '#2b7a4b', name: 'Table with Pagination', kind: 'Data table, playable here', text: 'Loads 95 products from a public API and shows them ten to a page. Built in React and TypeScript without a table library.', links: [['Table code', 'https://github.com/vishrutvats-dev/react-next-machine-coding/tree/main/table-with-pagination']] },
  ],
};

const placeTones: Record<string, Tone> = { 'Publicis Sapient': 'c', PwC: 'a', Razorpay: 'b', 'Side projects': 'd' };

/** CSS colour for a tone, and for the workplace that uses it. */
export const toneColor = (tone: Tone) => `var(--${tone})`;
export const placeColor = (place: string) => toneColor(placeTones[place] ?? 'd');

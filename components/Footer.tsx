import { portfolio } from '@/data/portfolio';

const links = [
  ['LinkedIn', 'https://www.linkedin.com/in/vishrut-vats/'],
  ['GitHub', 'https://github.com/vishrutvats-dev'],
  ['LeetCode', 'https://leetcode.com/u/vishrutvats'],
  ['Email', `mailto:${portfolio.email}`],
];

export function Footer() {
  return (
    <footer>
      <a className="up" href="#home" aria-label="Back to top">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8l5-5 5 5M3 13l5-5 5 5" /></svg>
      </a>
      <p>{links.map(([label, url]) => <a key={label} href={url}>{label}</a>)}</p>
      <p>Vishrut Vats, Bengaluru</p>
    </footer>
  );
}

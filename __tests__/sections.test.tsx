import { render, screen, within } from '@testing-library/react';
import Home from '@/app/page';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { ImpactChart } from '@/components/ImpactChart';
import { Projects } from '@/components/Projects';
import { portfolio } from '@/data/portfolio';

describe('Home', () => {
  it('has one main heading and a section for every menu link', () => {
    const { container } = render(<Home />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const links = within(screen.getByRole('navigation', { name: 'Main' })).getAllByRole('link');
    expect(links).toHaveLength(5);
    for (const link of links) expect(container.querySelector(link.getAttribute('href')!)).toBeInTheDocument();
  });
});

describe('Hero', () => {
  it('greets the visitor and links to the projects', () => {
    const { container } = render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Hello, I'm Vishrut.I'm a full-stack engineer.");
    expect(screen.getByRole('link', { name: 'View my work' })).toHaveAttribute('href', '#projects');
    expect(container).toMatchSnapshot();
  });
});

describe('About', () => {
  it('shows every technology', () => {
    const { container } = render(<About />);
    const tiles = screen.getByRole('list', { name: 'Technologies' });
    for (const { name } of portfolio.tech) expect(within(tiles).getByText(name)).toBeInTheDocument();
    expect(container.querySelectorAll('img')).toHaveLength(portfolio.tech.length);
    expect(container).toMatchSnapshot();
  });
});

describe('Experience', () => {
  it('shows every job with all of its points', () => {
    render(<Experience />);
    const jobs = screen.getAllByRole('article');
    expect(jobs).toHaveLength(portfolio.jobs.length);
    portfolio.jobs.forEach((job, i) => {
      expect(within(jobs[i]).getByRole('heading')).toHaveTextContent(job.company);
      expect(within(jobs[i]).getAllByRole('listitem')).toHaveLength(job.points.length);
    });
  });
});

describe('ImpactChart', () => {
  it('draws a plain value from zero and a range from its lower end', () => {
    const { container } = render(<ImpactChart />);
    const bars = [...container.querySelectorAll<HTMLElement>('.bar i')];
    expect(screen.getByText('67%')).toBeInTheDocument();
    expect(bars[0]).toHaveStyle({ left: '0%', width: '67%' });
    expect(screen.getByText('15 to 50%')).toBeInTheDocument();
    expect(bars[1]).toHaveStyle({ left: '15%', width: '35%' });
    expect(container).toMatchSnapshot();
  });
});

describe('Projects', () => {
  it('labels client pictures as illustrations and links the public code', () => {
    const { container } = render(<Projects />);
    expect(screen.getAllByRole('article')).toHaveLength(portfolio.projects.length);
    expect(screen.getAllByText(/illustration, not the real screen/)).toHaveLength(2);
    expect(screen.getAllByRole('img')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'React code' })).toHaveAttribute('href', 'https://github.com/vishrutvats-dev/red-brick-white-brick');
    for (const [name, folder] of [['Product list code', 'expand-sub-products'], ['Table code', 'table-with-pagination']]) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', `https://github.com/vishrutvats-dev/react-next-machine-coding/tree/main/${folder}`);
    }
    expect(container).toMatchSnapshot();
  });
});

describe('Footer', () => {
  it('links to each profile', () => {
    const { container } = render(<Footer />);
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/vishrut-vats/');
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', `mailto:${portfolio.email}`);
    expect(container).toMatchSnapshot();
  });
});

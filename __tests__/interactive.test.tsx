import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrickGame } from '@/components/BrickGame';
import { Contact } from '@/components/Contact';
import { Nav } from '@/components/Nav';
import { SkillGraph } from '@/components/SkillGraph';
import { Timeline } from '@/components/Timeline';
import { portfolio } from '@/data/portfolio';
import { buildMailto } from '@/lib/mailto';
import { FakeIntersectionObserver, FakeResizeObserver } from '../jest.setup';

// jsdom cannot open mail links, so the form is given an in-page link to follow instead
jest.mock('@/lib/mailto', () => ({ buildMailto: jest.fn(() => '#email-opened') }));

describe('BrickGame', () => {
  it('keeps exactly one brick red as you tap', async () => {
    const user = userEvent.setup();
    const { container } = render(<BrickGame />);
    const red = () => screen.getAllByRole('button', { pressed: true });
    expect(red()).toEqual([screen.getByRole('button', { name: 'Brick 5' })]);
    expect(container).toMatchSnapshot();

    await user.click(screen.getByRole('button', { name: 'Brick 1' }));
    expect(red()).toEqual([screen.getByRole('button', { name: 'Brick 1' })]);
  });
});

describe('SkillGraph', () => {
  const button = (name: string) => screen.getByRole('button', { name });

  it('lists each technology once and draws a line for every use', () => {
    const { container } = render(<SkillGraph />);
    const uses = Object.values(portfolio.used).flat();
    expect(screen.getAllByRole('button')).toHaveLength(Object.keys(portfolio.used).length + new Set(uses).size);

    act(() => FakeResizeObserver.instances[0].callback());
    expect(container.querySelectorAll('path')).toHaveLength(uses.length);
    expect(container).toMatchSnapshot();
  });

  it('traces a technology to its workplaces, then clears on a second click', async () => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    const { container } = render(<SkillGraph />);
    act(() => FakeResizeObserver.instances[0].callback());

    await user.click(button('FastAPI'));
    await user.unhover(button('FastAPI'));
    expect(button('FastAPI')).toHaveAttribute('aria-pressed', 'true');
    expect([...container.querySelectorAll('button.hit')].map((b) => b.textContent)).toEqual(['Publicis Sapient', 'PwC', 'FastAPI']);
    expect(container.querySelectorAll('path.hit')).toHaveLength(2);

    await user.click(button('FastAPI'));
    expect(button('FastAPI')).toHaveAttribute('aria-pressed', 'false');
  });

  it('traces a workplace to everything used there', async () => {
    const { container } = render(<SkillGraph />);
    await userEvent.click(button('Razorpay'));
    expect([...container.querySelectorAll('button.hit')].map((b) => b.textContent)).toEqual(['Razorpay', 'Python']);
  });
});

describe('Nav', () => {
  it('marks the section in view and stops watching when removed', () => {
    for (const id of ['home', 'projects']) document.body.append(Object.assign(document.createElement('section'), { id }));
    const { unmount } = render(<Nav />);
    const [spy] = FakeIntersectionObserver.instances;
    expect(spy.observe).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('link', { current: true })).toHaveTextContent('Home');

    act(() => spy.callback([
      { isIntersecting: false, target: document.getElementById('home')! },
      { isIntersecting: true, target: document.getElementById('projects')! },
    ]));
    expect(screen.getByRole('link', { current: true })).toHaveTextContent('Projects');

    unmount();
    expect(spy.disconnect).toHaveBeenCalled();
  });
});

describe('Timeline', () => {
  beforeEach(() => { jest.useFakeTimers().setSystemTime(new Date(2026, 11, 15)); });
  afterEach(() => { jest.useRealTimers(); });

  it('runs the current role up to the present month', () => {
    const { container } = render(<Timeline builtAt="2026-12" />);
    const current = [...container.querySelectorAll<HTMLElement>('.track i')].at(-1)!;
    expect(parseFloat(current.style.left) + parseFloat(current.style.width)).toBeCloseTo(100);
    expect(screen.getByText('2026')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('uses the visitor\u2019s date when the build is older', () => {
    jest.setSystemTime(new Date(2027, 5, 1));
    render(<Timeline builtAt="2026-12" />);
    expect(screen.getByText('2027')).toBeInTheDocument();
  });
});

describe('Contact', () => {
  afterEach(() => { window.location.hash = ''; });

  it('opens an email holding what the visitor typed', async () => {
    const user = userEvent.setup();
    const { container } = render(<Contact />);
    expect(container).toMatchSnapshot();
    await user.type(screen.getByLabelText('Name'), 'Asha');
    await user.type(screen.getByLabelText('Message'), 'Can we talk?');
    await user.click(screen.getByRole('button', { name: 'Open in email' }));
    expect(buildMailto).toHaveBeenCalledWith(portfolio.email, 'Asha', 'Can we talk?');
    expect(window.location.hash).toBe('#email-opened');
  });

  it('does nothing while a field is empty', async () => {
    jest.mocked(buildMailto).mockClear();
    render(<Contact />);
    await userEvent.type(screen.getByLabelText('Name'), 'Asha');
    await userEvent.click(screen.getByRole('button', { name: 'Open in email' }));
    expect(buildMailto).not.toHaveBeenCalled();
  });
});

import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrickGame } from '@/components/BrickGame';
import { Contact } from '@/components/Contact';
import { Nav } from '@/components/Nav';
import { ProductTable } from '@/components/ProductTable';
import { SkillGraph } from '@/components/SkillGraph';
import { SubProducts } from '@/components/SubProducts';
import { Timeline } from '@/components/Timeline';
import { portfolio } from '@/data/portfolio';
import { buildMailto } from '@/lib/mailto';
import { products } from '../e2e/products';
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

describe('SubProducts', () => {
  it('opens each level on its own and closes it again', async () => {
    const user = userEvent.setup();
    render(<SubProducts />);
    expect(screen.queryByText('Product 1.1')).not.toBeInTheDocument();

    for (const name of ['Product 1', 'Product 1.2', 'Product 1.2.1']) await user.click(screen.getByRole('button', { name }));
    expect(screen.getByText('Product 1.2.1.1')).toBeInTheDocument();
    expect(screen.queryByText('Product 2.1')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Product 1.1' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Product 1' }));
    expect(screen.queryByText('Product 1.1')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Product 1' })).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('ProductTable', () => {
  const ids = () => screen.getAllByRole('row').slice(1).map((row) => row.firstChild!.textContent);
  const reply = (response: object) => jest.mocked(fetch).mockResolvedValue(response as Response);

  it('moves through the pages and stops at both ends', async () => {
    const user = userEvent.setup();
    reply({ ok: true, json: async () => ({ products }) });
    render(<ProductTable />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading products');
    expect(await screen.findByRole('button', { name: 'Previous page' })).toBeDisabled();
    expect(ids()).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);

    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(ids()[0]).toBe('11');
    await user.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(ids()[0]).toBe('1');
    await user.click(screen.getByRole('button', { name: 'Page 10' }));
    expect(ids()).toEqual(['91', '92', '93', '94', '95']);
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  });

  it('says so when the products cannot be loaded', async () => {
    reply({ ok: false, status: 500 });
    render(<ProductTable />);
    expect(await screen.findByText(/could not be loaded/)).toBeInTheDocument();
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

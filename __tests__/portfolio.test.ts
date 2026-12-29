import { placeColor, portfolio, toneColor } from '@/data/portfolio';

const month = /^\d{4}-(0[1-9]|1[0-2])$/;

describe('portfolio data', () => {
  it('lists roles in order, with valid dates and only the last one still open', () => {
    const { timeline } = portfolio;
    timeline.forEach(({ from, to }, i) => {
      expect(from).toMatch(month);
      if (i < timeline.length - 1) {
        expect(to).toMatch(month);
        expect(to! >= from).toBe(true);
        expect(timeline[i + 1].from > to!).toBe(true);
      }
    });
    expect(timeline.at(-1)!.to).toBeUndefined();
  });

  it('dates every certification', () => {
    for (const { at } of portfolio.certs) expect(at).toMatch(month);
  });

  it('keeps every result between 0 and 100 percent, tied to a known workplace', () => {
    for (const { value, min = 0, where } of portfolio.impact) {
      expect(min).toBeGreaterThanOrEqual(0);
      expect(value).toBeGreaterThan(min);
      expect(value).toBeLessThanOrEqual(100);
      expect(Object.keys(portfolio.used)).toContain(where);
    }
  });

  it('uses https for every project link', () => {
    for (const [, url] of portfolio.projects.flatMap((p) => p.links ?? [])) expect(url).toMatch(/^https:\/\//);
  });

  it('gives each workplace its colour and falls back for unknown ones', () => {
    expect(toneColor('a')).toBe('var(--a)');
    expect(placeColor('PwC')).toBe('var(--a)');
    expect(placeColor('Somewhere else')).toBe('var(--d)');
  });
});

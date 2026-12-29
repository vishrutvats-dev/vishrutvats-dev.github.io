import { buildMailto } from '@/lib/mailto';

describe('buildMailto', () => {
  it('puts the name in the subject and signs the message', () => {
    const url = new URL(buildMailto('me@example.com', ' Asha ', ' Hello there '));
    expect(url.protocol).toBe('mailto:');
    expect(url.pathname).toBe('me@example.com');
    expect(url.searchParams.get('subject')).toBe('Portfolio message from Asha');
    expect(url.searchParams.get('body')).toBe('Hello there\n\nAsha');
  });

  it('escapes characters that would break the link', () => {
    const url = new URL(buildMailto('me@example.com', 'A&B', 'Is 50% ok? a=b&cc=x@example.com #1'));
    expect(url.searchParams.get('body')).toBe('Is 50% ok? a=b&cc=x@example.com #1\n\nA&B');
    expect(url.searchParams.has('cc')).toBe(false);
    expect(url.hash).toBe('');
  });
});

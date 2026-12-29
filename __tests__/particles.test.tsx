import { act, fireEvent, render } from '@testing-library/react';
import { ParticleNetwork } from '@/components/ParticleNetwork';
import { FakeIntersectionObserver, FakeResizeObserver } from '../jest.setup';

describe('ParticleNetwork', () => {
  const names = ['clearRect', 'beginPath', 'moveTo', 'lineTo', 'stroke', 'arc', 'fill', 'setTransform'] as const;
  const context = () => Object.fromEntries(names.map((n) => [n, jest.fn()])) as Record<(typeof names)[number], jest.Mock>;
  let frames: FrameRequestCallback[];

  beforeEach(() => {
    frames = [];
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => frames.push(cb));
    jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
    jest.spyOn(HTMLCanvasElement.prototype, 'clientWidth', 'get').mockReturnValue(800);
    jest.spyOn(HTMLCanvasElement.prototype, 'clientHeight', 'get').mockReturnValue(600);
  });
  afterEach(() => jest.restoreAllMocks());

  const start = (reducedMotion = false) => {
    const g = context();
    HTMLCanvasElement.prototype.getContext = jest.fn().mockReturnValue(g);
    window.matchMedia = jest.fn().mockReturnValue({ matches: reducedMotion });
    const view = render(<section><ParticleNetwork /></section>);
    act(() => FakeResizeObserver.instances[0].callback());
    return { g, ...view };
  };

  it('draws the monogram and keeps animating while it is on screen', () => {
    const { g, container } = start();
    fireEvent.pointerMove(container.querySelector('section')!, { clientX: 400, clientY: 300 });
    frames[0](16);
    // 4 strokes of 46 dots, plus the ones that drift
    expect(g.arc).toHaveBeenCalledTimes(4 * 46 + Math.ceil((800 * 600) / 16000));
    expect(frames).toHaveLength(2);

    FakeIntersectionObserver.instances[0].callback([{ isIntersecting: false }]);
    frames[1](32);
    expect(frames).toHaveLength(2);
  });

  it('draws a single still frame when the visitor prefers reduced motion', () => {
    const { g } = start(true);
    frames[0](16);
    expect(g.clearRect).toHaveBeenCalledTimes(1);
    expect(g.lineTo).toHaveBeenCalled();
    expect(frames).toHaveLength(1);
  });

  it('cleans up when removed', () => {
    const { unmount } = start();
    unmount();
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
    expect(FakeResizeObserver.instances[0].disconnect).toHaveBeenCalled();
    expect(FakeIntersectionObserver.instances[0].disconnect).toHaveBeenCalled();
  });
});

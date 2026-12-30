import '@testing-library/jest-dom';

// jsdom has no layout engine, so it leaves out these browser APIs.
// Each fake keeps its instances, which lets a test fire the callback itself.
export class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = [];
  observe = jest.fn();
  unobserve = jest.fn();
  disconnect = jest.fn();
  constructor(public callback: (entries: Partial<IntersectionObserverEntry>[]) => void) {
    FakeIntersectionObserver.instances.push(this);
  }
}

export class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  observe = jest.fn();
  unobserve = jest.fn();
  disconnect = jest.fn();
  constructor(public callback: () => void) {
    FakeResizeObserver.instances.push(this);
  }
}

beforeEach(() => {
  FakeIntersectionObserver.instances = [];
  FakeResizeObserver.instances = [];
  Object.assign(globalThis, { IntersectionObserver: FakeIntersectionObserver, ResizeObserver: FakeResizeObserver });
  globalThis.fetch = jest.fn(() => new Promise<Response>(() => {})); // never answers unless a test says so
  window.matchMedia = jest.fn().mockReturnValue({ matches: false });
  HTMLCanvasElement.prototype.getContext = jest.fn().mockReturnValue(null);
});

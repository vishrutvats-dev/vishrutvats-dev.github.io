import { ParticleNetwork } from './ParticleNetwork';

export function Hero() {
  return (
    <section id="home" className="hero">
      <ParticleNetwork />
      <div>
        <h1>
          Hello, I&apos;m <em>Vishrut</em>.<br />
          I&apos;m a full-stack engineer.
        </h1>
        <a className="btn" href="#projects">
          View my work{' '}
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3 8.5l5 5 5-5" /></svg>
        </a>
      </div>
    </section>
  );
}

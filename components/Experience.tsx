import { portfolio } from '@/data/portfolio';
import { ImpactChart } from './ImpactChart';
import { SkillGraph } from './SkillGraph';
import { Timeline } from './Timeline';

export function Experience() {
  const builtAt = new Date().toISOString().slice(0, 7);
  return (
    <section id="experience" className="wrap">
      <h2>Experience</h2>
      <Timeline builtAt={builtAt} />
      <div className="jobs">
        {portfolio.jobs.map((job) => (
          <article key={job.company}>
            <h3>{job.company}</h3>
            <p>{job.when}</p>
            <p>{job.role}</p>
            <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="charts">
        <figure>
          <figcaption><h3>What I used where</h3><p>Pick a workplace or a technology to trace it.</p></figcaption>
          <SkillGraph />
        </figure>
        <figure>
          <figcaption><h3>Measured results</h3><p>Percentages, each measured on its own project.</p></figcaption>
          <ImpactChart />
        </figure>
      </div>
    </section>
  );
}

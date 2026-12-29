import { portfolio } from '@/data/portfolio';

const ICONS = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';
const { tech } = portfolio;
const columns = [tech.slice(0, 3), tech.slice(3, 7), tech.slice(7)];

const stats = [
  ['6', 'years building software'],
  ['500+', 'corporate accounts onboarded'],
  ['2', 'active AWS architect certifications'],
];

export function About() {
  return (
    <section id="about" className="wrap">
      <h2>About</h2>
      <div className="about">
        <div>
          <dl className="stats">
            {stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <p>I build banking products end to end: React and Next.js on the front, Python and FastAPI behind them, and the pipelines that ship both. I currently lead engineering on a corporate banking platform in Bengaluru.</p>
          <p>Before that I spent four years at PwC on web and mobile apps for Fortune 500 clients. Outside client work I practise data structures and algorithms, explore AI, and turn up at React Bangalore and AWS user group meetups.</p>
          <p>B.E. in Information Science and Engineering, M.S. Ramaiah Institute of Technology, 2016 to 2020.</p>
        </div>
        <ul className="tiles" aria-label="Technologies">
          {columns.map((column) => (
            <li key={column[0].name}>
              <ul>
                {column.map(({ name, icon }) => (
                  <li key={name}>
                    <img className={name === 'Next.js' ? 'mono' : undefined} src={`${ICONS}/${icon}.svg`} alt="" width={44} height={44} loading="lazy" />
                    {name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

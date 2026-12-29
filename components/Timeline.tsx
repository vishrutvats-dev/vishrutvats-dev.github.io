'use client';

import { type CSSProperties, useEffect, useState } from 'react';
import { portfolio, toneColor } from '@/data/portfolio';

const START = 2020;

/** The page is static, so it renders with the build month and then moves to the visitor's month. */
export function Timeline({ builtAt }: { builtAt: string }) {
  const [today, setToday] = useState(builtAt);
  useEffect(() => {
    const now = new Date();
    setToday(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`);
  }, []);

  const years = Number(today.slice(0, 4)) + 1 - START;
  const position = (month: string, end = false) => {
    const [y, m] = month.split('-').map(Number);
    return ((y - START + (m - (end ? 0 : 1)) / 12) / years) * 100;
  };

  return (
    <div className="timeline" style={{ '--n': years } as CSSProperties}>
      {portfolio.timeline.map(({ label, note, from, to, kind }) => {
        const left = position(from);
        const style = { left: `${left}%`, width: `${position(to ?? today, true) - left}%`, '--k': toneColor(kind) } as CSSProperties;
        return (
          <div className="row" key={from}>
            <p>{label}<small>{note}</small></p>
            <div className="track"><i style={style} /></div>
          </div>
        );
      })}
      <div className="row">
        <p>AWS certifications<small>Shown when first earned</small></p>
        <div className="track pins">
          {portfolio.certs.map(({ label, at }, i) => {
            const left = position(at);
            return <b key={label} className={left > 45 ? 'flip' : undefined} style={{ left: `${left}%`, top: i * 28 + 4 }}>{label}</b>;
          })}
        </div>
      </div>
      <div className="row" aria-hidden="true">
        <p />
        <div className="track ax">
          {Array.from({ length: years }, (_, i) => <span key={i} style={{ left: `${(i / years) * 100}%` }}>{START + i}</span>)}
        </div>
      </div>
    </div>
  );
}

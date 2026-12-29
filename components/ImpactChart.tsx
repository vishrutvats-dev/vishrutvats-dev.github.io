import type { CSSProperties } from 'react';
import { placeColor, portfolio } from '@/data/portfolio';

export function ImpactChart() {
  return (
    <div className="impact">
      {portfolio.impact.map(({ label, where, value, min = 0 }) => (
        <div key={label}>
          <p>
            <span>{label}<small>{where}</small></span>
            <b>{min ? `${min} to ${value}%` : `${value}%`}</b>
          </p>
          <div className="bar"><i style={{ left: `${min}%`, width: `${value - min}%`, '--k': placeColor(where) } as CSSProperties} /></div>
        </div>
      ))}
    </div>
  );
}

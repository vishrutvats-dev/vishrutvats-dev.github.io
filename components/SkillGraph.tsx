'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { placeColor, portfolio } from '@/data/portfolio';

const { used } = portfolio;
const places = Object.keys(used);
const skills = [...new Set(Object.values(used).flat())];
const links = places.flatMap((place) => used[place].map((skill) => ({ place, skill })));

export function SkillGraph() {
  const root = useRef<HTMLDivElement>(null);
  const nodes = useRef(new Map<string, HTMLButtonElement>());
  const [curves, setCurves] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? picked;

  // The curves join real button positions, so measure again whenever the layout changes
  useEffect(() => {
    const graph = root.current;
    if (!graph) return;
    const observer = new ResizeObserver(() => {
      const box = graph.getBoundingClientRect();
      setCurves(links.map(({ place, skill }) => {
        const a = nodes.current.get(place)!.getBoundingClientRect(), b = nodes.current.get(skill)!.getBoundingClientRect();
        const x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top, mid = (x1 + x2) / 2;
        return `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
      }));
    });
    observer.observe(graph);
    return () => observer.disconnect();
  }, []);

  const isHit = (name: string) =>
    name === active || links.some((l) => (l.place === active && l.skill === name) || (l.skill === active && l.place === name));

  const node = (name: string, color?: string) => (
    <button
      key={name}
      type="button"
      ref={(el) => { if (el) nodes.current.set(name, el); else nodes.current.delete(name); }}
      className={isHit(name) ? 'hit' : undefined}
      style={color ? ({ '--k': color } as CSSProperties) : undefined}
      aria-pressed={picked === name}
      onClick={() => setPicked(picked === name ? null : name)}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(name); }}
    >
      {name}
    </button>
  );

  return (
    <div ref={root} className={active ? 'graph on' : 'graph'} onPointerLeave={() => setHovered(null)}>
      <svg aria-hidden="true">
        {curves.map((d, i) => {
          const { place, skill } = links[i];
          return <path key={`${place}-${skill}`} d={d} stroke={placeColor(place)} className={active === place || active === skill ? 'hit' : undefined} />;
        })}
      </svg>
      <div className="l">{places.map((place) => node(place, placeColor(place)))}</div>
      <div className="r">{skills.map((skill) => node(skill))}</div>
    </div>
  );
}

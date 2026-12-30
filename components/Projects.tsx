import type { ComponentType, CSSProperties } from 'react';
import { type Art, portfolio } from '@/data/portfolio';
import { BrickGame } from './BrickGame';
import { ProductTable } from './ProductTable';
import { Customer360Art, NewsArt, OnboardingArt } from './ProjectArt';
import { SubProducts } from './SubProducts';

const pictures: Record<Art, ComponentType> = {
  onboarding: OnboardingArt,
  customer360: Customer360Art,
  bricks: BrickGame,
  news: NewsArt,
  subproducts: SubProducts,
  table: ProductTable,
};

export function Projects() {
  return (
    <section id="projects">
      <h2 className="wrap">Projects</h2>
      <div>
        {portfolio.projects.map(({ art, field, name, kind, text, note, links }) => {
          const Picture = pictures[art];
          return (
            <article className="proj" key={name} style={{ '--f': field } as CSSProperties}>
              <div className="shot"><Picture /></div>
              <div className="info">
                <h3>{name}<span>{kind}</span></h3>
                <p>{text}</p>
                {note && <p className="note">{note}</p>}
                {links?.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

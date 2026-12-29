'use client';

import { useEffect, useState } from 'react';

const SECTIONS = ['home', 'about', 'experience', 'projects', 'contact'];

export function Nav() {
  const [current, setCurrent] = useState('home');

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id); },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of SECTIONS) {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    }
    return () => spy.disconnect();
  }, []);

  return (
    <nav className="nav" aria-label="Main">
      {SECTIONS.map((id) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>
          {id[0].toUpperCase() + id.slice(1)}
        </a>
      ))}
    </nav>
  );
}

'use client';

import { useState } from 'react';
import products from '@/data/subProducts.json';

interface Product { id: string; name: string; product: Product[] }

/** A product tree of any depth: each product with sub-products opens and closes on its own. */
export function SubProducts() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setOpen((now) => ({ ...now, [id]: !now[id] }));

  const rows = (items: Product[]) => (
    <ul>
      {items.map(({ id, name, product }) => (
        <li key={id}>
          {product.length > 0
            ? <button type="button" aria-expanded={!!open[id]} onClick={() => toggle(id)}>{name}</button>
            : <span>{name}</span>}
          {open[id] && rows(product)}
        </li>
      ))}
    </ul>
  );

  return <div className="tree" role="group" aria-label="Expandable product list">{rows(products)}</div>;
}

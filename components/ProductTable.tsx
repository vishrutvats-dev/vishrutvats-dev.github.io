'use client';

import { useEffect, useState } from 'react';

interface Product { id: number; brand?: string; category: string; price: number; rating: number }

const SOURCE = 'https://dummyjson.com/products?limit=95&select=brand,category,price,rating';
const PER_PAGE = 10;

/** Products from a public API, ten to a page. */
export function ProductTable() {
  const [products, setProducts] = useState<Product[]>([]);
  const [failed, setFailed] = useState(false);
  const [page, setPage] = useState(1);
  const pages = Math.ceil(products.length / PER_PAGE);

  useEffect(() => {
    const request = new AbortController();
    fetch(SOURCE, { signal: request.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Products request failed: ${res.status}`);
        return res.json();
      })
      .then((data: { products: Product[] }) => setProducts(data.products))
      .catch(() => { if (!request.signal.aborted) setFailed(true); });
    return () => request.abort();
  }, []);

  return (
    <div className="pager" role="group" aria-label="Product table with pages">
      <div className="rows" role="region" aria-label="Products" tabIndex={0}>
        <table>
          <thead><tr>{['Id', 'Brand', 'Category', 'Price', 'Rating'].map((name) => <th key={name} scope="col">{name}</th>)}</tr></thead>
          <tbody>
            {products.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(({ id, brand, category, price, rating }) => (
              <tr key={id}><td>{id}</td><td>{brand ?? '-'}</td><td>{category}</td><td>{price}</td><td>{rating}</td></tr>
            ))}
          </tbody>
        </table>
        {pages === 0 && <p role="status">{failed ? 'The products could not be loaded. Please try again later.' : 'Loading products'}</p>}
      </div>
      {pages > 0 && (
        <nav aria-label="Table pages">
          <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}>◀</button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" aria-label={`Page ${i + 1}`} aria-current={page === i + 1 ? 'page' : undefined} onClick={() => setPage(i + 1)}>{i + 1}</button>
          ))}
          <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => setPage(page + 1)}>▶</button>
        </nav>
      )}
    </div>
  );
}

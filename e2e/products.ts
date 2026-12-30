/** Stand-in for the public product API: 95 products, as the real request returns. */
export const products = Array.from({ length: 95 }, (_, i) => ({
  id: i + 1, brand: i % 10 === 9 ? undefined : `Brand ${i + 1}`, category: 'beauty', price: i + 0.99, rating: 4.5,
}));

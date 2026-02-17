import { getProducts } from "../data/productLookup.js";

const MAX_SUGGESTIONS = 5;

export function getSuggestions(query) {
  const products = getProducts();
  if (!query || !products.length) return [];

  const q = query.toLowerCase().trim();

  const suggestions = products.filter(product => {
    const p = product.toLowerCase();

    if (p.includes(q)) return true;

    const qTokens = q.split(" ");
    const pTokens = p.split(" ");

    return qTokens.some(t => pTokens.includes(t));
  });

  return suggestions.slice(0, MAX_SUGGESTIONS);
}

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=12';

export async function getProducts() {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error('Unable to load products.');
  }

  const data = await response.json();
  return data.products;
}

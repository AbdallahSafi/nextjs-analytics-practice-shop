export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 79.99,
    category: 'Electronics',
    description: 'High-quality wireless headphones with noise cancellation.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
  },
  {
    id: '2',
    name: 'Laptop Stand',
    price: 39.99,
    category: 'Office',
    description: 'Adjustable aluminum laptop stand for ergonomic workspace.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop',
  },
  {
    id: '3',
    name: 'USB-C Hub',
    price: 49.99,
    category: 'Electronics',
    description: '7-in-1 USB-C hub with multiple connectivity options.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=300&fit=crop',
  },
  {
    id: '4',
    name: 'Mechanical Keyboard',
    price: 129.99,
    category: 'Electronics',
    description: 'RGB mechanical keyboard with Cherry MX switches.',
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=300&fit=crop',
  },
  {
    id: '5',
    name: 'Mouse Pad',
    price: 24.99,
    category: 'Office',
    description: 'Premium quality mouse pad with non-slip base.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop',
  },
  {
    id: '6',
    name: 'Monitor Light Bar',
    price: 69.99,
    category: 'Office',
    description: 'Smart monitor light bar to reduce eye strain.',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=300&h=300&fit=crop',
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}


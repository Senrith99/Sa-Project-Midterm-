export type Product = {
  id: string;
  name: string;
  price: number;
  gender: 'Women' | 'Men' | 'Unisex';
  image: string;
  description: string;
};

/**
 * A simple in‑memory product catalogue.  In a real application you would
 * retrieve products from your database via a controller and pass them
 * through Inertia to the Vue pages.
 */
export const products: Product[] = [
  {
    id: 'ring-aurora',
    name: 'Aurora Diamond Ring',
    price: 320,
    gender: 'Women',
    image: '/placeholder.svg',
    description: '14k gold band with ethically sourced diamonds.',
  },
  {
    id: 'bracelet-link',
    name: 'Classic Link Bracelet',
    price: 180,
    gender: 'Unisex',
    image: '/placeholder.svg',
    description: 'Hand‑polished links with secure clasp.',
  },
  {
    id: 'necklace-pearl',
    name: 'Pearl Pendant Necklace',
    price: 210,
    gender: 'Women',
    image: '/placeholder.svg',
    description: 'Freshwater pearl with minimalist chain.',
  },
  {
    id: 'ring-matte',
    name: 'Matte Signet Ring',
    price: 150,
    gender: 'Men',
    image: '/placeholder.svg',
    description: 'Matte finish signet for a modern look.',
  },
  {
    id: 'earring-huggie',
    name: 'Gold Huggie Earrings',
    price: 95,
    gender: 'Women',
    image: '/placeholder.svg',
    description: 'Lightweight everyday huggies.',
  },
  {
    id: 'chain-rope',
    name: 'Rope Chain Necklace',
    price: 130,
    gender: 'Unisex',
    image: '/placeholder.svg',
    description: 'Textured rope chain, versatile styling.',
  },
];
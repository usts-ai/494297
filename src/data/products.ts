export type Product = {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  category: string;
  color: string;
  image: string;
  tag?: string;
};

export const brands = [
  'Nike',
  'Adidas',
  'New Balance',
  'Puma',
  'Converse',
  'Vans',
  'Asics',
  'Reebok',
];

export const categories = [
  {
    id: 'sneakers',
    label: 'Sneakers',
    image:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=80',
  },
  {
    id: 'running',
    label: 'Running',
    image:
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=900&q=80',
  },
  {
    id: 'urbain',
    label: 'Urbain',
    image:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=80',
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=80',
  },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Pulse Runner Rouge',
    brand: 'Nike',
    price: 149,
    oldPrice: 189,
    category: 'running',
    color: 'Rouge',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    tag: 'Best-seller',
  },
  {
    id: 2,
    name: 'Nova Court Vert',
    brand: 'Nike',
    price: 129,
    category: 'sneakers',
    color: 'Vert',
    image:
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
    tag: 'Nouveau',
  },
  {
    id: 3,
    name: 'Spectrum Multicolor',
    brand: 'Nike',
    price: 159,
    category: 'sneakers',
    color: 'Multicolore',
    image:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80',
  },
  {
    id: 4,
    name: 'Heritage Camel',
    brand: 'Vans',
    price: 99,
    oldPrice: 119,
    category: 'urbain',
    color: 'Camel',
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
  },
  {
    id: 5,
    name: 'Prism Soft',
    brand: 'Adidas',
    price: 119,
    category: 'lifestyle',
    color: 'Pastel',
    image:
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80',
    tag: 'Édition limitée',
  },
  {
    id: 6,
    name: 'Cloud Walker',
    brand: 'New Balance',
    price: 139,
    category: 'lifestyle',
    color: 'Blanc',
    image:
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&q=80',
  },
  {
    id: 7,
    name: 'Air Max Urbain',
    brand: 'Nike',
    price: 169,
    category: 'urbain',
    color: 'Bleu',
    image:
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=80',
    tag: 'Promo',
  },
  {
    id: 8,
    name: 'Jordan High Retro',
    brand: 'Nike',
    price: 189,
    category: 'sneakers',
    color: 'Rouge',
    image:
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80',
  },
];

export const lookbook = [
  {
    title: 'Collection Été',
    subtitle: 'Légèreté et contraste',
    image:
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=1200&q=80',
  },
  {
    title: 'Street Session',
    subtitle: 'Le rythme de la ville',
    image:
      'https://images.unsplash.com/photo-1539185441755-769473a23570?w=1200&q=80',
  },
];

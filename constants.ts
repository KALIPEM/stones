
import { Product, Project, MaterialType, FinishType, ApplicationType } from './types';

export const MATERIALS: MaterialType[] = ['Marble', 'Granite', 'Tiles', 'Quartz', 'Stone'];
export const FINISHES: FinishType[] = ['Polished', 'Matte', 'Glossy', 'Honed', 'Satin'];
export const APPLICATIONS: ApplicationType[] = ['Flooring', 'Wall', 'Bathroom', 'Kitchen', 'Outdoor', 'Staircase'];
export const COLORS = ['White', 'Beige', 'Grey', 'Black', 'Green', 'Brown', 'Blue'];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Statuary White Marble',
    category: 'Marble',
    material: 'Natural Italian Marble',
    finish: ['Polished', 'Honed'],
    sizes: ['Slabs', '600x600mm', '800x800mm'],
    thickness: '18mm - 20mm',
    applications: ['Flooring', 'Wall', 'Bathroom'],
    images: ['https://picsum.photos/seed/marble1/800/800', 'https://picsum.photos/seed/marble2/800/800'],
    description: 'An exquisite Italian marble with deep grey veining on a pristine white background. Perfect for luxury flooring and accent walls.',
    isPremium: true,
    isImported: true,
    priceRange: 'Premium'
  },
  {
    id: 'p2',
    name: 'Jet Black Granite',
    category: 'Granite',
    material: 'Absolute Black Granite',
    finish: ['Polished', 'Satin', 'Matte'],
    sizes: ['Slabs', 'Countertops', 'Custom'],
    thickness: '20mm',
    applications: ['Kitchen', 'Flooring', 'Outdoor'],
    images: ['https://picsum.photos/seed/granite1/800/800', 'https://picsum.photos/seed/granite2/800/800'],
    description: 'A consistent, deep black granite known for its durability and timeless elegance. Ideal for heavy-duty kitchen countertops.',
    isBestSeller: true,
    priceRange: 'Mid'
  },
  {
    id: 'p3',
    name: 'Terra Beige Vitrified',
    category: 'Tiles',
    material: 'Double Charged Vitrified',
    finish: ['Glossy'],
    sizes: ['600x600mm', '1200x600mm'],
    thickness: '9mm',
    // Fix: Changed 'Commercial' (invalid ApplicationType) to 'Wall' to satisfy the defined ApplicationType enum.
    applications: ['Flooring', 'Wall'],
    images: ['https://picsum.photos/seed/tile1/800/800'],
    description: 'High-strength vitrified tiles with a warm beige tone. Cost-effective and extremely low maintenance for high-traffic areas.',
    priceRange: 'Budget'
  },
  {
    id: 'p4',
    name: 'Carrara Mist Quartz',
    category: 'Quartz',
    material: 'Engineered Stone',
    finish: ['Polished'],
    sizes: ['Slabs'],
    thickness: '15mm - 20mm',
    applications: ['Kitchen', 'Bathroom', 'Wall'],
    images: ['https://picsum.photos/seed/quartz1/800/800'],
    description: 'The beauty of Carrara marble with the strength of engineered quartz. Non-porous and scratch-resistant.',
    isImported: true,
    priceRange: 'Mid'
  },
  {
    id: 'p5',
    name: 'Royal Botticino',
    category: 'Marble',
    material: 'Italian Marble',
    finish: ['Polished'],
    sizes: ['Slabs'],
    thickness: '18mm',
    applications: ['Flooring', 'Wall'],
    images: ['https://picsum.photos/seed/botticino1/800/800'],
    description: 'A classic Italian marble with a cream base and light brown veins. Adds warmth and luxury to any living space.',
    isPremium: true,
    isImported: true,
    priceRange: 'Premium'
  },
  {
    id: 'p6',
    name: 'Arctic White GVT',
    category: 'Tiles',
    material: 'Glazed Vitrified Tile',
    finish: ['Matte', 'Honed'],
    sizes: ['600x1200mm', '800x1600mm'],
    thickness: '10mm',
    applications: ['Wall', 'Bathroom', 'Outdoor'],
    images: ['https://picsum.photos/seed/tile3/800/800'],
    description: 'Large format tiles with a sleek matte finish. Perfect for modern bathroom walls and elevation.',
    isBestSeller: true,
    priceRange: 'Mid'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'pr1',
    title: 'Modern Minimalist Villa',
    category: 'Residential',
    location: 'Beverly Hills, CA',
    materialsUsed: ['Statuary White Marble', 'Carrara Mist Quartz'],
    images: ['https://picsum.photos/seed/v1/1200/800', 'https://picsum.photos/seed/v2/1200/800']
  },
  {
    id: 'pr2',
    title: 'Skyline Corporate Suites',
    category: 'Commercial',
    location: 'Downtown, NY',
    materialsUsed: ['Jet Black Granite', 'Terra Beige Vitrified'],
    images: ['https://picsum.photos/seed/c1/1200/800']
  }
];

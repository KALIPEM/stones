
export type MaterialType = 'Marble' | 'Granite' | 'Tiles' | 'Quartz' | 'Stone';
export type FinishType = 'Polished' | 'Matte' | 'Glossy' | 'Honed' | 'Satin';
export type ApplicationType = 'Flooring' | 'Wall' | 'Bathroom' | 'Kitchen' | 'Outdoor' | 'Staircase';

export interface Product {
  id: string;
  name: string;
  category: MaterialType;
  material: string;
  finish: FinishType[];
  sizes: string[];
  thickness: string;
  applications: ApplicationType[];
  images: string[];
  description: string;
  isBestSeller?: boolean;
  isPremium?: boolean;
  isImported?: boolean;
  priceRange?: 'Budget' | 'Mid' | 'Premium';
}

export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial';
  location: string;
  materialsUsed: string[];
  images: string[];
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  productInterested?: string;
  location: string;
  requirementType: 'Home' | 'Office' | 'Project';
  message: string;
  timestamp: number;
}

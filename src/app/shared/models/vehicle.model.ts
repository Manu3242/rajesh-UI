export interface Vehicle {
  id: number;
  brand: string;
  model: string;
  variant: string;
  year: number;
  price: number;
  fuel: string;
  transmission: string;
  mileage: number;
  ownerType: string;
  location: string;
  color: string;
  registrationState: string;
  insurance: string;
  description: string;
  features: string[];
  image: string;
  featured: boolean;
  published: boolean;
  status: 'Active' | 'Inactive';
}

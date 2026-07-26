import { Injectable, signal } from '@angular/core';
import { Vehicle } from '../../shared/models/vehicle.model';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private readonly vehiclesSignal = signal<Vehicle[]>([
    {
      id: 1,
      brand: 'BMW',
      model: 'M4',
      variant: 'Competition',
      year: 2022,
      price: 7850000,
      fuel: 'Petrol',
      transmission: 'Automatic',
      mileage: 18000,
      ownerType: 'First Owner',
      location: 'Mumbai',
      color: 'Black',
      registrationState: 'MH',
      insurance: 'Valid',
      description: 'Premium performance coupe with executive features and low mileage.',
      features: ['Adaptive Cruise', 'Panoramic Roof', '360 Camera'],
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
      featured: true,
      published: true,
      status: 'Active'
    },
    {
      id: 2,
      brand: 'Audi',
      model: 'Q5',
      variant: 'Premium Plus',
      year: 2021,
      price: 6290000,
      fuel: 'Diesel',
      transmission: 'Automatic',
      mileage: 29000,
      ownerType: 'Second Owner',
      location: 'Delhi',
      color: 'Silver',
      registrationState: 'DL',
      insurance: 'Valid',
      description: 'Elegant SUV with a refined ride and a premium cabin experience.',
      features: ['Quattro AWD', 'Virtual Cockpit', 'Ambient Lighting'],
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80',
      featured: true,
      published: true,
      status: 'Active'
    },
    {
      id: 3,
      brand: 'Mercedes',
      model: 'C-Class',
      variant: 'Avantgarde',
      year: 2020,
      price: 5490000,
      fuel: 'Petrol',
      transmission: 'Automatic',
      mileage: 34000,
      ownerType: 'First Owner',
      location: 'Bengaluru',
      color: 'White',
      registrationState: 'KA',
      insurance: 'Pending',
      description: 'A timeless luxury sedan designed for effortless comfort.',
      features: ['MBUX', 'Keyless Entry', 'Sunroof'],
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80',
      featured: false,
      published: true,
      status: 'Active'
    },
    {
      id: 4,
      brand: 'Volvo',
      model: 'XC60',
      variant: 'Recharge',
      year: 2023,
      price: 6990000,
      fuel: 'Hybrid',
      transmission: 'Automatic',
      mileage: 12000,
      ownerType: 'First Owner',
      location: 'Pune',
      color: 'Blue',
      registrationState: 'MH',
      insurance: 'Valid',
      description: 'A safely engineered luxury SUV with modern hybrid efficiency.',
      features: ['Pilot Assist', 'Air Suspension', '360 Camera'],
      image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80',
      featured: false,
      published: false,
      status: 'Inactive'
    }
  ]);

  readonly vehicles = this.vehiclesSignal.asReadonly();

  getFeaturedVehicles(): Vehicle[] {
    return this.vehiclesSignal().filter((vehicle) => vehicle.featured);
  }

  getAllVehicles(): Vehicle[] {
    return this.vehiclesSignal();
  }

  getVehicleById(id: number): Vehicle | undefined {
    return this.vehiclesSignal().find((vehicle) => vehicle.id === id);
  }
}

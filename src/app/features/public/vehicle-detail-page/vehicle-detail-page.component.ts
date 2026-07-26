import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { VehicleService } from '../../../core/services/vehicle.service';

@Component({
  selector: 'app-vehicle-detail-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (vehicle(); as currentVehicle) {
      <section class="detail-shell">
        <div class="detail-hero">
          <img [src]="currentVehicle.image" [alt]="currentVehicle.brand + ' ' + currentVehicle.model" />
          <div class="detail-summary">
            <p class="eyebrow">{{ currentVehicle.brand }}</p>
            <h1>{{ currentVehicle.model }} {{ currentVehicle.variant }}</h1>
            <p>{{ currentVehicle.description }}</p>
            <div class="spec-pill-row">
              <span class="pill">{{ currentVehicle.year }}</span>
              <span class="pill">{{ currentVehicle.fuel }}</span>
              <span class="pill">{{ currentVehicle.transmission }}</span>
            </div>
            <div class="price-row">
              <strong>₹{{ currentVehicle.price | number }}</strong>
              <button>Contact Seller</button>
            </div>
          </div>
        </div>

        <div class="detail-grid">
          <div class="detail-card">
            <h3>Specifications</h3>
            <ul>
              <li><span>KM Driven</span><strong>{{ currentVehicle.mileage }} km</strong></li>
              <li><span>Ownership</span><strong>{{ currentVehicle.ownerType }}</strong></li>
              <li><span>Color</span><strong>{{ currentVehicle.color }}</strong></li>
              <li><span>Registration</span><strong>{{ currentVehicle.registrationState }}</strong></li>
            </ul>
          </div>
          <div class="detail-card">
            <h3>Features</h3>
            <div class="feature-list">
              @for (feature of currentVehicle.features; track feature) {
                <span>{{ feature }}</span>
              }
            </div>
          </div>
        </div>
      </section>
    } @else {
      <p>Vehicle not found.</p>
    }
  `,
  styleUrl: './vehicle-detail-page.component.scss'
})
export class VehicleDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly vehicleService = inject(VehicleService);
  readonly vehicle = computed(() => {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.vehicleService.getVehicleById(id);
  });
}

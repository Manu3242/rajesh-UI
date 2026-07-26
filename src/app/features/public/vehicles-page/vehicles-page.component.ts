import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { VehicleCardComponent } from '../../../shared/components/vehicle-card/vehicle-card.component';
import { VehicleService } from '../../../core/services/vehicle.service';

@Component({
  selector: 'app-vehicles-page',
  standalone: true,
  imports: [CommonModule, VehicleCardComponent],
  template: `
    <section class="page-shell">
      <div class="page-head">
        <div>
          <p class="eyebrow">Inventory</p>
          <h1>Browse premium used vehicles</h1>
        </div>
        <p class="page-copy">Luxury vehicles with certified quality, flexible finance and a seamless buying journey.</p>
      </div>

      <div class="filters-panel">
        <select><option>Brand</option></select>
        <select><option>Price</option></select>
        <select><option>Year</option></select>
        <select><option>Fuel</option></select>
        <select><option>Transmission</option></select>
      </div>

      <div class="card-grid">
        @for (vehicle of vehicles(); track vehicle.id) {
          <app-vehicle-card [vehicle]="vehicle" />
        }
      </div>
    </section>
  `,
  styleUrl: './vehicles-page.component.scss'
})
export class VehiclesPageComponent {
  private readonly vehicleService = inject(VehicleService);
  readonly vehicles = computed(() => this.vehicleService.getAllVehicles());
}

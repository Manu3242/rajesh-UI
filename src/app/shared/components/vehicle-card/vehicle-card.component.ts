import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Vehicle } from '../../../shared/models/vehicle.model';

@Component({
  selector: 'app-vehicle-card',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  template: `
    <article class="vehicle-card">
      <img [src]="vehicle().image" [alt]="vehicle().brand + ' ' + vehicle().model" />
      <div class="card-body">
        <div class="card-top">
          <span class="pill">{{ vehicle().featured ? 'Featured' : 'Ready to Drive' }}</span>
          <span class="price">₹{{ vehicle().price | number }}</span>
        </div>
        <h3>{{ vehicle().brand }} {{ vehicle().model }}</h3>
        <p>{{ vehicle().variant }} • {{ vehicle().year }}</p>
        <div class="meta-grid">
          <span>{{ vehicle().fuel }}</span>
          <span>{{ vehicle().transmission }}</span>
          <span>{{ vehicle().mileage }} km</span>
        </div>
        <div class="card-footer">
          <span class="location">📍 {{ vehicle().location }}</span>
          <a [routerLink]="['/vehicles', vehicle().id]">View Details</a>
        </div>
      </div>
    </article>
  `,
  styleUrl: './vehicle-card.component.scss'
})
export class VehicleCardComponent {
  vehicle = input.required<Vehicle>();
}

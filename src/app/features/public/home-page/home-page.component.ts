import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VehicleCardComponent } from '../../../shared/components/vehicle-card/vehicle-card.component';
import { VehicleService } from '../../../core/services/vehicle.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink, VehicleCardComponent],
  template: `
    <section class="hero-shell">
      <div class="hero-copy">
        <p class="eyebrow">Luxury used cars</p>
        <h1>Find your next premium vehicle with confidence.</h1>
        <p class="hero-text">A single dealership platform offering curated luxury pre-owned vehicles, transparent pricing, and a refined buying experience.</p>
        <div class="hero-actions">
          <a class="btn-primary" routerLink="/vehicles">Shop Inventory</a>
          <a class="ghost-link" routerLink="/about">Discover our story</a>
        </div>
        <div class="hero-stats">
          <div><strong>120+</strong><span>Premium Listings</span></div>
          <div><strong>4.9/5</strong><span>Customer Rating</span></div>
          <div><strong>1 Dealership</strong><span>Trusted Support</span></div>
        </div>
      </div>
      <div class="hero-panel">
        <div class="hero-panel-backdrop"></div>
        <div class="hero-panel-main">
          <div class="hero-panel-header">
            <span class="chip">Featured</span>
            <p>Limited-time executive offers available.</p>
          </div>
          <div class="hero-panel-body">
            <img src="https://images.unsplash.com/photo-1517554558809-1908bcac7c30?auto=format&fit=crop&w=1200&q=80" alt="Premium vehicle" />
          </div>
          <div class="hero-panel-footer">
            <div>
              <strong>BMW M4 Competition</strong>
              <span>2022 • Petrol • Automatic</span>
            </div>
            <div class="price-tag">₹7.85M</div>
          </div>
        </div>
      </div>
    </section>

    <section class="market-banner">
      <ul>
        <li><span>BMW</span></li>
        <li><span>Audi</span></li>
        <li><span>Mercedes</span></li>
        <li><span>Volvo</span></li>
        <li><span>Toyota</span></li>
      </ul>
    </section>

    <section class="search-panel glass-card">
      <div class="panel-top">
        <div>
          <p class="eyebrow">Search inventory</p>
          <h2>Refine your search in seconds</h2>
        </div>
        <button class="btn-secondary">Advanced filters</button>
      </div>
      <div class="search-grid">
        <select><option>Brand</option></select>
        <select><option>Price</option></select>
        <select><option>Year</option></select>
        <select><option>Fuel</option></select>
        <select><option>Transmission</option></select>
        <select><option>KM driven</option></select>
        <select><option>Owner type</option></select>
        <button class="btn-primary">Search</button>
      </div>
    </section>

    <section class="section-block">
      <div class="section-title">
        <div>
          <p class="eyebrow">Trending near you</p>
          <h2>Most sought-after categories</h2>
        </div>
      </div>
      <div class="trending-grid">
        <article class="trend-card">
          <strong>SUV</strong>
          <span>18,480 vehicles</span>
        </article>
        <article class="trend-card">
          <strong>Coupe</strong>
          <span>13,200 vehicles</span>
        </article>
        <article class="trend-card">
          <strong>Hatchback</strong>
          <span>12,350 vehicles</span>
        </article>
      </div>
    </section>

    <section class="section-block">
      <div class="section-title">
        <div>
          <p class="eyebrow">Featured</p>
          <h2>Curated luxury vehicles</h2>
        </div>
        <a routerLink="/vehicles">View all</a>
      </div>
      <div class="card-grid">
        @for (vehicle of featuredVehicles(); track vehicle.id) {
          <app-vehicle-card [vehicle]="vehicle" />
        }
      </div>
    </section>

    <section class="feature-band">
      <div class="feature-card">
        <h3>Transparent pricing</h3>
        <p>Clear billing and no surprises with every listing.</p>
      </div>
      <div class="feature-card">
        <h3>Certified inspection</h3>
        <p>Every vehicle undergoes premium dealership validation.</p>
      </div>
      <div class="feature-card">
        <h3>Concierge service</h3>
        <p>Personalised support for a smooth and elegant purchase.</p>
      </div>
    </section>
  `,
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  private readonly vehicleService = inject(VehicleService);
  readonly featuredVehicles = computed(() => this.vehicleService.getFeaturedVehicles());
}

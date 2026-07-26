import { Component } from '@angular/core';

@Component({
  selector: 'app-about-page',
  standalone: true,
  template: `
    <section class="page-shell">
      <h1>About Apex Motors</h1>
      <p>We are a single-premium dealership creating a seamless used-vehicle experience with curated inventory, transparent history and a concierge-style journey.</p>
      <div class="info-grid">
        <div class="info-card"><h3>Trusted Quality</h3><p>Every vehicle is inspected to deliver confidence and peace of mind.</p></div>
        <div class="info-card"><h3>Flexible Financing</h3><p>Premium options tailored to each buyer for a stress-free purchase.</p></div>
        <div class="info-card"><h3>Dedicated Support</h3><p>From shortlist to delivery, our team is with you every step of the way.</p></div>
      </div>
    </section>
  `,
  styleUrl: './about-page.component.scss'
})
export class AboutPageComponent {}

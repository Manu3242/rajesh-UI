import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: true,
  template: `
    <section class="not-found">
      <h1>404</h1>
      <p>The page you are looking for is unavailable.</p>
    </section>
  `,
  styleUrl: './not-found.component.scss'
})
export class NotFoundComponent {}

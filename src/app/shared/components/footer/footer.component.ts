import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer-shell">
      <div>
        <h4>Apex Motors</h4>
        <p>Luxury used vehicles, curated with confidence.</p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <a href="#">Inventory</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
      <div>
        <h4>Contact</h4>
        <p>+91 98765 43210</p>
        <p>hello@apexmotors.com</p>
      </div>
    </footer>
  `,
  styleUrl: './footer.component.scss'
})
export class FooterComponent {}

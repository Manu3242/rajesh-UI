import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  template: `
    <section class="page-shell">
      <div class="contact-card">
        <div>
          <p class="eyebrow">Contact</p>
          <h1>Speak to our experts</h1>
          <p>Let us help you shortlist a luxury pre-owned vehicle that matches your preferences.</p>
        </div>
        <form class="contact-form">
          <input placeholder="Name" />
          <input placeholder="Email" />
          <textarea placeholder="Tell us what you are looking for"></textarea>
          <button type="button">Send Inquiry</button>
        </form>
      </div>
    </section>
  `,
  styleUrl: './contact-page.component.scss'
})
export class ContactPageComponent {}

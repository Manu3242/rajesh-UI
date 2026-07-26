import { Component } from '@angular/core';

@Component({
  selector: 'app-vehicle-management',
  standalone: true,
  template: `
    <section class="dashboard-shell">
      <h1>Vehicle Management</h1>
      <div class="table-card">
        <table>
          <thead>
            <tr><th>Brand</th><th>Model</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            <tr><td>BMW</td><td>M4</td><td>Active</td><td>Edit • Delete • Publish</td></tr>
            <tr><td>Audi</td><td>Q5</td><td>Inactive</td><td>Edit • Delete • Unpublish</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  `,
  styleUrl: './vehicle-management.component.scss'
})
export class VehicleManagementComponent {}

import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <section class="dashboard-shell">
      <h1>Admin Dashboard</h1>
      <div class="stats-grid">
        <div class="stat-card"><h3>120</h3><p>Total Vehicles</p></div>
        <div class="stat-card"><h3>96</h3><p>Active Vehicles</p></div>
        <div class="stat-card"><h3>24</h3><p>Inactive Vehicles</p></div>
        <div class="stat-card"><h3>18</h3><p>Featured</p></div>
      </div>
      <div class="chart-card">Recent additions and inventory growth chart placeholder</div>
    </section>
  `,
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {}

import { Component, ViewEncapsulation } from '@angular/core';

// Loads admin-shared.css: rules that many admin pages had copied word for word
// (filter bar labels, search and clear buttons, badges, error text, form grids...).
//
// ViewEncapsulation.None makes these rules reach every admin page. Angular adds them when the
// admin layout appears and removes them again when you leave the admin area, so the shop
// never sees them. Every rule starts with ".admin-main", the box the admin pages live in.
@Component({
  selector: 'app-admin-shared-styles',
  template: '',
  styleUrl: './admin-shared.css',
  encapsulation: ViewEncapsulation.None,
})
export class AdminSharedStyles {}
